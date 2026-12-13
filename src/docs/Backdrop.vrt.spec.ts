import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'tokens-backdrop'

const stories = ['mesh', 'grain-and-second-hue', 'tokens-and-usage'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Backdrop / ${story} / ${theme}`, async ({ page }) => {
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

      await expect(page).toHaveScreenshot(`backdrop-${story}-${theme}.png`, { fullPage: true })
    })
  }
}

// A region with `--st-backdrop-grain: 0` has no visible grain, and under forced
// colors the gradient and the grain are gone (#703). Real-browser computed style.
test('Backdrop / grain 0 and forced colors drop the layers', async ({ page }) => {
  await page.goto(storyUrl('mesh', 'light'))
  await page.waitForSelector('.st-backdrop')
  const grain = await page.evaluate(() => {
    const el = document.querySelector('.st-backdrop') as HTMLElement
    el.style.setProperty('--st-backdrop-grain', '0')
    return getComputedStyle(el, '::before').opacity
  })
  expect(grain).toBe('0')

  await page.emulateMedia({ forcedColors: 'active' })
  const forced = await page.evaluate(() => {
    const el = document.querySelector('.st-backdrop') as HTMLElement
    return {
      image: getComputedStyle(el).backgroundImage,
      grain: getComputedStyle(el, '::before').display,
    }
  })
  expect(forced).toEqual({ image: 'none', grain: 'none' })
})

test('Backdrop / contrast preferences drop the layers', async ({ page }) => {
  await page.emulateMedia({ contrast: 'more' })
  await page.goto(storyUrl('mesh', 'light'))
  await page.waitForSelector('.st-backdrop')
  const state = await page.evaluate(() => {
    const el = document.querySelector('.st-backdrop') as HTMLElement
    return {
      image: getComputedStyle(el).backgroundImage,
      grain: getComputedStyle(el, '::before').display,
    }
  })
  expect(state).toEqual({ image: 'none', grain: 'none' })
})
