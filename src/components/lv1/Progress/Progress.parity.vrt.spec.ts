import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-progress'

const stories = ['parity'] as const

// Parity proves React markup ≡ the vanilla `.st-*` markup — both halves consume
// the *same* classes, so the equivalence is theme-invariant: a `.dark` token
// swap applies to both equally, so light parity already implies dark parity.
// Dark *rendering* is covered by Progress.vrt.spec.ts. Parity runs light-only.
const themes = ['light'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Progress parity / ${story} / ${theme}`, async ({ page }) => {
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

      // Pause the indeterminate slide for a stable still-frame comparison.
      await page.addStyleTag({
        content: `
          *, *::before, *::after {
            animation-play-state: paused !important;
            animation-delay: -0.0001s !important;
          }
        `,
      })

      await expect(root).toHaveScreenshot(`parity-${story}-${theme}.png`)
    })
  }
}
