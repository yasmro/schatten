import AxeBuilder from '@axe-core/playwright'
import { expect, type Locator, type Page, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-progress'

// 'playground' — interactive only; not a distinct visual state.
const stories = ['values', 'sizes', 'indeterminate', 'with-label'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

async function ready(page: Page) {
  await page.waitForLoadState('networkidle')
  const root = page.locator('#storybook-root')
  await root.waitFor({ state: 'visible', timeout: 10_000 })
  await page.waitForFunction(
    () => {
      const el = document.querySelector('#storybook-root')
      return el && el.children.length > 0
    },
    { timeout: 10_000 },
  )
  return root
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Progress / ${story} / ${theme}`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      const root = await ready(page)

      // Pause the indeterminate slide for a deterministic still frame.
      await page.addStyleTag({
        content: `
          *, *::before, *::after {
            animation-play-state: paused !important;
            animation-delay: -0.0001s !important;
          }
        `,
      })

      await expect(root).toHaveScreenshot(`${story}-${theme}.png`)
    })

    test(`Progress / ${story} / ${theme} / a11y`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      await page.waitForLoadState('networkidle')

      const root = page.locator('#storybook-root')
      await root.waitFor({ state: 'visible', timeout: 10_000 })

      const results = await new AxeBuilder({ page })
        .include('#storybook-root')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  }
}

// Interaction tests. They carry no theme suffix, so the Tests tab counts them
// as browser interaction tests and not as screenshots.

test('Progress / reduced motion turns the indeterminate slide into a pulse', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(storyUrl('indeterminate', 'light'))
  const root = await ready(page)
  const bar = root.locator('progress:indeterminate').first()
  await expect(bar).toBeVisible()
  const name = await bar.evaluate((el) => getComputedStyle(el).animationName)
  expect(name).toBe('schatten-progress-pulse')
})

test('Progress / the indeterminate bar slides when motion is allowed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(storyUrl('indeterminate', 'light'))
  const root = await ready(page)
  const name = await root
    .locator('progress:indeterminate')
    .first()
    .evaluate((el) => getComputedStyle(el).animationName)
  expect(name).toBe('schatten-progress-slide')
})

/** The `r,g,b` of the pixel at `fx` (0–1) along `fy` (0–1, default the middle) of `locator`'s box. */
async function pixelAt(page: Page, locator: Locator, fx: number, fy = 0.5): Promise<string> {
  const box = await locator.boundingBox()
  if (!box) throw new Error('no box')
  const shot = await page.screenshot({
    clip: { x: box.x, y: box.y, width: box.width, height: box.height },
  })
  return page.evaluate(
    async ({ b64, fx, fy, w, h }) => {
      const img = new Image()
      img.src = `data:image/png;base64,${b64}`
      await img.decode()
      const c = document.createElement('canvas')
      c.width = img.width
      c.height = img.height
      const ctx = c.getContext('2d') as CanvasRenderingContext2D
      ctx.drawImage(img, 0, 0)
      const scale = img.width / w
      const d = ctx.getImageData(
        Math.floor(fx * img.width),
        Math.min(img.height - 1, Math.floor(fy * h * scale)),
        1,
        1,
      ).data
      return `${d[0]},${d[1]},${d[2]}`
    },
    { b64: shot.toString('base64'), fx, fy, w: box.width, h: box.height },
  )
}

test('Progress / the indeterminate bar slides right to left in a right-to-left page', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(storyUrl('indeterminate', 'light'))
  const root = await ready(page)
  await page.evaluate(() => {
    document.documentElement.dir = 'rtl'
  })
  const info = await root
    .locator('progress:indeterminate')
    .first()
    .evaluate((el) => [el.matches(':dir(rtl)'), getComputedStyle(el).animationName])
  expect(info).toEqual([true, 'schatten-progress-slide-rtl'])
})

test('Progress / the corners are square: all four corners are painted like the row they sit in', async ({
  page,
}) => {
  await page.goto(storyUrl('values', 'light'))
  const root = await ready(page)
  const bar = root.locator('progress[value="50"]')
  // The tail is flat colour, so a corner of the bar must equal the middle of the bar.
  const tailMiddle = await pixelAt(page, bar, 0)
  const trackMiddle = await pixelAt(page, bar, 0.999)
  expect(await pixelAt(page, bar, 0, 0)).toBe(tailMiddle)
  expect(await pixelAt(page, bar, 0, 0.999)).toBe(tailMiddle)
  expect(await pixelAt(page, bar, 0.999, 0)).toBe(trackMiddle)
  expect(await pixelAt(page, bar, 0.999, 0.999)).toBe(trackMiddle)
})

/** The `r,g,b` the browser paints for a system colour, read off a probe element. */
async function systemColor(page: Page, name: string): Promise<string> {
  const probe = page.locator('#st-probe')
  await page.evaluate((n) => {
    const el = document.createElement('div')
    el.id = 'st-probe'
    el.style.cssText = `position:fixed;left:0;top:0;width:20px;height:20px;background-color:${n}`
    document.body.append(el)
  }, name)
  const rgb = await pixelAt(page, probe, 0.5)
  await probe.evaluate((el) => el.remove())
  return rgb
}

test('Progress / forced colors keeps the track border', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto(storyUrl('values', 'light'))
  const root = await ready(page)
  const border = await root
    .locator('progress[value="50"]')
    .evaluate((el) => getComputedStyle(el).borderTopColor)
  expect(border).not.toBe('rgba(0, 0, 0, 0)')
})

test('Progress / forced colors paints the bar with Highlight and the track with Canvas', async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto(storyUrl('values', 'light'))
  const root = await ready(page)
  const track = root.locator('progress[value="50"]')
  const highlight = await systemColor(page, 'Highlight')
  const canvas = await systemColor(page, 'Canvas')
  expect(highlight).not.toBe(canvas)
  expect(await pixelAt(page, track, 0.25)).toBe(highlight)
  expect(await pixelAt(page, track, 0.75)).toBe(canvas)
})

test('Progress / forced colors paints the indeterminate band with Highlight', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto(storyUrl('indeterminate', 'light'))
  const root = await ready(page)
  // Without the slide the band rests at the left 40% of the track.
  await page.addStyleTag({ content: '.st-progress { animation: none !important; }' })
  const track = root.locator('progress:indeterminate').nth(1)
  const highlight = await systemColor(page, 'Highlight')
  const canvas = await systemColor(page, 'Canvas')
  expect(await pixelAt(page, track, 0.2)).toBe(highlight)
  expect(await pixelAt(page, track, 0.8)).toBe(canvas)
})

// WCAG 1.4.11: the bar must stand out from the track by 3:1 at both ends. The
// bar is a gradient from a faint tail to a solid tip, so the tail is the weak
// end. A pseudo-element cannot be read with getComputedStyle, so this samples
// rendered pixels.
const SEASONS: string[] = [
  'none',
  'spring-early',
  'spring-late',
  'summer-early',
  'summer-peak',
  'autumn-early',
  'autumn-late',
  'winter-early',
  'winter-deep',
]

// WCAG asks for 3:1. The tail is kept at 3.2:1 or more so a small colour change
// does not fail the test.
const MIN_RATIO = 3.2

function luminance([r, g, b]: number[]): number {
  const lin = (c: number) => {
    const v = c / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a.split(',').map(Number)), luminance(b.split(',').map(Number))].sort(
    (x, y) => y - x,
  )
  return (hi + 0.05) / (lo + 0.05)
}

test('Progress / the bar is 3:1 against the track at the tail and the tip, in every mode and season', async ({
  page,
}) => {
  const worst: string[] = []
  for (const theme of themes) {
    for (const season of SEASONS) {
      await page.goto(
        `/iframe.html?id=${STORY_ID_PREFIX}--values&globals=theme:${theme};season:${season}&viewMode=story`,
      )
      const root = await ready(page)
      const track = root.locator('progress[value="50"]')
      const tail = await pixelAt(page, track, 0.005)
      const tip = await pixelAt(page, track, 0.49)
      const empty = await pixelAt(page, track, 0.9)
      expect(tail, `${theme} ${season}: the bar is a gradient, not flat`).not.toBe(tip)
      for (const [end, color] of [
        ['tail', tail],
        ['tip', tip],
      ] as const) {
        const ratio = contrast(color, empty)
        if (ratio < MIN_RATIO) worst.push(`${theme} ${season} ${end}: ${ratio.toFixed(3)}`)
      }
    }
  }
  expect(worst).toEqual([])
})
