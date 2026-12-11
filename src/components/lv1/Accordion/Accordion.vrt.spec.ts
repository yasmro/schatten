import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-accordion'

// Accordion renders inline (no portal), so a standard #storybook-root
// screenshot captures the whole component. The open items mount with their
// Enter animation, so animations are paused before the screenshot.
//
// Skipped from the roster:
//   - 'playground' — interactive only; visual covered by 'default'
const stories = ['default', 'multiple', 'disabled'] as const

const themes = ['light', 'dark'] as const

const PAUSE_ANIMATIONS = `
  *, *::before, *::after {
    animation-play-state: paused !important;
    animation-delay: -0.0001s !important;
    transition: none !important;
  }
`

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Accordion / ${story} / ${theme}`, async ({ page }) => {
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

      await page.addStyleTag({ content: PAUSE_ANIMATIONS })

      await expect(root).toHaveScreenshot(`${story}-${theme}.png`)
    })

    test(`Accordion / ${story} / ${theme} / a11y`, async ({ page }) => {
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

/* ===== interaction tests (区分 D — JS 必須) =====
 *
 * Opening and closing runs through Radix, and the panel's height comes from a
 * CSS animation on `--radix-accordion-content-height`, which Radix measures in
 * a real layout. jsdom has neither, so per vrt-spec-guideline §"区分 C/D —
 * interaction test REQUIRED" the operations are driven with a real pointer
 * and keyboard here. No 'a11y' in the names → these run under `pnpm test:vrt`. */

test('Accordion / clicking a trigger opens and closes its item', async ({ page }) => {
  await page.goto(storyUrl('default', 'light'))
  await page.waitForSelector('.st-accordion')

  const returns = page.getByRole('button', { name: 'Can I return an item?' })
  await returns.click()
  await expect(returns).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('region', { name: 'Can I return an item?' })).toBeVisible()

  // `collapsible` lets the open item close on a second press.
  await returns.click()
  await expect(returns).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByRole('region', { name: 'Can I return an item?' })).toHaveCount(0)
})

test('Accordion / opening an item closes the open one (single)', async ({ page }) => {
  await page.goto(storyUrl('default', 'light'))
  await page.waitForSelector('.st-accordion')

  const shipping = page.getByRole('button', { name: 'How long does shipping take?' })
  await expect(shipping).toHaveAttribute('aria-expanded', 'true')

  await page.getByRole('button', { name: 'How do I contact support?' }).click()
  await expect(shipping).toHaveAttribute('aria-expanded', 'false')
})

test('Accordion / arrow keys move focus between triggers', async ({ page }) => {
  await page.goto(storyUrl('default', 'light'))
  await page.waitForSelector('.st-accordion')

  await page.getByRole('button', { name: 'How long does shipping take?' }).focus()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('button', { name: 'Can I return an item?' })).toBeFocused()
  await page.keyboard.press('End')
  await expect(page.getByRole('button', { name: 'How do I contact support?' })).toBeFocused()
})

// Guards the keyframes ↔ `--radix-accordion-content-height` wiring: if the
// variable stopped resolving, the panel would end its Enter animation at the
// wrong height and clip its content.
test('Accordion / an opened panel ends at the height of its content', async ({ page }) => {
  await page.goto(storyUrl('default', 'light'))
  await page.waitForSelector('.st-accordion')

  await page.getByRole('button', { name: 'Can I return an item?' }).click()
  const panel = page.getByRole('region', { name: 'Can I return an item?' })
  await expect(panel).toBeVisible()

  const heights = () =>
    panel.evaluate((el) => {
      const inner = el.firstElementChild as HTMLElement
      return { panel: Math.round(el.getBoundingClientRect().height), inner: inner.offsetHeight }
    })
  await expect
    .poll(async () => {
      const h = await heights()
      return h.inner > 0 && h.panel === h.inner
    })
    .toBe(true)
})

test('Accordion / reduced motion turns off the open animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(storyUrl('default', 'light'))
  await page.waitForSelector('.st-accordion')

  await page.getByRole('button', { name: 'Can I return an item?' }).click()
  await expect(page.getByRole('region', { name: 'Can I return an item?' })).toHaveCSS(
    'animation-name',
    'none',
  )
})
