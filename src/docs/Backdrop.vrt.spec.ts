import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

const STORY_ID_PREFIX = 'tokens-backdrop'

// 'tokens-and-usage' — a docs page of prose, a table and code that draws no
// backdrop, so a screenshot would pin nothing (vrt-spec-guideline.md §docs /
// token stories). Its values are pinned by Backdrop.drift.test.ts.
// 'motion-playing' — moving frames, no stable picture; its frames are pinned by
// the paused 'motion-soft' and 'motion-vivid'.
const stories = [
  'mesh',
  'grain-and-second-hue',
  'deep',
  'vivid',
  'soft',
  'motion-soft',
  'motion-vivid',
] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

/**
 * A WebGL canvas is created only once its region is on screen, so a motion
 * story needs a viewport that holds every region, and each must have drawn.
 */
async function waitForFrames(page: Page) {
  await page.waitForFunction(() => {
    const canvases = [...document.querySelectorAll('canvas[data-state]')]
    return canvases.length > 0 && canvases.every((c) => c.getAttribute('data-state') !== 'pending')
  })
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Backdrop / ${story} / ${theme}`, async ({ page }) => {
      if (story.startsWith('motion')) await page.setViewportSize({ width: 1280, height: 1400 })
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

      if (story.startsWith('motion')) await waitForFrames(page)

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

// The season's stops reach the region by inheritance from its `data-theme` element.
test('Backdrop / vivid follows the nearest season and yields to a stop override', async ({
  page,
}) => {
  await page.goto(storyUrl('vivid', 'light'))
  await page.waitForSelector('.st-backdrop--vivid')
  const result = await page.evaluate(() => {
    const images = [...document.querySelectorAll<HTMLElement>('.st-backdrop--vivid')].map(
      (el) => getComputedStyle(el).backgroundImage,
    )
    const winter = document.querySelector<HTMLElement>(
      '[data-theme="season--winter-deep"] .st-backdrop--vivid',
    ) as HTMLElement
    winter.style.setProperty('--st-backdrop-stop-4', 'rgb(1, 2, 3)')
    return {
      count: images.length,
      distinct: new Set(images).size,
      overridden: getComputedStyle(winter).backgroundImage,
    }
  })
  expect(result.count).toBe(9)
  expect(result.distinct).toBe(9)
  expect(result.overridden).toContain('rgb(1, 2, 3)')
})

test('Backdrop / vivid grain falls back to its own default', async ({ page }) => {
  await page.goto(storyUrl('vivid', 'light'))
  await page.waitForSelector('.st-backdrop--vivid')
  const opacity = await page.evaluate(() => {
    const el = document.querySelector('.st-backdrop--vivid') as HTMLElement
    const read = () => getComputedStyle(el, '::before').opacity
    const unset = read()
    return [
      unset,
      ...['8%', 'none', '0', '0.9'].map((value) => {
        el.style.setProperty('--st-backdrop-grain', value)
        return read()
      }),
    ]
  })
  expect(opacity).toEqual(['0.18', '0.18', '0.18', '0', '0.25'])
})

test('Backdrop / vivid drops the layers under forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto(storyUrl('vivid', 'light'))
  await page.waitForSelector('.st-backdrop--vivid')
  const state = await page.evaluate(() => {
    const el = document.querySelector('.st-backdrop--vivid') as HTMLElement
    return {
      image: getComputedStyle(el).backgroundImage,
      grain: getComputedStyle(el, '::before').display,
    }
  })
  expect(state).toEqual({ image: 'none', grain: 'none' })
})

for (const story of ['motion-soft', 'motion-vivid'] as const) {
  for (const theme of themes) {
    test(`Backdrop / ${story} / ${theme} / a11y`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 1400 })
      await page.goto(storyUrl(story, theme))
      await waitForFrames(page)

      const results = await new AxeBuilder({ page })
        .include('#storybook-root')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  }
}

test('Backdrop / pause button stops and starts the motion on real click and keyboard', async ({
  page,
}) => {
  await page.goto(storyUrl('motion-playing', 'light'))
  await waitForFrames(page)
  const soft = page.locator('.st-backdrop--soft').first()
  const frame = () => soft.locator('canvas').screenshot()

  const moving = await frame()
  await page.waitForTimeout(700)
  expect(await frame()).not.toEqual(moving)

  await soft.getByRole('button', { name: 'Pause background animation' }).click()
  const play = soft.getByRole('button', { name: 'Play background animation' })
  await expect(play).toBeFocused()
  await page.mouse.move(0, 0)
  await page.waitForTimeout(100)
  const stopped = await frame()
  await page.waitForTimeout(700)
  expect(await frame()).toEqual(stopped)

  await page.keyboard.press('Enter')
  await expect(soft.getByRole('button', { name: 'Pause background animation' })).toBeVisible()
  await page.waitForTimeout(700)
  expect(await frame()).not.toEqual(stopped)
})

test('Backdrop / reduced motion draws a still frame with no button', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(storyUrl('motion-playing', 'light'))
  await waitForFrames(page)
  const canvas = page.locator('canvas[data-state]').first()
  await expect(canvas).toHaveAttribute('data-state', 'still')
  await expect(page.getByRole('button')).toHaveCount(0)
  const first = await canvas.screenshot()
  await page.waitForTimeout(700)
  expect(await canvas.screenshot()).toEqual(first)
})

test('Backdrop / forced colors hides the canvas and the button, and they come back', async ({
  page,
}) => {
  await page.goto(storyUrl('motion-playing', 'light'))
  await waitForFrames(page)
  const canvas = page.locator('canvas[data-state]').first()
  await expect(page.getByRole('button').first()).toBeVisible()

  await page.emulateMedia({ forcedColors: 'active' })
  await expect(canvas).toBeHidden()
  await expect(page.getByRole('button')).toHaveCount(0)

  await page.emulateMedia({ forcedColors: 'none' })
  await expect(canvas).toBeVisible()
  await expect(page.getByRole('button').first()).toBeVisible()
})
