import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-multiselect'

// Closed stories (no portal).
// 'playground' — Playground / interactive only
// 'searchable' — the closed field is covered by 'states'; typing is in the interaction spec
// 'in-form' — a page for the interaction spec; no distinct visual state
// 'in-dialog' — closed until opened; the behaviour is in the interaction spec
const triggerStories = ['sizes', 'states', 'wrapping'] as const

// Portal stories — `defaultOpen` mounts the panel into `document.body`.
const portalStories = ['open-content'] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

/**
 * The field and its open panel, with a small margin. A full-page shot would
 * hide a change to the panel under the 1% threshold (vrt-spec-guideline).
 */
async function panelClip(page: Page) {
  const field = await page.locator('.st-multi-select__trigger').boundingBox()
  const panel = await page.getByRole('dialog').boundingBox()
  if (!field || !panel) throw new Error('The field or its panel is not on screen.')
  const margin = 8
  const x = Math.max(0, Math.min(field.x, panel.x) - margin)
  const y = Math.max(0, Math.min(field.y, panel.y) - margin)
  const right = Math.max(field.x + field.width, panel.x + panel.width) + margin
  const bottom = Math.max(field.y + field.height, panel.y + panel.height) + margin
  return { x, y, width: right - x, height: bottom - y }
}

for (const story of triggerStories) {
  for (const theme of themes) {
    test(`MultiSelect / ${story} / ${theme}`, async ({ page }) => {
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

    test(`MultiSelect / ${story} / ${theme} / a11y`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      await page.waitForLoadState('networkidle')
      await page.locator('#storybook-root').waitFor({ state: 'visible', timeout: 10_000 })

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
    test(`MultiSelect / ${story} / ${theme}`, async ({ page }) => {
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
        clip: await panelClip(page),
      })
    })

    test(`MultiSelect / ${story} / ${theme} / a11y`, async ({ page }) => {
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

test('MultiSelect / reduced motion turns off the open animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(storyUrl('sizes', 'light'))
  await page.waitForLoadState('networkidle')

  await page.getByRole('combobox', { name: 'md multi select' }).click()
  await expect(page.locator('.st-multi-select__content')).toHaveCSS('animation-name', 'none')
})
