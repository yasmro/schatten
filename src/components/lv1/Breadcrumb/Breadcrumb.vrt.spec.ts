import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-breadcrumb'

// 'playground' — interactive only; not a distinct visual state (covered by 'levels').
const stories = ['levels', 'wrapping', 'current-as-link'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Breadcrumb / ${story} / ${theme}`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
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

      await expect(root).toHaveScreenshot(`${story}-${theme}.png`)
    })

    test(`Breadcrumb / ${story} / ${theme} / a11y`, async ({ page }) => {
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

// Neither of these shows up in the screenshots above or in axe: they render
// LTR, without forced colors and without focus.
test('Breadcrumb / a focused link keeps an outline in forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto(storyUrl('current-as-link', 'light'))

  const link = page.getByRole('link', { name: 'Home' })
  await link.waitFor({ state: 'visible', timeout: 10_000 })
  await page.keyboard.press('Tab')

  await expect(link).toBeFocused()
  await expect(link).toHaveCSS('outline-style', 'solid')
  await expect(link).toHaveCSS('outline-width', '2px')
})

test('Breadcrumb / the separator leans the other way in RTL', async ({ page }) => {
  await page.goto(storyUrl('current-as-link', 'light'))

  const item = page.locator('.st-breadcrumb__item').nth(1)
  await item.waitFor({ state: 'visible', timeout: 10_000 })
  const rotation = () => item.evaluate((el) => getComputedStyle(el, '::before').rotate)

  expect(await rotation()).toBe('20deg')
  await page.locator('html').evaluate((el) => el.setAttribute('dir', 'rtl'))
  expect(await rotation()).toBe('-20deg')
  await item.evaluate((el) => el.closest('nav')?.setAttribute('dir', 'ltr'))
  expect(await rotation()).toBe('20deg')
})
