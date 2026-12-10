import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PNG } from 'pngjs'
import { describe, expect, it } from 'vitest'
import playwrightConfig from '../../playwright.config'
import {
  classify,
  comparePngs,
  compareSets,
  countByClass,
  DEFAULT_LARGE_RATIO,
  failsCheck,
  renderHtml,
  renderMarkdown,
  snapshotKey,
  THRESHOLD,
} from '../compare-vrt-baselines.mjs'

// Unit tests for the helpers behind `pnpm vrt:compare`. The class a pair
// lands in decides whether a re-baseline gets looked at (#633 §3.3), so a
// misclassified pair is a regression waved through. PNGs are built in memory.

type Rgba = [number, number, number, number]

function png(
  width: number,
  height: number,
  options: {
    fill?: Rgba
    patch?: { x: number; y: number; size: number; color: Rgba }
    deflateLevel?: number
  } = {},
): Buffer {
  const { fill = [255, 255, 255, 255], patch, deflateLevel } = options
  const image = new PNG({ width, height })
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const inPatch =
        patch &&
        x >= patch.x &&
        x < patch.x + patch.size &&
        y >= patch.y &&
        y < patch.y + patch.size
      image.data.set(inPatch ? patch.color : fill, (y * width + x) * 4)
    }
  }
  return PNG.sync.write(image, deflateLevel === undefined ? {} : { deflateLevel })
}

const white = png(40, 40)
const black: Rgba = [0, 0, 0, 255]

describe('snapshotKey', () => {
  it('keeps a repo-relative baseline path', () => {
    expect(snapshotKey('src/components/lv1/Button/__snapshots__/sizes-light.png')).toBe(
      'src/components/lv1/Button/__snapshots__/sizes-light.png',
    )
  })

  it('drops the directory an artifact wraps the tree in', () => {
    expect(snapshotKey('vrt-snapshots/src/docs/__snapshots__/reference-light.png')).toBe(
      'src/docs/__snapshots__/reference-light.png',
    )
  })

  it('ignores files that are not VRT baselines', () => {
    expect(snapshotKey('src/components/lv1/Button/Button.tsx')).toBeNull()
    expect(snapshotKey('src/assets/logo.png')).toBeNull()
  })
})

describe('comparePngs', () => {
  it('reports identical bytes as the same', () => {
    expect(comparePngs(white, png(40, 40)).kind).toBe('same')
  })

  it('reports the same pixels in different bytes as the same', () => {
    const recompressed = png(40, 40, { deflateLevel: 0 })
    expect(recompressed.equals(white)).toBe(false)
    expect(comparePngs(white, recompressed).kind).toBe('same')
  })

  it('reports a change of dimensions without comparing pixels', () => {
    const result = comparePngs(white, png(40, 41))
    expect(result).toMatchObject({ kind: 'size', expectedSize: [40, 40], actualSize: [40, 41] })
  })

  it('counts a 1/255 shift at threshold 0 but not at the 0.2 tolerance', () => {
    const shifted = png(40, 40, { patch: { x: 0, y: 0, size: 4, color: [254, 255, 255, 255] } })
    const result = comparePngs(white, shifted)
    expect(result).toMatchObject({ kind: 'diff', rawPixels: 16, pixels: 0, ratio: 0 })
  })

  it('counts a visible change at the 0.2 tolerance and returns a diff image', () => {
    const changed = png(40, 40, { patch: { x: 10, y: 10, size: 4, color: black } })
    const result = comparePngs(white, changed)
    expect(result.pixels).toBe(16)
    expect(result.ratio).toBeCloseTo(16 / 1600)
    expect(PNG.sync.read(result.diffPng as Buffer).width).toBe(40)
  })
})

describe('classify', () => {
  const compare = (size: number) =>
    comparePngs(white, png(40, 40, { patch: { x: 0, y: 0, size, color: black } }))

  it('calls a change at or under the large ratio small', () => {
    // 4×4 of 40×40 = 1%, which does not exceed the default 1%.
    expect(classify(compare(4))).toBe('small')
  })

  it('calls a change over the large ratio large', () => {
    expect(classify(compare(5))).toBe('large')
  })

  it('takes the large ratio from the options', () => {
    expect(classify(compare(4), { large: 0.005 })).toBe('large')
  })

  it('calls a difference absorbed by the tolerance tolerance', () => {
    const shifted = png(40, 40, { patch: { x: 0, y: 0, size: 4, color: [254, 255, 255, 255] } })
    expect(classify(comparePngs(white, shifted))).toBe('tolerance')
  })
})

describe('compareSets', () => {
  const expected = new Map([
    ['src/a/__snapshots__/same.png', white],
    ['src/a/__snapshots__/gone.png', white],
    ['src/b/__snapshots__/taller.png', white],
  ])
  const actual = new Map([
    ['src/a/__snapshots__/same.png', white],
    ['src/a/__snapshots__/new.png', white],
    ['src/b/__snapshots__/taller.png', png(40, 48)],
  ])
  const rows = compareSets(expected, actual)

  it('classifies every key of either side, sorted', () => {
    expect(rows.map((row) => [row.key, row.class])).toEqual([
      ['src/a/__snapshots__/gone.png', 'removed'],
      ['src/a/__snapshots__/new.png', 'added'],
      ['src/a/__snapshots__/same.png', 'same'],
      ['src/b/__snapshots__/taller.png', 'size'],
    ])
  })

  it('counts rows per class', () => {
    expect(countByClass(rows)).toMatchObject({ same: 1, added: 1, removed: 1, size: 1, large: 0 })
  })
})

describe('failsCheck', () => {
  it('passes when every difference is within the tolerance', () => {
    expect(
      failsCheck([
        { key: 'a', class: 'same' },
        { key: 'b', class: 'tolerance' },
      ]),
    ).toBe(false)
  })

  it('fails on a small diff, which the VRT gate would still pass', () => {
    expect(failsCheck([{ key: 'a', class: 'small' }])).toBe(true)
  })

  it('fails on an added or removed PNG', () => {
    expect(failsCheck([{ key: 'a', class: 'added' }])).toBe(true)
    expect(failsCheck([{ key: 'a', class: 'removed' }])).toBe(true)
  })
})

describe('reports', () => {
  const rows = compareSets(
    new Map([['src/components/lv1/Button/__snapshots__/sizes-light.png', white]]),
    new Map([['src/components/lv1/Button/__snapshots__/sizes-light.png', png(40, 44)]]),
  )
  const meta = { expected: 'origin/develop', actual: 'working tree' }

  it('lists each failing PNG with its dimensions in the Markdown summary', () => {
    expect(renderMarkdown(rows, meta)).toContain(
      '| `src/components/lv1/Button/__snapshots__/sizes-light.png` | Size changed | 40×40 → 40×44 |',
    )
  })

  it('links the expected and actual images on the review page, grouped by component', () => {
    const html = renderHtml(rows, meta)
    expect(html).toContain('<h2>src/components/lv1/Button</h2>')
    expect(html).toContain('src="expected/src/components/lv1/Button/__snapshots__/sizes-light.png"')
    expect(html).toContain('src="actual/src/components/lv1/Button/__snapshots__/sizes-light.png"')
  })
})

const FIXTURES = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'compare-vrt-baselines')

describe('agreement with playwright.config.ts', () => {
  // The classes and `--check` stand in for the VRT gate, so they must use the
  // gate's numbers. Lowering the threshold in the config without updating the
  // script would make `--check` and the classes disagree with the gate.
  const screenshot = playwrightConfig.expect?.toHaveScreenshot ?? {}

  it('uses the per-pixel tolerance the VRT gate applies', () => {
    // 0.2 is Playwright's default, used while the config sets none.
    expect(screenshot.threshold ?? 0.2).toBe(THRESHOLD)
  })

  it('calls large exactly what the VRT gate fails', () => {
    expect(screenshot.maxDiffPixelRatio).toBe(DEFAULT_LARGE_RATIO)
    expect(screenshot.maxDiffPixels).toBeUndefined()
  })
})

describe('agreement with Playwright', () => {
  // The classes and `--check` claim to decide what `toHaveScreenshot` would.
  // That holds only while our pixelmatch counts like the copy Playwright
  // vendors — pixelmatch 8 does not (see the script header). A light / dark
  // pair differs almost everywhere, so a change in the counting rule shows up
  // here: on this pair pixelmatch 8 counts 26 more pixels than Playwright.
  //
  // getComparator is internal to playwright-core. @playwright/test is pinned
  // exact and bumped in a PR of its own, so if a bump moves or changes it,
  // this test fails on that PR — the moment to re-check the counting anyway.
  it("counts the same pixels as Playwright's comparator at the 0.2 tolerance", () => {
    const require = createRequire(import.meta.url)
    const playwrightTest = dirname(require.resolve('@playwright/test/package.json'))
    const core = dirname(
      require.resolve('playwright-core/package.json', { paths: [playwrightTest] }),
    )
    const compare = require(join(core, 'lib/coreBundle.js')).utils.getComparator('image/png')

    // A copy of the Separator `horizontal` baselines as of #659, kept here so
    // re-baselining the component cannot change what this test exercises.
    const light = readFileSync(join(FIXTURES, 'separator-light.png'))
    const dark = readFileSync(join(FIXTURES, 'separator-dark.png'))
    const playwright = compare(dark, light, { threshold: 0.2, maxDiffPixels: 0 })
    const counted = Number(/(\d+) pixels/.exec(playwright.errorMessage)?.[1])

    expect(counted).toBeGreaterThan(0)
    expect(comparePngs(light, dark).pixels).toBe(counted)
  })
})
