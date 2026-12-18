import { expect, type Page, test } from '@playwright/test'

// Focus and a held-open request run through real pointer and focus behaviour
// jsdom does not reproduce. Also runs on WebKit with `pnpm test:webkit` — Safari
// does not focus a button on click, which is where the focus return could break.
// No screenshots here, and no `a11y` in a test name: `pnpm test:vrt` drops those.

const STORY_ID_PREFIX = 'components-lv2-confirmdialog'

async function open(page: Page, story: string) {
  await page.goto(`/iframe.html?id=${STORY_ID_PREFIX}--${story}&viewMode=story`)
  await page.waitForLoadState('networkidle')
  // Focus the opener first: Safari does not focus a button on click, so there would be
  // nothing for the dialog to return focus to. Enter then opens it as a keyboard user would.
  await page.getByRole('button', { name: 'Open dialog' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('dialog').waitFor({ state: 'visible', timeout: 10_000 })
}

test('ConfirmDialog / focus starts on Cancel and Enter does not confirm', async ({ page }) => {
  await open(page, 'destructive')
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('ConfirmDialog / Tab stays inside the dialog', async ({ page }) => {
  await open(page, 'primary')
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press('Tab')
    await expect(page.getByRole('dialog').locator(':focus')).toHaveCount(1)
  }
})

test('ConfirmDialog / confirm closes and returns focus to the opener', async ({ page }) => {
  await open(page, 'primary')
  await page.getByRole('button', { name: 'Publish' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Open dialog' })).toBeFocused()
})

test('ConfirmDialog / a pending confirm blocks Escape and closes when it resolves', async ({
  page,
}) => {
  await open(page, 'async')
  await page.getByRole('button', { name: 'Delete project' }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeDisabled()
  await expect(page.getByRole('dialog')).toHaveCount(0, { timeout: 10_000 })
  await expect(page.getByRole('button', { name: 'Open dialog' })).toBeFocused()
})

test('ConfirmDialog / a failed confirm keeps the dialog open and reports the error', async ({
  page,
}) => {
  await open(page, 'async-error')
  await page.getByRole('button', { name: 'Delete project' }).click()
  // The message sits behind the modal, so it is aria-hidden: find it by text.
  await expect(page.getByText('Last error: Network down')).toBeVisible()
  await expect(page.getByRole('alert')).toHaveText(/Could not delete the project/)
  await expect(page.getByRole('dialog').getByRole('alert')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Delete project' })).toBeEnabled()
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeEnabled()
})

// What is focused, described so a failure message says where focus really was.
const focusedIn = (page: Page) =>
  page.evaluate(() => {
    const el = document.activeElement
    if (!el || el === document.body) return 'body'
    return el.closest('[role="dialog"]') ? 'dialog' : 'outside'
  })

test('ConfirmDialog / Tab during a pending confirm does not leave the dialog', async ({ page }) => {
  await open(page, 'async')
  await page.getByRole('button', { name: 'Delete project' }).click()
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeDisabled()
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab')
    expect(await focusedIn(page)).not.toBe('outside')
  }
  await expect(page.getByRole('dialog')).toHaveCount(0, { timeout: 10_000 })
})

test('ConfirmDialog / focus is on Cancel after a failed confirm', async ({ page }) => {
  await open(page, 'async-error')
  // `focus()`, not Tab: Safari's Tab skips buttons by default.
  await page.getByRole('button', { name: 'Delete project' }).focus()
  await expect(page.getByRole('button', { name: 'Delete project' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused()
})
