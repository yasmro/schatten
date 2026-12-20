import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv2-avatargroup'

// 'playground' — interactive only; not a distinct visual state (covered by 'sizes' and 'overflow').
// Radix mounts `.st-avatar__image` only once an image has loaded, so each story
// waits for it before the still frame is taken.
const stories = ['sizes', 'overflow', 'rtl'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`AvatarGroup / ${story} / ${theme}`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      await page.waitForLoadState('networkidle')

      const root = page.locator('#storybook-root')
      await root.waitFor({ state: 'visible', timeout: 10_000 })
      if (story !== 'overflow') {
        await page
          .locator('.st-avatar__image')
          .first()
          .waitFor({ state: 'visible', timeout: 10_000 })
      }
      await page.waitForFunction(
        () => {
          const el = document.querySelector('#storybook-root')
          return el && el.children.length > 0
        },
        { timeout: 10_000 },
      )

      await expect(root).toHaveScreenshot(`${story}-${theme}.png`)
    })

    test(`AvatarGroup / ${story} / ${theme} / a11y`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      await page.waitForLoadState('networkidle')

      const root = page.locator('#storybook-root')
      await root.waitFor({ state: 'visible', timeout: 10_000 })
      if (story !== 'overflow') {
        await page
          .locator('.st-avatar__image')
          .first()
          .waitFor({ state: 'visible', timeout: 10_000 })
      }

      const results = await new AxeBuilder({ page })
        .include('#storybook-root')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  }
}

// Windows High Contrast: a box-shadow is not painted, so the cut between avatars
// comes from an outline in the Canvas colour.
test('AvatarGroup / forced-colors draws the cut as an outline', async ({ browser }) => {
  const context = await browser.newContext({ forcedColors: 'active' })
  const page = await context.newPage()
  await page.goto(storyUrl('sizes', 'light'))
  const avatar = page.locator('.st-avatar-group > .st-avatar').first()
  await avatar.waitFor({ state: 'visible', timeout: 10_000 })
  const outline = await avatar.evaluate((el) => {
    const s = getComputedStyle(el)
    return { style: s.outlineStyle, width: s.outlineWidth, color: s.outlineColor }
  })
  // The cut must be drawn in the Canvas colour, not just any colour.
  const canvas = await page.evaluate(() => {
    const probe = document.createElement('span')
    probe.style.cssText = 'forced-color-adjust: none; color: Canvas'
    document.body.append(probe)
    const color = getComputedStyle(probe).color
    probe.remove()
    return color
  })
  expect(outline).toEqual({ style: 'solid', width: '2px', color: canvas })
  // Each circle keeps a visible edge: the fill is Canvas here, so only the border draws it.
  const border = await avatar.evaluate((el) => getComputedStyle(el).borderTopStyle)
  expect(border).toBe('solid')
  await context.close()
})
