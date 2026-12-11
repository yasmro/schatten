import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-combobox'

// Trigger-only stories (content is closed, so no portal).
// 'playground' — Playground / interactive only
// 'server-search' — visual covered by 'sizes' and 'open-content'; the fetching is behaviour
// 'in-dialog' — closed until opened; the behaviour inside a Dialog is asserted in Combobox.interaction.vrt.spec.ts
// 'required-in-form' — a page for the interaction spec; no distinct visual state
const triggerStories = ['sizes', 'states'] as const

// Portal stories — `defaultOpen` mounts the panel into `document.body`.
const portalStories = ['open-content'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

/**
 * The trigger and its open panel, with a small margin. A full-page shot would
 * measure the panel against 1280×720 of empty page, where a change to it falls
 * under the 1% threshold (vrt-spec-guideline §"A full-page shot dilutes a
 * portal the same way").
 */
async function comboboxClip(page: Page) {
  const trigger = await page.getByRole('combobox').first().boundingBox()
  const panel = await page.getByRole('dialog').boundingBox()
  if (!trigger || !panel) throw new Error('The trigger or its panel is not on screen.')
  const margin = 8
  const x = Math.max(0, Math.min(trigger.x, panel.x) - margin)
  const y = Math.max(0, Math.min(trigger.y, panel.y) - margin)
  const right = Math.max(trigger.x + trigger.width, panel.x + panel.width) + margin
  const bottom = Math.max(trigger.y + trigger.height, panel.y + panel.height) + margin
  return { x, y, width: right - x, height: bottom - y }
}

for (const story of triggerStories) {
  for (const theme of themes) {
    test(`Combobox / ${story} / ${theme}`, async ({ page }) => {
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

    test(`Combobox / ${story} / ${theme} / a11y`, async ({ page }) => {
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

for (const story of portalStories) {
  for (const theme of themes) {
    test(`Combobox / ${story} / ${theme}`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      await page.waitForLoadState('networkidle')

      await page.waitForSelector('[role="listbox"]', { timeout: 10_000 })

      await page.addStyleTag({
        content: `
          *, *::before, *::after {
            animation-play-state: paused !important;
            animation-delay: -0.0001s !important;
            transition: none !important;
          }
        `,
      })

      await expect(page).toHaveScreenshot(`${story}-${theme}.png`, {
        clip: await comboboxClip(page),
      })
    })

    // The panel is a non-modal Popover, so unlike Select (modal) it hides
    // nothing from assistive tech and needs no `aria-hidden-focus` exception.
    test(`Combobox / ${story} / ${theme} / a11y`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      await page.waitForLoadState('networkidle')

      await page.waitForSelector('[role="listbox"]', { timeout: 10_000 })

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

      expect(results.violations).toEqual([])
    })
  }
}

test('Combobox / reduced motion turns off the open animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(storyUrl('sizes', 'light'))
  await page.waitForLoadState('networkidle')

  await page.getByRole('combobox', { name: 'md combobox' }).click()
  await expect(page.locator('.st-combobox__content')).toHaveCSS('animation-name', 'none')
})
