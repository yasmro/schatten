import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv2-confirmdialog'

// The dialog is portal content, so each story is opened with a click and the
// dialog's box is shot.
const stories = [
  'primary',
  'destructive',
  // Opened, then confirmed: the failed state with `errorMessage` showing (see openDialog).
  'async-error',
  // 'playground' — interactive only; not a distinct visual state (covered by 'destructive')
  // 'async' — button-triggered, async timing; behaviour is covered by ConfirmDialog.interaction.vrt.spec.ts
] as const

const themes = ['light', 'dark'] as const

// The confirm button is a neutral *solid* fill with light foreground — the same
// white-on-solid AA exception as Dialog (#344 / #346) — and axe composites the
// trigger behind the overlay into a non-readable pair. Both are Dialog's
// documented `color-contrast` exceptions, scoped to this spec.
function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

// A full-page shot measures the dialog against 1280×720 of mostly empty page, so
// the colour of the confirm button (the only difference between the stories) falls
// under `maxDiffPixelRatio` (vrt-spec-guideline, #624). Clip to the dialog.
async function dialogClip(page: import('@playwright/test').Page) {
  const box = await page.getByRole('dialog').boundingBox()
  if (!box) throw new Error('The dialog is not on screen.')
  const margin = 24
  const x = Math.max(0, box.x - margin)
  const y = Math.max(0, box.y - margin)
  return {
    x,
    y,
    width: box.width + (box.x - x) + margin,
    height: box.height + (box.y - y) + margin,
  }
}

async function openDialog(page: import('@playwright/test').Page, story: string, theme: string) {
  await page.goto(storyUrl(story, theme))
  await page.waitForLoadState('networkidle')
  const root = page.locator('#storybook-root')
  await root.waitFor({ state: 'visible', timeout: 10_000 })
  await root.locator('button').first().click()
  await page.waitForSelector('[role="dialog"]', { timeout: 10_000 })
  if (story === 'async-error') {
    // The story's onConfirm rejects after a short wait: wait for the alert it raises.
    await page.getByRole('button', { name: 'Delete project' }).click()
    await page.getByRole('alert').waitFor({ state: 'visible', timeout: 10_000 })
  }
}

for (const story of stories) {
  for (const theme of themes) {
    test(`ConfirmDialog / ${story} / ${theme}`, async ({ page }) => {
      await openDialog(page, story, theme)
      await page.addStyleTag({
        content: `
          *, *::before, *::after {
            animation-play-state: paused !important;
            animation-delay: -0.0001s !important;
            transition: none !important;
          }
        `,
      })
      await expect(page).toHaveScreenshot(`${story}-${theme}.png`, { clip: await dialogClip(page) })
    })

    test(`ConfirmDialog / ${story} / ${theme} / a11y`, async ({ page }) => {
      await openDialog(page, story, theme)
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .disableRules(['color-contrast'])
        .analyze()
      expect(results.violations).toEqual([])
    })
  }
}
