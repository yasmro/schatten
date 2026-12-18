import { expect, type Page, test } from '@playwright/test'

// Computed styles under forced colors and the stacking of the focus ring and
// the hover surface. No screenshots, so no baseline. Also runs on WebKit with
// `pnpm test:webkit` (#796): the ring is a pseudo-element with an outline, and
// Safari paints and stacks those differently from Chromium.

const STORY_ID_PREFIX = 'components-lv1-tabs'

async function open(page: Page, story: string) {
  await page.goto(`/iframe.html?id=${STORY_ID_PREFIX}--${story}&viewMode=story`)
  await page.waitForLoadState('networkidle')
  await page.waitForSelector('[role="tablist"]')
}

function pseudoStyle(page: Page, name: string, pseudo: '::before' | '::after') {
  return page.getByRole('tab', { name }).evaluate((el, p) => {
    const s = getComputedStyle(el, p)
    return {
      outlineStyle: s.outlineStyle,
      outlineWidth: s.outlineWidth,
      outlineColor: s.outlineColor,
      zIndex: s.zIndex,
    }
  }, pseudo)
}

test('Tabs / forced colors paints the focus ring with a visible outline', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await open(page, 'default')

  await page.keyboard.press('Tab')
  await expect(page.getByRole('tab', { name: 'Account' })).toBeFocused()

  const ring = await pseudoStyle(page, 'Account', '::after')
  expect(ring.outlineStyle).toBe('solid')
  expect(ring.outlineWidth).toBe('2px')
  // Forced colors repaints the transparent outline in a system color. WebKit's
  // emulation matches the media query but does not recolour the computed
  // outline, so only Chromium can assert the colour.
  if (test.info().project.name !== 'webkit') {
    expect(ring.outlineColor).not.toBe('rgba(0, 0, 0, 0)')
  }
})

test('Tabs / outside forced colors the outline stays transparent', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'none' })
  await open(page, 'default')

  await page.keyboard.press('Tab')
  const ring = await pseudoStyle(page, 'Account', '::after')
  expect(ring.outlineColor).toBe('rgba(0, 0, 0, 0)')
})

test('Tabs / the focus ring stacks above the hover surface', async ({ page }) => {
  await open(page, 'default')

  const password = page.getByRole('tab', { name: 'Password' })
  await page.getByRole('tab', { name: 'Account' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(password).toBeFocused()
  await password.hover()

  const surface = await pseudoStyle(page, 'Password', '::before')
  const ring = await pseudoStyle(page, 'Password', '::after')
  // The surface sits behind the label inside the trigger's own stacking
  // context; the ring is a later sibling at auto, so it paints over it.
  expect(surface.zIndex).toBe('-1')
  expect(ring.zIndex).toBe('auto')
  expect(await password.evaluate((el) => getComputedStyle(el).isolation)).toBe('isolate')
})
