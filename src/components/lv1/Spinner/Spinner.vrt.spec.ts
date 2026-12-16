import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-spinner'

const stories = ['all-types', 'sizes', 'on-dark-background'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Spinner / ${story} / ${theme}`, async ({ page }) => {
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

      // Pause animations for consistent screenshots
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

    test(`Spinner / ${story} / ${theme} / a11y`, async ({ page }) => {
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

/*
 * jsdom loads no stylesheet and the screenshots pause animations, so whether
 * the reduced-motion rules win is only visible in a real browser.
 */
test('Spinner / reduced motion replaces rotation and scaling with an opacity pulse', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(storyUrl('all-types', 'light'))
  await page.waitForLoadState('networkidle')

  const first = (part: string) => page.locator(`.st-spinner__${part}`).first()
  await expect(first('rotor')).toHaveCSS('animation-name', 'schatten-spinner-fade')
  await expect(first('dot')).toHaveCSS('animation-name', 'schatten-spinner-fade')
  await expect(first('ripple-1')).toHaveCSS('animation-name', 'none')
  await expect(first('ripple-2')).toHaveCSS('animation-name', 'none')
})

test('Spinner / rotates and ripples without a reduced motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(storyUrl('all-types', 'light'))
  await page.waitForLoadState('networkidle')

  const first = (part: string) => page.locator(`.st-spinner__${part}`).first()
  await expect(first('rotor')).toHaveCSS('animation-name', 'schatten-spin')
  await expect(first('dot')).toHaveCSS('animation-name', 'schatten-dot-breathe')
  await expect(first('ripple-1')).toHaveCSS('animation-name', 'schatten-ripple-wave')
  await expect(first('ripple-2')).toHaveCSS('animation-name', 'schatten-ripple-wave')
})
