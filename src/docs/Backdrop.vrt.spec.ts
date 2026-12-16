import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'tokens-backdrop'

// 'tokens-and-usage' — a docs page of prose, a table and code that draws no
// backdrop, so a screenshot would pin nothing (vrt-spec-guideline.md §docs /
// token stories). Its values are pinned by Backdrop.drift.test.ts.
const stories = ['mesh', 'grain-and-second-hue', 'vivid'] as const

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

      // The mesh and the grain are a few levels of color off the base: at the
      // default per-pixel threshold (0.2) the shot still passes with both gone.
      await expect(page).toHaveScreenshot(`backdrop-${story}-${theme}.png`, {
        fullPage: true,
        threshold: 0.01,
      })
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

// `opacity: min(8%, 0.1)` would be void, leaving the grain at 1. The registered
// `<number>` property turns any non-number into the default (#703).
test('Backdrop / a grain value that is not a number falls back to 0.08', async ({ page }) => {
  await page.goto(storyUrl('mesh', 'light'))
  await page.waitForSelector('.st-backdrop')
  const opacity = await page.evaluate(() => {
    const el = document.querySelector('.st-backdrop') as HTMLElement
    return ['8%', 'none', '0.08px', ' '].map((value) => {
      el.style.setProperty('--st-backdrop-grain', value)
      return getComputedStyle(el, '::before').opacity
    })
  })
  expect(opacity).toEqual(['0.08', '0.08', '0.08', '0.08'])
})

test('Backdrop / print and reduced transparency drop the layers', async ({ page }) => {
  await page.goto(storyUrl('mesh', 'light'))
  await page.waitForSelector('.st-backdrop')
  const layers = () =>
    page.evaluate(() => {
      const el = document.querySelector('.st-backdrop') as HTMLElement
      return {
        image: getComputedStyle(el).backgroundImage,
        grain: getComputedStyle(el, '::before').display,
      }
    })

  await page.emulateMedia({ media: 'print' })
  expect(await layers()).toEqual({ image: 'none', grain: 'none' })

  await page.emulateMedia({ media: 'screen' })
  expect((await layers()).image).toContain('radial-gradient')

  // Playwright has no option for this preference; ask Chromium directly.
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
  })
  expect(await layers()).toEqual({ image: 'none', grain: 'none' })
})
