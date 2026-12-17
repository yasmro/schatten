import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-input'

const stories = [
  'sizes',
  'types',
  'with-text',
  'with-icons',
  // 'error-state' is the canonical id (the `ErrorState` story — the id
  // derives from the export name, not the `name: 'Error'` label). Do NOT
  // shorten to 'error': that id doesn't exist and only ever resolved via
  // Storybook's prefix-redirect, which silently breaks the moment an
  // `error-*` sibling story is added.
  'error-state',
  'disabled',
  'disabled-with-error',
  'read-only',
  'disabled-vs-read-only',
  'read-only-with-error',
  'text-overrides-icon',
] as const

// Stories that get the axe scan but no screenshot (#732).
const noScreenshot = new Set<(typeof stories)[number]>([
  // 'disabled-vs-read-only' — visual covered by 'disabled' and 'read-only'
  'disabled-vs-read-only',
])

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    if (!noScreenshot.has(story)) {
      test(`Input / ${story} / ${theme}`, async ({ page }) => {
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
    }

    test(`Input / ${story} / ${theme} / a11y`, async ({ page }) => {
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
