import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'theming-seasonal-showcase'

/*
 * Roster note — deliberately lean (#151). Per-season color values are
 * already pinned by ThemeAudit's 16 per-special snapshots, and #376 (the
 * seasonal chroma retune) will re-baseline everything here; the showcase
 * pins only what those don't:
 *   - 'eight-seasons'    — all 8 seasons × both Modes, one shot per cell
 *   - 'dashboard-mockup' — page-scale composition at the two most contrasting
 *                          seasons (hue 12 vs 255), both Modes
 *   - 'side-by-side'     — SKIPPED: its seasons and Modes are cells of
 *                          'eight-seasons' (#732)
 *   - 'auto-season'      — SKIPPED: date-control demo; season rendering is
 *                          covered by 'eight-seasons', and the date→season
 *                          mapping is pinned by src/themes/seasonal/index.test.ts
 */

function storyUrl(storyId: string, query: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&${query}&viewMode=story`
}

async function waitForStoryRoot(page: import('@playwright/test').Page) {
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

/*
 * The ramp strip's rung N must paint `--color-theme-N`. A screenshot cannot say
 * so: the per-pixel `threshold` (0.2) counts a 500 swatch painted as 600 as the
 * same pixel, and one rung is under 1% of a cell (#761). So read the colors
 * the browser computed. `expected` is the variable resolved on a probe inside
 * the same cell, so the check holds for every season without a color table.
 */
const RUNGS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']

async function expectRampPaintsItsRungs(cell: import('@playwright/test').Locator) {
  const rungs = await cell.evaluate((el) => {
    const probe = document.createElement('span')
    el.appendChild(probe)
    const rungs = [...el.querySelectorAll<HTMLElement>('[title^="theme-"]')].map((swatch) => {
      const rung = swatch.title.replace('theme-', '')
      probe.style.backgroundColor = `var(--color-theme-${rung})`
      return {
        rung,
        painted: getComputedStyle(swatch).backgroundColor,
        expected: getComputedStyle(probe).backgroundColor,
      }
    })
    probe.remove()
    return rungs
  })
  expect(rungs.map((r) => r.rung)).toEqual(RUNGS)
  for (const { rung, painted, expected } of rungs) {
    expect.soft(painted, `rung ${rung}`).toBe(expected)
  }
  // Neighbouring rungs are different colors, so a swatch that shows its neighbour's
  // color cannot hide behind a ramp that happens to repeat a value.
  expect(new Set(rungs.map((r) => r.expected)).size, 'rungs of the ramp are distinct').toBe(11)
}

// One shot per season × Mode, clipped to the cell. `maxDiffPixelRatio` is a
// share of the image, so in one fullPage shot a regression in a single season
// stays under it (#756). The ratio is half the default because one rung of
// the ramp strip is under 1% of a cell. One page load per Mode; the
// assertions are soft so a failure names every season that moved.
for (const mode of ['light', 'dark'] as const) {
  test(`SeasonalShowcase / eight-seasons / ${mode}`, async ({ page }) => {
    await page.goto(storyUrl('eight-seasons', 'globals=theme:light'))
    const root = await waitForStoryRoot(page)
    const selector = mode === 'dark' ? '.dark' : ':not(.dark)'
    const cells = root.locator(`.seasonal-showcase-cell${selector}`)
    await expect(cells).toHaveCount(8)
    for (const cell of await cells.all()) {
      await expectRampPaintsItsRungs(cell)
      const theme = await cell.getAttribute('data-theme')
      const season = theme?.replace('season--', '')
      await expect.soft(cell).toHaveScreenshot(`eight-seasons-${season}-${mode}.png`, {
        maxDiffPixelRatio: 0.005,
      })
    }
  })
}

// Args (not toolbar globals) drive the season and mode, matching the story's
// toolbar-bypass design — the URL is the single source of theming.
// Representative pair only (spring-early hue 12 / winter-deep hue 255):
// the mockup pins page-scale composition, not per-season values.
for (const season of ['spring-early', 'winter-deep'] as const) {
  for (const mode of ['light', 'dark'] as const) {
    test(`SeasonalShowcase / dashboard-mockup / ${season} / ${mode}`, async ({ page }) => {
      const args = `args=season:season--${season};mode:${mode}`
      await page.goto(storyUrl('dashboard-mockup', args))
      const root = await waitForStoryRoot(page)
      await expect(root).toHaveScreenshot(`dashboard-mockup-${season}-${mode}.png`)
    })
  }
}
