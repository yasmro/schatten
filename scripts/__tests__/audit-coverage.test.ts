import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { sanitize, storyNameFromExport } from 'storybook/internal/csf'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  auditComponent,
  discoverComponents,
  hasFailures,
  hasInteractionTest,
  hasRefLandsTest,
  hasRoleNameTest,
  hasTestidPassthroughTest,
  LV2_INTERACTIVE,
  PARITY_EXEMPT,
  parseExportedNames,
  parseFixtureSlugs,
  ROLE_NAME_CONTRACT,
  ROLE_NAME_EXEMPT,
  renderJson,
  renderTable,
  roleContractPartitionGaps,
  runAudit,
  spreadsProps,
  storyIdFromExportName,
  storyIdsFromSource,
  undocumentedVrtSkips,
  usesForwardRef,
  vrtSkipReason,
} from '../audit-coverage.mjs'

// Pure-function unit tests for scripts/audit-coverage.mjs. Filesystem
// helpers below build the minimum directory shape each test needs so the
// audit logic can be exercised end-to-end without depending on the live
// repo state.

let workDir: string

beforeEach(() => {
  workDir = mkdtempSync(join(tmpdir(), 'audit-coverage-'))
})

afterEach(() => {
  rmSync(workDir, { recursive: true, force: true })
})

function makeLv1Dir() {
  const dir = join(workDir, 'src/components/lv1')
  mkdirSync(dir, { recursive: true })
  return dir
}

function makeLv2Dir() {
  const dir = join(workDir, 'src/components/lv2')
  mkdirSync(dir, { recursive: true })
  return dir
}

// Mirrors the real spec shape: screenshot tests + paired a11y tests, and —
// when `interactionTest` is requested — a trailing non-screenshot test block
// like Toast / Popover / Select carry (vrt-spec-guideline §区分 C/D).
const SCREENSHOT_ONLY_SPEC = [
  'test(`X / story / light`, async ({ page }) => {',
  "  await expect(page).toHaveScreenshot('story-light.png')",
  '})',
  'test(`X / story / light / a11y`, async ({ page }) => {',
  '  expect(results.violations).toEqual([])',
  '})',
  '',
].join('\n')

const INTERACTION_SPEC = `${SCREENSHOT_ONLY_SPEC}\ntest('X / primary action works on real click', async ({ page }) => {\n  await page.getByRole('button').click()\n})\n`

// The default `.tsx` uses `forwardRef` + `{...props}` so the
// test-existence refTest / testidTest columns are *applicable*; the default `.test.tsx`
// carries all three positive signals (ref-lands, testid pass-through, and —
// when the name is in ROLE_NAME_CONTRACT — a role+name assertion). Individual
// signals can be turned off per test to exercise the missing path.
// (The audit only greps these files, so the strings need only contain the
// heuristic markers — they are never executed.)
const COMPONENT_TSX =
  "import { forwardRef } from 'react'\nexport const C = forwardRef((props, ref) => <div ref={ref} {...props} />)\n"

function componentTestSource(
  name: string,
  opts: { refLandsTest?: boolean; testidTest?: boolean; roleNameTest?: boolean },
) {
  const parts = ['import { render, screen } from "@testing-library/react"']
  if (opts.refLandsTest ?? true) {
    parts.push(
      'const ref = { current: null }\nrender(<C ref={ref} />)\nexpect(ref.current).toBeTruthy()',
    )
  }
  if (opts.testidTest ?? true) {
    parts.push('render(<C data-testid="x" />)\nexpect(screen.getByTestId("x")).toBeTruthy()')
  }
  const role = ROLE_NAME_CONTRACT[name]
  if (role && (opts.roleNameTest ?? true)) {
    parts.push(`screen.getByRole('${role}', { name: 'x' })`)
  }
  return `${parts.join('\n')}\n`
}

function makeComponent(
  lv1Dir: string,
  name: string,
  files: {
    tsx?: boolean
    css?: boolean
    stories?: boolean
    test?: boolean
    vrt?: boolean
    index?: boolean
    snapshots?: string[]
    parityStories?: boolean
    parityVrt?: boolean
    interactionTest?: boolean
    refLandsTest?: boolean
    testidTest?: boolean
    roleNameTest?: boolean
  } = {},
) {
  const dir = join(lv1Dir, name)
  mkdirSync(dir, { recursive: true })
  const stamp = (filename: string, content = '') => writeFileSync(join(dir, filename), content)
  if (files.tsx ?? true) stamp(`${name}.tsx`, COMPONENT_TSX)
  if (files.css ?? true) stamp(`${name}.css`)
  if (files.stories ?? true) stamp(`${name}.stories.tsx`)
  if (files.test ?? true) stamp(`${name}.test.tsx`, componentTestSource(name, files))
  if (files.vrt ?? true) {
    writeFileSync(
      join(dir, `${name}.vrt.spec.ts`),
      files.interactionTest ? INTERACTION_SPEC : SCREENSHOT_ONLY_SPEC,
    )
  }
  if (files.index ?? true) stamp('index.ts')
  if (files.parityStories) stamp(`${name}.parity.stories.tsx`)
  if (files.parityVrt) stamp(`${name}.parity.vrt.spec.ts`)
  if (files.snapshots && files.snapshots.length > 0) {
    const snapDir = join(dir, '__snapshots__')
    mkdirSync(snapDir, { recursive: true })
    for (const png of files.snapshots) writeFileSync(join(snapDir, png), '')
  }
  return dir
}

function writeBarrel(lv1Dir: string, exports: string[]) {
  const lines = exports.map((name) => `export { ${name} } from './${name}'`)
  writeFileSync(join(lv1Dir, 'index.ts'), `${lines.join('\n')}\n`)
}

describe('discoverComponents', () => {
  it('enumerates direct subdirectories alphabetically', () => {
    const lv1Dir = makeLv1Dir()
    makeComponent(lv1Dir, 'Button')
    makeComponent(lv1Dir, 'Alert')
    expect(discoverComponents(lv1Dir)).toEqual(['Alert', 'Button'])
  })

  it('ignores non-directory entries like index.ts', () => {
    const lv1Dir = makeLv1Dir()
    makeComponent(lv1Dir, 'Button')
    writeFileSync(join(lv1Dir, 'index.ts'), '')
    expect(discoverComponents(lv1Dir)).toEqual(['Button'])
  })

  it('returns [] when the directory does not exist', () => {
    expect(discoverComponents(join(workDir, 'missing'))).toEqual([])
  })
})

describe('parseExportedNames', () => {
  it("extracts every name from `from './Name'` specifiers", () => {
    const lv1Dir = makeLv1Dir()
    writeBarrel(lv1Dir, ['Button', 'Badge', 'Callout'])
    const names = parseExportedNames(join(lv1Dir, 'index.ts'))
    expect([...names].sort()).toEqual(['Badge', 'Button', 'Callout'])
  })

  it('ignores re-exports that point at external packages', () => {
    const lv1Dir = makeLv1Dir()
    writeFileSync(
      join(lv1Dir, 'index.ts'),
      [
        "export { Button } from './Button'",
        "export type { ComponentProps } from 'react'",
        "// from './CommentedOut'",
      ].join('\n'),
    )
    const names = parseExportedNames(join(lv1Dir, 'index.ts'))
    // The regex matches the bare `from './...'` shape, so the comment
    // case slips through — documented behaviour, mirrored from the
    // existing check-lv1-export-integrity.mjs hook.
    expect(names.has('Button')).toBe(true)
    expect(names.has('react')).toBe(false)
  })

  it('returns an empty set when the index file is absent', () => {
    expect(parseExportedNames(join(workDir, 'missing-index.ts')).size).toBe(0)
  })
})

describe('parseFixtureSlugs', () => {
  it('returns null when the fixture file is absent (check skipped)', () => {
    expect(parseFixtureSlugs(join(workDir, 'no-such-fixture.ts'))).toBeNull()
  })

  it('collects every data-component slug from the fixture', () => {
    const file = join(workDir, 'cssApiSamples.html.ts')
    writeFileSync(
      file,
      [
        'export const vanillaHtml = `',
        '<section class="cssapi-fixture__sample" data-component="avatar"></section>',
        '<section class="cssapi-fixture__sample" data-component="badge"></section>',
        '`',
      ].join('\n'),
    )
    const slugs = parseFixtureSlugs(file)
    expect(slugs).not.toBeNull()
    expect([...(slugs ?? [])].sort()).toEqual(['avatar', 'badge'])
  })
})

describe('auditComponent', () => {
  it('marks every required file present when the directory is complete', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', {
      snapshots: ['all-variants-light.png', 'parity-parity-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    const row = auditComponent({
      name: 'Button',
      componentDir: dir,
      exported: true,
      exempt: false,
    })
    expect(row.missing).toEqual([])
    expect(row.files.tsx).toBe('present')
    expect(row.files.parityStories).toBe('present')
    expect(row.files.paritySnap).toBe('present')
    // The default fixture ships all three test-existence signals → all present.
    expect(row.files.refTest).toBe('present')
    expect(row.files.testidTest).toBe('present')
    expect(row.files.roleTest).toBe('present')
  })

  it('flags a missing test.tsx companion', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', {
      test: false,
      snapshots: ['x-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    const row = auditComponent({
      name: 'Button',
      componentDir: dir,
      exported: true,
      exempt: false,
    })
    expect(row.files.test).toBe('missing')
    expect(row.missing).toContain('Button.test.tsx')
  })

  it('flags a missing css companion (post-#154 requirement)', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', {
      css: false,
      snapshots: ['x-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    const row = auditComponent({
      name: 'Button',
      componentDir: dir,
      exported: true,
      exempt: false,
    })
    expect(row.files.css).toBe('missing')
    expect(row.missing).toContain('Button.css')
  })

  it('flags a missing CSS API fixture section when the slug is absent', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', {
      snapshots: ['x-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    const row = auditComponent({
      name: 'Button',
      componentDir: dir,
      exported: true,
      exempt: false,
      fixtureSlugs: new Set(), // fixture file exists but has no button section
    })
    expect(row.files.cssApiFixture).toBe('missing')
    expect(row.missing).toContain(
      '<section data-component="button"> in src/docs/__fixtures__/cssApiSamples.html.ts + .tsx',
    )
  })

  it('marks the CSS API fixture present when the lowercased slug is in the set', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', {
      snapshots: ['x-light.png', 'parity-x-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    const row = auditComponent({
      name: 'Button',
      componentDir: dir,
      exported: true,
      exempt: false,
      fixtureSlugs: new Set(['button']),
    })
    expect(row.files.cssApiFixture).toBe('present')
    expect(row.missing).toEqual([])
  })

  it('treats the fixture column as na when css is missing or no fixture file is given', () => {
    const lv1Dir = makeLv1Dir()
    // css missing → not discoverable by CSSApiDist yet → na (css column flags it)
    const noCss = makeComponent(lv1Dir, 'Button', { css: false, snapshots: ['x.png'] })
    expect(
      auditComponent({
        name: 'Button',
        componentDir: noCss,
        exported: true,
        exempt: false,
        fixtureSlugs: new Set(),
      }).files.cssApiFixture,
    ).toBe('na')

    // fixtureSlugs omitted (null) → check skipped → na, no spurious failure
    const dialogDir = makeComponent(lv1Dir, 'Dialog', {
      snapshots: ['x.png'],
      interactionTest: true,
    })
    const row = auditComponent({
      name: 'Dialog',
      componentDir: dialogDir,
      exported: true,
      exempt: true,
    })
    expect(row.files.cssApiFixture).toBe('na')
    expect(row.missing).toEqual([])
  })

  it('flags an empty __snapshots__ as missing baseline', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', {
      parityStories: true,
      parityVrt: true,
      snapshots: ['parity-parity-light.png'], // only parity baseline
    })
    const row = auditComponent({
      name: 'Button',
      componentDir: dir,
      exported: true,
      exempt: false,
    })
    expect(row.files.snap).toBe('missing')
    expect(row.missing).toContain('__snapshots__/*.png (no baseline captured)')
  })

  it('flags a missing barrel export', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', {
      snapshots: ['x-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    const row = auditComponent({
      name: 'Button',
      componentDir: dir,
      exported: false,
      exempt: false,
    })
    expect(row.files.export).toBe('missing')
    expect(row.missing).toContain('src/components/lv1/index.ts re-export')
  })

  it('requires parity stories/spec/snap for classification A/B (exempt=false)', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', {
      snapshots: ['x-light.png'],
    })
    const row = auditComponent({
      name: 'Button',
      componentDir: dir,
      exported: true,
      exempt: false,
    })
    expect(row.files.parityStories).toBe('missing')
    expect(row.files.parityVrt).toBe('missing')
    expect(row.files.paritySnap).toBe('missing')
    expect(row.missing).toContain('Button.parity.stories.tsx')
    expect(row.missing).toContain('Button.parity.vrt.spec.ts')
  })

  it('treats parity columns as exempt for classification C/D (exempt=true)', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Dialog', {
      snapshots: ['x-light.png'],
      interactionTest: true,
    })
    const row = auditComponent({
      name: 'Dialog',
      componentDir: dir,
      exported: true,
      exempt: true,
    })
    expect(row.files.parityStories).toBe('exempt')
    expect(row.files.parityVrt).toBe('exempt')
    expect(row.files.paritySnap).toBe('exempt')
    expect(row.missing).toEqual([])
  })

  it('flags a 区分 C/D component whose specs are screenshot/a11y-only (interaction missing)', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Dialog', {
      snapshots: ['x-light.png'],
      // interactionTest omitted → the vrt spec has only screenshot + a11y tests
    })
    const row = auditComponent({
      name: 'Dialog',
      componentDir: dir,
      exported: true,
      exempt: true,
    })
    expect(row.files.interaction).toBe('missing')
    expect(row.missing).toContain(
      'non-screenshot Playwright interaction test in a *.vrt.spec.ts (区分 C/D — vrt-spec-guideline)',
    )
  })

  it('keeps interaction na for classification A/B (parity covers the browser contract)', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', {
      snapshots: ['x-light.png', 'parity-x-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    const row = auditComponent({
      name: 'Button',
      componentDir: dir,
      exported: true,
      exempt: false,
    })
    expect(row.files.interaction).toBe('na')
    expect(row.missing).toEqual([])
  })

  it('cascades to na on every dependent column when tsx is missing', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Stub', { tsx: false })
    const row = auditComponent({
      name: 'Stub',
      componentDir: dir,
      exported: false,
      exempt: false,
    })
    expect(row.files.tsx).toBe('missing')
    expect(row.files.css).toBe('na')
    expect(row.files.test).toBe('na')
    expect(row.files.export).toBe('na')
    expect(row.missing).toEqual(['Stub.tsx'])
  })
})

describe('auditComponent — lv2', () => {
  it('passes a static lv2 with no parity, fixture or interaction test', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'EmptyState', { snapshots: ['x-light.png'] })
    const row = auditComponent({
      name: 'EmptyState',
      componentDir: dir,
      exported: true,
      exempt: false,
      layer: 'lv2',
      fixtureSlugs: new Set(),
    })
    expect(row.layer).toBe('lv2')
    expect(row.missing).toEqual([])
    expect(row.files.cssApiFixture).toBe('na')
    expect(row.files.parityStories).toBe('na')
    expect(row.files.parityVrt).toBe('na')
    expect(row.files.paritySnap).toBe('na')
    expect(row.files.interaction).toBe('na')
  })

  it('treats a missing .css as not applicable rather than a gap', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'ConfirmDialog', { css: false, snapshots: ['x-light.png'] })
    const row = auditComponent({
      name: 'ConfirmDialog',
      componentDir: dir,
      exported: true,
      exempt: false,
      layer: 'lv2',
    })
    expect(row.files.css).toBe('na')
    expect(row.missing).toEqual([])
  })

  it('reports a present .css as present', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'EmptyState', { snapshots: ['x-light.png'] })
    const row = auditComponent({
      name: 'EmptyState',
      componentDir: dir,
      exported: true,
      exempt: false,
      layer: 'lv2',
    })
    expect(row.files.css).toBe('present')
  })

  it('requires an interaction test only when the lv2 is interactive', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'DatePicker', { snapshots: ['x-light.png'] })
    const row = auditComponent({
      name: 'DatePicker',
      componentDir: dir,
      exported: true,
      exempt: false,
      layer: 'lv2',
      interactive: true,
    })
    expect(row.files.interaction).toBe('missing')
    expect(row.missing.join('\n')).toContain('interactive lv2')
  })

  it('accepts an interactive lv2 that ships an interaction test', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'DatePicker', {
      snapshots: ['x-light.png'],
      interactionTest: true,
    })
    const row = auditComponent({
      name: 'DatePicker',
      componentDir: dir,
      exported: true,
      exempt: false,
      layer: 'lv2',
      interactive: true,
    })
    expect(row.files.interaction).toBe('present')
    expect(row.missing).toEqual([])
  })

  it('ignores `exempt` for lv2 (the A–D classification does not apply)', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'EmptyState', { snapshots: ['x-light.png'] })
    const row = auditComponent({
      name: 'EmptyState',
      componentDir: dir,
      exported: true,
      exempt: true,
      layer: 'lv2',
    })
    expect(row.exempt).toBe(false)
    expect(row.files.parityStories).toBe('na')
    expect(row.files.interaction).toBe('na')
  })

  it('points a missing export at the lv2 barrel', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'EmptyState', { snapshots: ['x-light.png'] })
    const row = auditComponent({
      name: 'EmptyState',
      componentDir: dir,
      exported: false,
      exempt: false,
      layer: 'lv2',
    })
    expect(row.missing).toEqual(['src/components/lv2/index.ts re-export'])
  })

  it('still requires the stories / test / VRT / baseline companions', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'EmptyState', { stories: false, test: false, vrt: false })
    const row = auditComponent({
      name: 'EmptyState',
      componentDir: dir,
      exported: true,
      exempt: false,
      layer: 'lv2',
    })
    expect(row.missing).toEqual([
      'EmptyState.stories.tsx',
      'EmptyState.test.tsx',
      'EmptyState.vrt.spec.ts',
      '__snapshots__/*.png (no baseline captured)',
    ])
  })
})

describe('renderTable / renderJson', () => {
  const fixedAt = '2026-05-25T00:00:00.000Z'

  function sampleRows() {
    const lv1Dir = makeLv1Dir()
    const buttonDir = makeComponent(lv1Dir, 'Button', {
      snapshots: ['all-variants-light.png', 'parity-parity-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    const dialogDir = makeComponent(lv1Dir, 'Dialog', {
      snapshots: ['default-light.png'],
      interactionTest: true,
    })
    const fixtureSlugs = new Set(['button', 'dialog'])
    return [
      auditComponent({
        name: 'Button',
        componentDir: buttonDir,
        exported: true,
        exempt: false,
        fixtureSlugs,
      }),
      auditComponent({
        name: 'Dialog',
        componentDir: dialogDir,
        exported: true,
        exempt: true,
        fixtureSlugs,
      }),
    ]
  }

  it('produces a markdown table with the documented header and glyphs', () => {
    const out = renderTable(sampleRows(), { generatedAt: fixedAt })
    expect(out).toContain('## Coverage Audit Report (2026-05-25)')
    expect(out).toContain(
      '| Component | tsx | css | stories | test | vrt | vrt.roster | interaction | index | snap | export | cssapi.fx | parity.stories | parity.vrt | parity.snap | ref.test | testid.test | role.test |',
    )
    // A/B (Button): interaction is n/a — the parity series covers the real-browser
    // contract. The three test-existence columns are all present in the fixture.
    expect(out).toContain(
      '| Button | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |',
    )
    // C/D (Dialog): interaction required and present; parity exempt.
    expect(out).toContain(
      '| Dialog | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | ✓ | ✓ | ✓ |',
    )
    expect(out).toContain('_All lv1 / lv2 components have required companions._')
    expect(out).not.toContain('⚠')
  })

  it('renders test-existence gaps as blocking ✗ in the missing list', () => {
    const lv1Dir = makeLv1Dir()
    // Radio is in ROLE_NAME_CONTRACT and forwardRef+spread by default; drop all
    // three test-existence signals so every such column is missing.
    const dir = makeComponent(lv1Dir, 'Radio', {
      snapshots: ['x-light.png', 'parity-x-light.png'],
      parityStories: true,
      parityVrt: true,
      refLandsTest: false,
      testidTest: false,
      roleNameTest: false,
    })
    const row = auditComponent({ name: 'Radio', componentDir: dir, exported: true, exempt: false })
    expect(row.missing).toHaveLength(3)
    const out = renderTable([row], { generatedAt: fixedAt })
    expect(out).toContain(
      '| Radio | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | n/a | ✓ | ✓ | ✓ | n/a | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |',
    )
    expect(out).toContain('### Missing files (action required)')
    expect(out).toContain('For a test-existence gap')
    // Gap-only: the scaffolding advice is left out.
    expect(out).not.toContain('/add-lv1-component')
    expect(out).not.toContain('barrel-export drift')
    expect(out).toContain("no `getByRole('radio', { name })`")
    expect(out).not.toContain('advisory')
    expect(out).not.toContain('⚠')
  })

  it('keeps the scaffolding advice and adds the test-existence line when a file is also missing', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Radio', {
      vrt: false,
      snapshots: ['x-light.png', 'parity-x-light.png'],
      parityStories: true,
      parityVrt: true,
      roleNameTest: false,
    })
    const row = auditComponent({ name: 'Radio', componentDir: dir, exported: true, exempt: false })
    const out = renderTable([row], { generatedAt: fixedAt })
    expect(out).toContain('Radio.vrt.spec.ts')
    expect(out).toContain('/add-lv1-component')
    expect(out).toContain('For a test-existence gap')
  })

  it('lists missing files per component when present', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'NewLv1', {
      test: false,
      snapshots: [],
      parityStories: false,
      parityVrt: false,
    })
    const row = auditComponent({
      name: 'NewLv1',
      componentDir: dir,
      exported: false,
      exempt: false,
    })
    const out = renderTable([row], { generatedAt: fixedAt })
    expect(out).toContain('### Missing files (action required)')
    expect(out).toContain('NewLv1.test.tsx')
    expect(out).not.toContain('For a test-existence gap')
    expect(out).toContain('/add-lv1-component')
    expect(out).toContain('src/components/lv1/index.ts re-export')
    expect(out).toContain('### Recommended actions')
  })

  it('mentions orphaned exports separately', () => {
    const rows = sampleRows()
    const out = renderTable(rows, {
      generatedAt: fixedAt,
      orphanedExports: ['LegacyThing'],
    })
    expect(out).toContain('### Orphaned exports')
    expect(out).toContain('LegacyThing')
  })

  it('reports zero lv2 components and omits the lv2 table when there are none', () => {
    const out = renderTable(sampleRows(), { generatedAt: fixedAt })
    expect(out).toContain('lv2 components: 0')
    expect(out).not.toContain('### lv2 components')
    expect(out).not.toContain('out of scope')
  })

  it('renders lv2 rows in their own table without the lv1-only columns', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'EmptyState', { snapshots: ['x-light.png'] })
    const lv2Row = auditComponent({
      name: 'EmptyState',
      componentDir: dir,
      exported: true,
      exempt: false,
      layer: 'lv2',
    })
    const out = renderTable(sampleRows(), { generatedAt: fixedAt, lv2Rows: [lv2Row] })
    expect(out).toContain('lv2 components: 1 — required ✓ 1 / missing ✗ 0')
    expect(out).toContain('### lv2 components')
    const lv2Header = out
      .split('\n')
      .find((l) => l.startsWith('| Component') && !l.includes('cssapi.fx'))
    expect(lv2Header).toBeDefined()
    expect(lv2Header).not.toContain('parity')
    expect(out).toMatch(/^\| EmptyState \|/m)
  })

  it('labels lv2 rows in the missing-files list and points at the lv2 barrel', () => {
    const lv2Dir = makeLv2Dir()
    const dir = makeComponent(lv2Dir, 'EmptyState', { snapshots: ['x-light.png'] })
    const lv2Row = auditComponent({
      name: 'EmptyState',
      componentDir: dir,
      exported: false,
      exempt: false,
      layer: 'lv2',
    })
    const out = renderTable(sampleRows(), { generatedAt: fixedAt, lv2Rows: [lv2Row] })
    expect(out).toContain('- `EmptyState` (lv2): missing src/components/lv2/index.ts re-export')
    expect(out).toContain('lv2-composition-guideline §6.1')
  })

  it('lists orphaned lv2 exports against the lv2 barrel', () => {
    const out = renderTable(sampleRows(), { generatedAt: fixedAt, lv2OrphanedExports: ['Gone'] })
    expect(out).toContain('src/components/lv2/index.ts re-exports')
    expect(out).toContain('Gone')
  })

  it('matches the documented JSON schema', () => {
    const out = renderJson(sampleRows(), { generatedAt: fixedAt })
    const parsed = JSON.parse(out)
    expect(parsed.$schemaVersion).toBe(4)
    expect(parsed.generatedAt).toBe(fixedAt)
    expect(parsed.totals).toEqual({
      components: 2,
      allRequiredPresent: 2,
      missingAny: 0,
      lv2Components: 0,
      lv2AllRequiredPresent: 0,
      lv2MissingAny: 0,
    })
    expect(parsed.lv2).toEqual([])
    expect(parsed.lv1[0].name).toBe('Button')
    expect(parsed.lv1[0]).not.toHaveProperty('advisories')
    expect(parsed.lv1[0].files.refTest).toBe('present')
    expect(parsed.lv1[1].exempt).toBe(true)
    expect(parsed.lv1[1].files.parityStories).toBe('exempt')
  })

  it('counts a test-existence gap in missing and totals.missingAny', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Text', {
      snapshots: ['x-light.png', 'parity-x-light.png'],
      parityStories: true,
      parityVrt: true,
      roleNameTest: false, // Text is in ROLE_NAME_CONTRACT → role gap
    })
    const row = auditComponent({ name: 'Text', componentDir: dir, exported: true, exempt: false })
    const parsed = JSON.parse(renderJson([row], { generatedAt: fixedAt }))
    expect(parsed.lv1[0].files.roleTest).toBe('missing')
    expect(parsed.lv1[0].missing).toHaveLength(1)
    expect(parsed.totals.missingAny).toBe(1)
  })
})

describe('runAudit', () => {
  it('integrates discovery + barrel parse + per-component audit', () => {
    const lv1Dir = makeLv1Dir()
    makeComponent(lv1Dir, 'Button', {
      snapshots: ['x-light.png', 'parity-parity-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    makeComponent(lv1Dir, 'Dialog', { snapshots: ['x-light.png'], interactionTest: true })
    writeBarrel(lv1Dir, ['Button', 'Dialog', 'GoneAway'])
    const result = runAudit(workDir)
    expect(result.rows.map((r) => r.name)).toEqual(['Button', 'Dialog'])
    expect(result.rows[1].exempt).toBe(true)
    expect(result.orphanedExports).toEqual(['GoneAway'])
    expect(result.lv2Rows).toEqual([])
    expect(result.lv2OrphanedExports).toEqual([])
  })

  it('yields no lv2 rows when the lv2 dir holds only its barrel', () => {
    makeLv1Dir()
    const lv2Dir = makeLv2Dir()
    writeFileSync(join(lv2Dir, 'index.ts'), 'export {}\n')
    const result = runAudit(workDir)
    expect(result.lv2Rows).toEqual([])
    expect(hasFailures(result)).toBe(false)
  })

  it('audits lv2 components against the lv2 barrel', () => {
    makeLv1Dir()
    const lv2Dir = makeLv2Dir()
    makeComponent(lv2Dir, 'EmptyState', { snapshots: ['x-light.png'] })
    writeBarrel(lv2Dir, ['EmptyState', 'Gone'])
    const result = runAudit(workDir)
    expect(result.lv2Rows.map((r) => r.name)).toEqual(['EmptyState'])
    expect(result.lv2Rows[0].layer).toBe('lv2')
    expect(result.lv2Rows[0].files.export).toBe('present')
    expect(result.lv2OrphanedExports).toEqual(['Gone'])
  })

  it('fails --check on an lv2 gap or an orphaned lv2 export', () => {
    makeLv1Dir()
    const lv2Dir = makeLv2Dir()
    makeComponent(lv2Dir, 'EmptyState', { snapshots: ['x-light.png'], test: false })
    writeBarrel(lv2Dir, ['EmptyState'])
    expect(hasFailures(runAudit(workDir))).toBe(true)
    expect(
      hasFailures({ rows: [], orphanedExports: [], lv2Rows: [], lv2OrphanedExports: ['Gone'] }),
    ).toBe(true)
  })

  it('hasFailures returns true on missing required files OR orphaned exports', () => {
    const lv1Dir = makeLv1Dir()
    makeComponent(lv1Dir, 'Button', {
      snapshots: ['x-light.png', 'parity-parity-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    writeBarrel(lv1Dir, ['Button'])
    const ok = runAudit(workDir)
    expect(hasFailures(ok)).toBe(false)

    writeBarrel(lv1Dir, ['Button', 'PhantomDir'])
    expect(hasFailures(runAudit(workDir))).toBe(true)
  })

  it('requires the fixture section in BOTH .html.ts and .tsx (gate active)', () => {
    const lv1Dir = makeLv1Dir()
    makeComponent(lv1Dir, 'Button', {
      snapshots: ['x-light.png', 'parity-parity-light.png'],
      parityStories: true,
      parityVrt: true,
    })
    writeBarrel(lv1Dir, ['Button'])

    const fixtureDir = join(workDir, 'src/docs/__fixtures__')
    mkdirSync(fixtureDir, { recursive: true })
    const htmlFile = join(fixtureDir, 'cssApiSamples.html.ts')
    const tsxFile = join(fixtureDir, 'cssApiSamples.tsx')
    const withButton = '`<section data-component="button"></section>`\n'
    const empty = '``\n'

    // Neither fixture has the section → missing.
    writeFileSync(htmlFile, `export const vanillaHtml = ${empty}`)
    writeFileSync(tsxFile, `export const x = ${empty}`)
    expect(runAudit(workDir).rows[0].files.cssApiFixture).toBe('missing')

    // In .html.ts only (the silent-drift case the .tsx check catches) → still missing.
    writeFileSync(htmlFile, `export const vanillaHtml = ${withButton}`)
    const htmlOnly = runAudit(workDir)
    expect(htmlOnly.rows[0].files.cssApiFixture).toBe('missing')
    expect(hasFailures(htmlOnly)).toBe(true)

    // In both → present, gate clears.
    writeFileSync(tsxFile, `export const x = ${withButton}`)
    const both = runAudit(workDir)
    expect(both.rows[0].files.cssApiFixture).toBe('present')
    expect(hasFailures(both)).toBe(false)
  })
})

describe('hasInteractionTest', () => {
  function makeSpecDir(specs: Record<string, string>) {
    const dir = join(workDir, 'Component')
    mkdirSync(dir, { recursive: true })
    for (const [file, content] of Object.entries(specs)) {
      writeFileSync(join(dir, file), content)
    }
    return dir
  }

  it('returns false when every test is a screenshot or a11y test', () => {
    const dir = makeSpecDir({ 'X.vrt.spec.ts': SCREENSHOT_ONLY_SPEC })
    expect(hasInteractionTest(dir)).toBe(false)
  })

  it('detects a non-screenshot, non-a11y test block', () => {
    const dir = makeSpecDir({ 'X.vrt.spec.ts': INTERACTION_SPEC })
    expect(hasInteractionTest(dir)).toBe(true)
  })

  it('detects the test in a separate {Name}.interaction.vrt.spec.ts (DropdownMenu shape)', () => {
    const dir = makeSpecDir({
      'X.vrt.spec.ts': SCREENSHOT_ONLY_SPEC,
      'X.interaction.vrt.spec.ts':
        "test('X / submenu stays positioned', async ({ page }) => {\n  await page.click('button')\n})\n",
    })
    expect(hasInteractionTest(dir)).toBe(true)
  })

  it('does not count an a11y-titled test as an interaction test', () => {
    const dir = makeSpecDir({
      'X.vrt.spec.ts':
        'test(`X / story / light / a11y`, async ({ page }) => {\n  expect(results.violations).toEqual([])\n})\n',
    })
    expect(hasInteractionTest(dir)).toBe(false)
  })

  it('returns false for an empty spec file / a missing directory', () => {
    const dir = makeSpecDir({ 'X.vrt.spec.ts': '' })
    expect(hasInteractionTest(dir)).toBe(false)
    expect(hasInteractionTest(join(workDir, 'no-such-dir'))).toBe(false)
  })
})

describe('test-existence predicates', () => {
  it('usesForwardRef / spreadsProps read the component source', () => {
    expect(usesForwardRef('const X = forwardRef((p, r) => null)')).toBe(true)
    expect(usesForwardRef('const X = (p) => null')).toBe(false)
    expect(spreadsProps('<div {...props} />')).toBe(true)
    expect(spreadsProps('<div {...rest} />')).toBe(true)
    expect(spreadsProps('<div className={x} />')).toBe(false)
  })

  it('hasRefLandsTest needs both a .current assertion and a ref hand-off', () => {
    // manual `{ current: null }` idiom
    expect(
      hasRefLandsTest(
        'const ref = { current: null }\nrender(<X ref={ref} />)\nexpect(ref.current).toBeTruthy()',
      ),
    ).toBe(true)
    // createRef idiom with a differently-named variable (`table.current`)
    expect(
      hasRefLandsTest('const table = createRef()\nexpect(table.current?.tagName).toBe("TABLE")'),
    ).toBe(true)
    // a stray `.current` with no ref hand-off is not enough
    expect(hasRefLandsTest('expect(store.current).toBe(1)')).toBe(false)
    // a ref passed but never asserted via .current is not enough
    expect(hasRefLandsTest('render(<X ref={ref} />)')).toBe(false)
  })

  it('hasTestidPassthroughTest needs the prop and an assertion on it', () => {
    expect(hasTestidPassthroughTest('render(<X data-testid="x" />)\nscreen.getByTestId("x")')).toBe(
      true,
    )
    expect(
      hasTestidPassthroughTest(
        '<X data-testid="x" />\nexpect(el.getAttribute("data-testid")).toBe("x")',
      ),
    ).toBe(true)
    expect(
      hasTestidPassthroughTest(
        '<X data-testid="x" />\nexpect(el).toHaveAttribute("data-testid", "x")',
      ),
    ).toBe(true)
    // findByTestId (async portal) counts
    expect(
      hasTestidPassthroughTest('render(<X data-testid="x" />)\nawait screen.findByTestId("x")'),
    ).toBe(true)
    // the prop alone, with no assertion, does not count
    expect(hasTestidPassthroughTest('render(<X data-testid="x" />)')).toBe(false)
  })

  it('hasRoleNameTest matches the exact role and requires a name option', () => {
    expect(hasRoleNameTest("screen.getByRole('button', { name: 'Save' })", 'button')).toBe(true)
    expect(hasRoleNameTest('screen.findByRole("dialog", { name })', 'dialog')).toBe(true)
    // role without a { name } option does not count
    expect(hasRoleNameTest("screen.getByRole('radio')", 'radio')).toBe(false)
    // `radiogroup` must not satisfy a `radio` contract (closing-quote anchor)
    expect(hasRoleNameTest("getByRole('radiogroup', { name: 'g' })", 'radio')).toBe(false)
  })
})

describe('auditComponent — test-existence columns applicability', () => {
  it('keeps refTest/testidTest na when the component is not forwardRef / does not spread', () => {
    const lv1Dir = makeLv1Dir()
    // A component whose .tsx neither uses forwardRef nor spreads props.
    const dir = join(lv1Dir, 'Plain')
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'Plain.tsx'), 'export const Plain = () => <div />\n')
    writeFileSync(join(dir, 'Plain.css'), '')
    writeFileSync(join(dir, 'Plain.stories.tsx'), '')
    writeFileSync(join(dir, 'Plain.test.tsx'), '')
    writeFileSync(join(dir, 'Plain.vrt.spec.ts'), SCREENSHOT_ONLY_SPEC)
    writeFileSync(join(dir, 'index.ts'), '')
    mkdirSync(join(dir, '__snapshots__'), { recursive: true })
    writeFileSync(join(dir, '__snapshots__', 'x-light.png'), '')
    const row = auditComponent({
      name: 'Plain',
      componentDir: dir,
      exported: true,
      exempt: false,
      // Plain is not in ROLE_NAME_CONTRACT → roleTest na too.
    })
    expect(row.files.refTest).toBe('na')
    expect(row.files.testidTest).toBe('na')
    expect(row.files.roleTest).toBe('na')
    expect(row.missing.filter((m) => m.includes('test in Plain.test.tsx'))).toEqual([])
  })

  it('leaves the test-existence columns na when the test file is missing', () => {
    const lv1Dir = makeLv1Dir()
    const dir = makeComponent(lv1Dir, 'Button', { test: false })
    const row = auditComponent({ name: 'Button', componentDir: dir, exported: true, exempt: false })
    expect(row.files.refTest).toBe('na')
    expect(row.files.testidTest).toBe('na')
    expect(row.files.roleTest).toBe('na')
    expect(row.missing).toContain('Button.test.tsx')
  })

  it('routes test-existence gaps into missing and fails hasFailures', () => {
    const lv1Dir = makeLv1Dir()
    // Button is in ROLE_NAME_CONTRACT; drop every test-existence signal.
    const dir = makeComponent(lv1Dir, 'Button', {
      snapshots: ['x-light.png', 'parity-x-light.png'],
      parityStories: true,
      parityVrt: true,
      refLandsTest: false,
      testidTest: false,
      roleNameTest: false,
    })
    const row = auditComponent({ name: 'Button', componentDir: dir, exported: true, exempt: false })
    expect(row.files.refTest).toBe('missing')
    expect(row.files.testidTest).toBe('missing')
    expect(row.files.roleTest).toBe('missing')
    expect(row.missing).toHaveLength(3)
    expect(hasFailures({ rows: [row], orphanedExports: [] })).toBe(true)
  })
})

describe('ROLE_NAME_CONTRACT', () => {
  // Hand-maintained map (mirrors PARITY_EXEMPT). These guards turn a wrong
  // insertion order or a stale component name into a CI failure. The map and
  // ROLE_NAME_EXEMPT cover lv1 AND lv2 — an lv2 with a role+name contract
  // (EmptyState's heading) is audited the same way (#594 review).
  const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..')
  const lv1Dir = join(repoRoot, 'src/components/lv1')
  const lv2Dir = join(repoRoot, 'src/components/lv2')
  const componentDirOf = (name: string) =>
    [join(lv1Dir, name), join(lv2Dir, name)].find((dir) => existsSync(dir))

  it('is declared in alphabetical order', () => {
    const keys = Object.keys(ROLE_NAME_CONTRACT)
    expect(keys).toEqual([...keys].sort())
  })

  it('maps only real lv1 / lv2 component directories to a non-empty role', () => {
    for (const [name, role] of Object.entries(ROLE_NAME_CONTRACT)) {
      const dir = componentDirOf(name)
      expect(dir, `${name} is in ROLE_NAME_CONTRACT but has no lv1 / lv2 directory`).toBeDefined()
      expect(statSync(dir as string).isDirectory(), `${dir} is not a directory`).toBe(true)
      expect(typeof role === 'string' && role.length > 0, `${name} has an empty role`).toBe(true)
    }
  })

  it('ROLE_NAME_EXEMPT lists only real lv1 / lv2 dirs and is disjoint from the contract', () => {
    const contract = new Set(Object.keys(ROLE_NAME_CONTRACT))
    for (const name of ROLE_NAME_EXEMPT) {
      expect(
        componentDirOf(name),
        `${name} is in ROLE_NAME_EXEMPT but has no lv1 / lv2 directory`,
      ).toBeDefined()
      expect(contract.has(name), `${name} is in BOTH ROLE_NAME_CONTRACT and ROLE_NAME_EXEMPT`).toBe(
        false,
      )
    }
  })

  it('has no component name shared by lv1 and lv2 (the maps are keyed by name)', () => {
    const lv1 = new Set(discoverComponents(lv1Dir))
    const shared = discoverComponents(lv2Dir).filter((name) => lv1.has(name))
    expect(shared, `name(s) in both lv1 and lv2: ${shared.join(', ')}`).toEqual([])
  })

  it('classifies EVERY lv1 / lv2 into exactly one of contract / exempt (partition guard)', () => {
    // The forcing function: a new component added without being placed in
    // either set (or placed in both) fails here, instead of silently
    // defaulting `roleTest` to `na`. This is the role-column counterpart to
    // PARITY_EXEMPT's coverage.
    const names = [...discoverComponents(lv1Dir), ...discoverComponents(lv2Dir)]
    const { unclassified, both } = roleContractPartitionGaps(names)
    expect(
      unclassified,
      `component(s) in neither ROLE_NAME_CONTRACT nor ROLE_NAME_EXEMPT — add each to exactly one (see the MAINTENANCE note in audit-coverage.mjs): ${unclassified.join(', ')}`,
    ).toEqual([])
    expect(both, `component(s) in both sets: ${both.join(', ')}`).toEqual([])
  })
})

describe('PARITY_EXEMPT', () => {
  // The set is hand-maintained (see the MAINTENANCE comment in
  // audit-coverage.mjs) — the add-lv1-component skill inserts a C/D
  // component alphabetically rather than generating a parity story+spec.
  // These guards turn "inserted in the wrong order" / "named a directory
  // that doesn't exist" from a silent audit mis-classification into a CI
  // failure, since nothing else pins the contents of the set.
  const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..')
  const lv1Dir = join(repoRoot, 'src/components/lv1')

  it('is declared in alphabetical order', () => {
    const entries = [...PARITY_EXEMPT]
    expect(entries).toEqual([...entries].sort())
  })

  it('lists only real lv1 component directories', () => {
    for (const name of PARITY_EXEMPT) {
      const dir = join(lv1Dir, name)
      expect(existsSync(dir), `${name} is in PARITY_EXEMPT but ${dir} does not exist`).toBe(true)
      expect(statSync(dir).isDirectory(), `${dir} is not a directory`).toBe(true)
    }
  })
})

describe('LV2_INTERACTIVE', () => {
  // Same maintenance shape as PARITY_EXEMPT: hand-maintained, alphabetical,
  // and every entry must name a real lv2 directory. Empty until #568.
  const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..')
  const lv2Dir = join(repoRoot, 'src/components/lv2')

  it('is declared in alphabetical order', () => {
    const entries = [...LV2_INTERACTIVE]
    expect(entries).toEqual([...entries].sort())
  })

  it('lists only real lv2 component directories', () => {
    for (const name of LV2_INTERACTIVE) {
      const dir = join(lv2Dir, name)
      expect(existsSync(dir), `${name} is in LV2_INTERACTIVE but ${dir} does not exist`).toBe(true)
      expect(statSync(dir).isDirectory(), `${dir} is not a directory`).toBe(true)
    }
  })
})

describe('vrtSkipReason', () => {
  const spec = [
    'const stories = [',
    "  'all-variants',",
    "  // 'states' — visual covered by 'full-matrix'",
    '] as const',
  ].join('\n')

  it('treats Playground as skipped by rule', () => {
    expect(vrtSkipReason('playground', spec)).toBe('by rule')
    expect(vrtSkipReason('playground-story', spec)).toBe('by rule')
  })

  it('accepts a story named in a skip comment', () => {
    expect(vrtSkipReason('states', spec)).toBe('documented')
  })

  it('flags a story that is neither in the roster nor named in a comment', () => {
    expect(vrtSkipReason('solid-treatments', spec)).toBe('undocumented')
  })
})

describe('storyIdsFromSource', () => {
  it('derives story ids from export names the way Storybook does', () => {
    const source = [
      'export const Playground: Story = {}',
      'export const AllVariants: Story = {}',
      'export const IconOnly = {}',
      'const helper = 1',
      'export default meta',
    ].join('\n')
    expect(storyIdsFromSource(source)).toEqual(['playground', 'all-variants', 'icon-only'])
  })
})

describe('undocumentedVrtSkips', () => {
  let root: string
  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'vrt-roster-'))
  })
  afterEach(() => {
    rmSync(root, { recursive: true, force: true })
  })

  function component(stories: string, spec: string) {
    writeFileSync(join(root, 'Foo.stories.tsx'), stories)
    writeFileSync(join(root, 'Foo.vrt.spec.ts'), spec)
    return root
  }

  const stories = [
    'export const Playground: Story = {}',
    'export const AllVariants: Story = {}',
    'export const Sizes: Story = {}',
    'export const Icons: Story = {}',
  ].join('\n')

  it('accepts stories that are in the roster, skipped with a reason, or Playground', () => {
    const dir = component(
      stories,
      "const stories = [\n  'all-variants',\n  'sizes',\n  // 'icons' — visual covered by 'all-variants'\n] as const",
    )
    expect(undocumentedVrtSkips(dir)).toEqual([])
  })

  it('lists a story that is neither in the roster nor named in a skip comment', () => {
    const dir = component(stories, "const stories = ['all-variants'] as const")
    expect(undocumentedVrtSkips(dir)).toEqual(['sizes', 'icons'])
  })

  it('does not count an id that appears only inside a comment as a roster entry', () => {
    const dir = component(
      stories,
      "const stories = ['all-variants', 'sizes'] as const\n// see icons",
    )
    expect(undocumentedVrtSkips(dir)).toEqual(['icons'])
  })
})

describe('auditComponent — vrt.roster', () => {
  let root: string
  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'vrt-roster-audit-'))
  })
  afterEach(() => {
    rmSync(root, { recursive: true, force: true })
  })

  it('fails the row and names the story when a story is skipped without a reason', () => {
    const dir = makeComponent(root, 'Foo', {})
    writeFileSync(join(dir, 'Foo.stories.tsx'), 'export const Extra: Story = {}\n')
    const row = auditComponent({ name: 'Foo', componentDir: dir, exported: true, exempt: false })
    expect(row.files.vrtRoster).toBe('missing')
    expect(row.missing.some((m) => m.includes('extra'))).toBe(true)
  })
})

// audit-coverage.mjs copies Storybook's id derivation because the CI `audit`
// job runs it without dependencies. Pin the copy to the real functions over
// every story export in the repo, so a Storybook change that alters ids fails
// here instead of silently mis-auditing the VRT roster.
describe('storyIdFromExportName', () => {
  it("matches Storybook's storyNameFromExport + sanitize for every story in the repo", () => {
    const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'src')
    const names: string[] = []
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name)
        if (entry.isDirectory()) walk(full)
        else if (entry.name.endsWith('.stories.tsx')) {
          for (const [, name] of readFileSync(full, 'utf8').matchAll(
            /^export const (\w+)\s*[:=]/gm,
          )) {
            names.push(name)
          }
        }
      }
    }
    walk(root)
    expect(names.length).toBeGreaterThan(100)
    for (const name of names) {
      expect(storyIdFromExportName(name), name).toBe(sanitize(storyNameFromExport(name)))
    }
  })

  it('handles digits and acronyms the way Storybook does', () => {
    for (const name of ['H2Heading', 'WithURL', 'Size2xl', 'PlaygroundStory', 'ARIALabel']) {
      expect(storyIdFromExportName(name), name).toBe(sanitize(storyNameFromExport(name)))
    }
  })
})
