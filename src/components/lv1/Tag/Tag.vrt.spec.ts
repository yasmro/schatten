import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-tag'

const stories = [
  'sizes',
  'removable',
  'disabled',
  'in-list',
  'versus-badge',
  'on-surfaces',
  // 'playground' — interactive only; not a distinct visual state
  // 'focus-ring' — shot by its own test below: each size needs Tab presses first
] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

async function open(page: Page, storyId: string, theme: string) {
  await page.goto(storyUrl(storyId, theme))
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

async function analyze(page: Page) {
  return new AxeBuilder({ page })
    .include('#storybook-root')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Tag / ${story} / ${theme}`, async ({ page }) => {
      const root = await open(page, story, theme)
      await expect(root).toHaveScreenshot(`${story}-${theme}.png`)
    })

    test(`Tag / ${story} / ${theme} / a11y`, async ({ page }) => {
      await open(page, story, theme)
      const results = await analyze(page)
      expect(results.violations).toEqual([])
    })
  }
}

// The ring on a 12px button is far under the 1% threshold of a large frame, so
// it has its own small frame: Tab to each remove button in turn and shoot.
for (const theme of themes) {
  test(`Tag / focus-ring / ${theme}`, async ({ page }) => {
    const root = await open(page, 'focus-ring', theme)
    for (const size of ['sm', 'md', 'lg']) {
      await page.keyboard.press('Tab')
      await expect(root).toHaveScreenshot(`focus-ring-${size}-${theme}.png`)
    }
  })

  test(`Tag / focus-ring / ${theme} / a11y`, async ({ page }) => {
    await open(page, 'focus-ring', theme)
    await page.keyboard.press('Tab')
    const results = await analyze(page)
    expect(results.violations).toEqual([])
  })
}

// The hit area is wider than the drawn button, and the ring is not clipped.
test('Tag / remove button hit area is at least 24 x 24px on sm', async ({ page }) => {
  const root = await open(page, 'sizes', 'light')
  const smRemove = root.locator('.st-tag--sm .st-tag__remove')
  const box = await smRemove.boundingBox()
  expect(box?.width).toBeLessThan(24)
  const hit = await smRemove.evaluate((el) => {
    const s = getComputedStyle(el, '::before')
    return { width: Number.parseFloat(s.width), height: Number.parseFloat(s.height) }
  })
  expect(hit.width).toBeGreaterThanOrEqual(24)
  expect(hit.height).toBeGreaterThanOrEqual(24)
})

test('Tag / a click inside the widened hit area removes the tag', async ({ page }) => {
  const root = await open(page, 'in-list', 'light')
  const items = root.locator('li')
  const before = await items.count()
  const button = items.first().locator('.st-tag__remove')
  const box = await button.boundingBox()
  if (!box) throw new Error('no remove button box')
  // 10px left of the centre: outside the drawn 12px button, inside the 24px hit area.
  await page.mouse.click(box.x + box.width / 2 - 10, box.y + box.height / 2)
  await expect(items).toHaveCount(before - 1)
})

test('Tag / forced colors keeps the focus ring of the remove button', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await open(page, 'focus-ring', 'light')
  await page.keyboard.press('Tab')
  const outline = await page.locator('.st-tag__remove:focus-visible').evaluate((el) => ({
    style: getComputedStyle(el).outlineStyle,
    width: getComputedStyle(el).outlineWidth,
  }))
  expect(outline.style).toBe('solid')
  expect(outline.width).toBe('2px')
})
