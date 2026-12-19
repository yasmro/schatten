import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-field'

const stories = [
  'with-input',
  'with-select',
  'with-tooltip',
  'required',
  'required-badge',
  'required-and-optional-badges',
  'optional-convention',
  'error-state',
  'disabled',
  'label-usage-patterns',
  // 'with-checkbox' — visual covered by 'label-usage-patterns'
  // 'with-switch' — visual covered by 'label-usage-patterns'
  // 'with-radio-group' — visual covered by 'label-usage-patterns'
  // 'with-textarea' — Field layout covered by 'with-input'; Textarea itself by Textarea.vrt.spec.ts
] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Field / ${story} / ${theme}`, async ({ page }) => {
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

    test(`Field / ${story} / ${theme} / a11y`, async ({ page }) => {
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

// jsdom can dispatch the click, but only a real pointer proves nothing sits on
// top of the label. A bare control is named by this label, so it must also
// toggle. Its description must not: that text is there to be read.
const namedControls = [
  ['with-switch', 'switch', 'Notifications', 'Enable push notifications.'],
  ['label-usage-patterns', 'checkbox', 'Accept the terms', 'Required to continue.'],
] as const

for (const [story, role, name, description] of namedControls) {
  test(`Field / the label toggles a bare ${role}, the description does not`, async ({ page }) => {
    await page.goto(storyUrl(story, 'light'))
    await page.waitForLoadState('networkidle')

    const control = page.getByRole(role, { name })
    await expect(control).toHaveAttribute('data-state', 'unchecked')

    await page.getByText(description, { exact: true }).click()
    await expect(control).toHaveAttribute('data-state', 'unchecked')

    await page.getByText(name, { exact: true }).click()
    await expect(control).toHaveAttribute('data-state', 'checked')
  })
}
