import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-progress'

// 'playground' — interactive only; not a distinct visual state.
const stories = ['values', 'sizes', 'indeterminate', 'with-label'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

async function ready(page: import('@playwright/test').Page) {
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
    test(`Progress / ${story} / ${theme}`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      const root = await ready(page)

      // Pause the indeterminate slide for a deterministic still frame.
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

    test(`Progress / ${story} / ${theme} / a11y`, async ({ page }) => {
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

// Interaction tests. They carry no theme suffix, so the Tests tab counts them
// as browser interaction tests and not as screenshots.

test('Progress / reduced motion turns the indeterminate slide into a pulse', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(storyUrl('indeterminate', 'light'))
  const root = await ready(page)
  const bar = root.locator('progress:indeterminate').first()
  await expect(bar).toBeVisible()
  const name = await bar.evaluate((el) => getComputedStyle(el).animationName)
  expect(name).toBe('schatten-progress-pulse')
})

test('Progress / the indeterminate bar slides when motion is allowed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(storyUrl('indeterminate', 'light'))
  const root = await ready(page)
  const name = await root
    .locator('progress:indeterminate')
    .first()
    .evaluate((el) => getComputedStyle(el).animationName)
  expect(name).toBe('schatten-progress-slide')
})

test('Progress / forced colors keeps the track border and a visible bar', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto(storyUrl('values', 'light'))
  const root = await ready(page)
  const track = root.locator('progress[value="50"]')
  const border = await track.evaluate((el) => getComputedStyle(el).borderTopColor)
  expect(border).not.toBe('rgba(0, 0, 0, 0)')
  // The bar is a pseudo-element, so check it by pixels: with a background-colour-only
  // bar the half that should be filled would match the empty half.
  const box = await track.boundingBox()
  if (!box) throw new Error('no box')
  const shot = await page.screenshot({
    clip: { x: box.x, y: box.y, width: box.width, height: box.height },
  })
  const [filled, empty] = await page.evaluate(
    async ({ b64, w, h }) => {
      const img = new Image()
      img.src = `data:image/png;base64,${b64}`
      await img.decode()
      const c = document.createElement('canvas')
      c.width = img.width
      c.height = img.height
      const ctx = c.getContext('2d') as CanvasRenderingContext2D
      ctx.drawImage(img, 0, 0)
      const scale = img.width / w
      const y = Math.floor((h / 2) * scale)
      const px = (fx: number) =>
        Array.from(ctx.getImageData(Math.floor(fx * img.width), y, 1, 1).data).join(',')
      return [px(0.25), px(0.75)]
    },
    { b64: shot.toString('base64'), w: box.width, h: box.height },
  )
  expect(filled).not.toBe(empty)
})
