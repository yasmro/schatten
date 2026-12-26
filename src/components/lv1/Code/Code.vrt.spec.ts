import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-code'

// 'playground' — interactive only; not a distinct visual state
const stories = ['in-text', 'text-colors', 'headings', 'surfaces', 'narrow'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

async function openStory(page: Page, story: string, theme: string) {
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
  return root
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Code / ${story} / ${theme}`, async ({ page }) => {
      const root = await openStory(page, story, theme)
      await expect(root).toHaveScreenshot(`${story}-${theme}.png`)
    })

    test(`Code / ${story} / ${theme} / a11y`, async ({ page }) => {
      await openStory(page, story, theme)

      const results = await new AxeBuilder({ page })
        .include('#storybook-root')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  }
}
