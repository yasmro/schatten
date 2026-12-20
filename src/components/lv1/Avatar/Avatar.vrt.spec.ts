import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-avatar'

// 'playground' — interactive only; not a distinct visual state.
// 'with-broken-image' — no screenshot; exercised by the interaction test below.
// Each entry declares which sub-element must settle before the screenshot: Radix
// mounts `.st-avatar__image` only once the image has loaded, and renders
// `.st-avatar__fallback` otherwise — waiting on the right one makes the still
// frame deterministic.
const stories = [
  { id: 'sizes', settle: '.st-avatar__image' },
  { id: 'with-image', settle: '.st-avatar__image' },
  { id: 'fallback', settle: '.st-avatar__fallback' },
  { id: 'with-status', settle: '.st-avatar__status' },
] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const { id, settle } of stories) {
  for (const theme of themes) {
    test(`Avatar / ${id} / ${theme}`, async ({ page }) => {
      await page.goto(storyUrl(id, theme))
      await page.waitForLoadState('networkidle')

      const root = page.locator('#storybook-root')
      await root.waitFor({ state: 'visible', timeout: 10_000 })
      await page.locator(settle).first().waitFor({ state: 'visible', timeout: 10_000 })

      await expect(root).toHaveScreenshot(`${id}-${theme}.png`)
    })

    test(`Avatar / ${id} / ${theme} / a11y`, async ({ page }) => {
      await page.goto(storyUrl(id, theme))
      await page.waitForLoadState('networkidle')

      const root = page.locator('#storybook-root')
      await root.waitFor({ state: 'visible', timeout: 10_000 })
      await page.locator(settle).first().waitFor({ state: 'visible', timeout: 10_000 })

      const results = await new AxeBuilder({ page })
        .include('#storybook-root')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  }
}

// 区分 C (静的描画のみ) — the image→fallback swap is JS-driven and jsdom cannot
// reproduce the <img> error event, so pin the primary behaviour in a real
// browser: a broken `src` must surface the initials and drop the <img>.
// Runs under `pnpm test:vrt` (no `a11y` in the name).
test('Avatar / broken image falls back to initials', async ({ page }) => {
  await page.goto(storyUrl('with-broken-image', 'light'))
  await page.waitForLoadState('networkidle')

  const root = page.locator('#storybook-root')
  await root.waitFor({ state: 'visible', timeout: 10_000 })

  await expect(page.locator('.st-avatar__fallback')).toBeVisible()
  await expect(page.locator('.st-avatar__image')).toHaveCount(0)
})

// Forced colours repaint backgrounds and drop box-shadow, so the status dot keeps
// its shapes in system colours instead (Avatar.css). jsdom and the Vitest browser
// suite cannot switch the media feature, so pin it here: under
// `forced-colors: active` the four dots must still differ without colour.
test('Avatar / status dot keeps its shapes under forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto(storyUrl('with-status', 'light'))
  await page.waitForLoadState('networkidle')
  await page.locator('.st-avatar__status').first().waitFor({ state: 'visible', timeout: 10_000 })

  const read = (status: string) =>
    page
      .locator(`.st-avatar--md .st-avatar__status[data-status="${status}"]`)
      .first()
      .evaluate((el) => {
        const probe = (color: string) => {
          const p = document.createElement('span')
          p.style.color = color
          document.body.append(p)
          const c = getComputedStyle(p).color
          p.remove()
          return c
        }
        const s = getComputedStyle(el)
        return {
          backgroundImage: s.backgroundImage,
          backgroundColor: s.backgroundColor,
          borderWidth: s.borderTopWidth,
          canvas: probe('Canvas'),
          canvasText: probe('CanvasText'),
        }
      })

  const [online, away, busy, offline] = await Promise.all(
    ['online', 'away', 'busy', 'offline'].map(read),
  )
  // Filled in the system text colour, not left to the forced palette.
  expect(online.backgroundColor).toBe(online.canvasText)
  expect(away.backgroundImage).toContain('conic-gradient')
  expect(busy.backgroundImage).toContain('linear-gradient')
  // Hollow: a Canvas centre inside a border.
  expect(offline.backgroundColor).toBe(offline.canvas)
  expect(offline.borderWidth).toBe('2px')
})
