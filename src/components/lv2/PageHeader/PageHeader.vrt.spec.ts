import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv2-pageheader'

// 'playground' — interactive only; not a distinct visual state (covered by 'sizes').
const stories = ['sizes', 'compositions', 'narrow'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`PageHeader / ${story} / ${theme}`, async ({ page }) => {
      // The narrow layout is a viewport media query, so the story needs a real narrow viewport.
      if (story === 'narrow') await page.setViewportSize({ width: 375, height: 700 })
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

    test(`PageHeader / ${story} / ${theme} / a11y`, async ({ page }) => {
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

// The media query follows the viewport. The screenshot above cannot tell a
// media-query column from a wrap, so read the computed layout instead.
async function rowDirection(page: import('@playwright/test').Page, story: string, width: number) {
  await page.setViewportSize({ width, height: 700 })
  await page.goto(storyUrl(story, 'light'))
  await page.locator('#storybook-root .st-page-header').first().waitFor({ state: 'visible' })
  return page.evaluate(() => {
    const row = document.querySelector('#storybook-root .st-page-header > :last-child')
    return row ? getComputedStyle(row).flexDirection : null
  })
}

test('PageHeader / stacks the actions under the title at 375px', async ({ page }) => {
  expect(await rowDirection(page, 'narrow', 375)).toBe('column')
})

test('PageHeader / stacks the actions at exactly 640px', async ({ page }) => {
  expect(await rowDirection(page, 'narrow', 640)).toBe('column')
})

test('PageHeader / keeps the actions beside the title at 641px', async ({ page }) => {
  expect(await rowDirection(page, 'narrow', 641)).toBe('row')
})
