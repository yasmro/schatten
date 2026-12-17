import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-sidebar'

// 'playground' — interactive only; visual covered by 'groups'.
const stories = [
  'links',
  'groups',
  'with-icons',
  'router-links',
  'counts',
  'dots',
  'long-labels',
  'current-with-trailing',
] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Sidebar / ${story} / ${theme}`, async ({ page }) => {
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

    test(`Sidebar / ${story} / ${theme} / a11y`, async ({ page }) => {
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

// jsdom loads no stylesheet and computes names differently; the name a screen
// reader gets from a label plus a trailing count or dot is checked in Chromium.
test('Sidebar / a trailing count is part of the link name', async ({ page }) => {
  await page.goto(storyUrl('counts', 'light'))
  await expect(page.getByRole('link', { name: 'Inbox 12', exact: true })).toBeVisible()
})

test('Sidebar / a dot label is part of the link name', async ({ page }) => {
  await page.goto(storyUrl('dots', 'light'))
  await expect(
    page.getByRole('link', { name: 'Messages Unread messages', exact: true }),
  ).toBeVisible()
})
