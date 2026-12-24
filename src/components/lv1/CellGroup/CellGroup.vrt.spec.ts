import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-cellgroup'

// Only stories that represent distinct visual states.
// 'playground' — interactive only; not a distinct visual state
// 'focus-ring' — a ring shows only while focused; the interaction test below reads it
const stories = [
  'numbers',
  'label-and-value',
  'free-content',
  'with-badge',
  'narrow',
  'inside-card',
] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`CellGroup / ${story} / ${theme}`, async ({ page }) => {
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

    test(`CellGroup / ${story} / ${theme} / a11y`, async ({ page }) => {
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

// jsdom draws nothing and a computed style does not show clipping, so the ring
// is read from pixels: each side must change when the button takes focus.
for (const theme of themes) {
  test(`CellGroup / focus ring stays whole on every side in ${theme}`, async ({ page }) => {
    await page.goto(storyUrl('focus-ring', theme))
    await page.waitForLoadState('networkidle')
    const buttons = page.locator('#storybook-root button')
    await expect(buttons).toHaveCount(7)

    // 1px squares 3px outside the middle of each side, inside the 4px ring.
    const sides = async (index: number) => {
      const box = await buttons.nth(index).boundingBox()
      if (!box) throw new Error(`button ${index} has no box`)
      const points = [
        [box.x - 3, box.y + box.height / 2],
        [box.x + box.width + 2, box.y + box.height / 2],
        [box.x + box.width / 2, box.y - 3],
        [box.x + box.width / 2, box.y + box.height + 2],
      ]
      const shots = points.map(([x, y]) =>
        page.screenshot({ clip: { x, y, width: 1, height: 1 }, animations: 'disabled' }),
      )
      return Promise.all(shots)
    }

    for (let index = 0; index < 7; index++) {
      const before = await sides(index)
      await page.keyboard.press('Tab')
      await expect(buttons.nth(index)).toBeFocused()
      const after = await sides(index)
      for (const [side, name] of ['left', 'right', 'top', 'bottom'].entries()) {
        expect(after[side].equals(before[side]), `button ${index}, ${name} side`).toBe(false)
      }
    }
  })
}
