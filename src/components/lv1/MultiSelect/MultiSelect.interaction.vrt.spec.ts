import { expect, type Page, test } from '@playwright/test'

// 区分 D: focus, portal hit-testing and keyboard handling need a real browser.
// No screenshots, so no baseline. Also runs on WebKit with `pnpm test:webkit`:
// Safari does not focus a button on click.

const STORY_ID_PREFIX = 'components-lv1-multiselect'

async function open(page: Page, story: string) {
  await page.goto(`/iframe.html?id=${STORY_ID_PREFIX}--${story}&viewMode=story`)
  await page.waitForLoadState('networkidle')
  await page.locator('#storybook-root').waitFor({ state: 'visible', timeout: 10_000 })
}

const tags = (page: Page) => page.locator('#storybook-root .st-tag__label')
const fruits = (page: Page) => page.getByRole('combobox', { name: 'Fruits' })

test('MultiSelect / clicks pick several options and the panel stays open', async ({ page }) => {
  await open(page, 'searchable')
  await fruits(page).click()

  await page.getByRole('option', { name: 'Apple' }).click()
  await page.getByRole('option', { name: 'Cherry' }).click()

  await expect(tags(page)).toHaveText(['Apple', 'Cherry'])
  await expect(page.getByRole('listbox')).toBeVisible()
  await expect(fruits(page)).toBeFocused()
})

test('MultiSelect / the input, the panel and the listbox take the Field label as their name', async ({
  page,
}) => {
  await open(page, 'searchable')
  await fruits(page).click()
  await expect(page.getByRole('dialog', { name: 'Fruits' })).toBeVisible()
  await expect(page.getByRole('listbox', { name: 'Fruits' })).toBeVisible()
})

test('MultiSelect / typing narrows, Enter picks, Backspace removes and Esc closes', async ({
  page,
}) => {
  await open(page, 'searchable')
  await fruits(page).click()
  await fruits(page).pressSequentially('man')
  await expect(page.getByRole('option')).toHaveCount(1)
  await page.keyboard.press('Enter')
  await expect(tags(page)).toHaveText(['Mango'])
  await expect(fruits(page)).toHaveValue('')
  await expect(page.getByRole('option', { name: 'Apple' })).toBeVisible()

  await page.keyboard.press('Backspace')
  await expect(tags(page)).toHaveCount(0)

  await page.keyboard.press('Escape')
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await expect(fruits(page)).toBeFocused()
})

test('MultiSelect / a click on the Field label opens the panel', async ({ page }) => {
  await open(page, 'searchable')
  await page.getByText('Fruits', { exact: true }).click()
  await expect(page.getByRole('listbox', { name: 'Fruits' })).toBeVisible()
})

test('MultiSelect / a real click on a tag button removes the value without opening', async ({
  page,
}) => {
  await open(page, 'sizes')
  const field = page.locator('.st-multi-select__trigger').nth(1)
  await field.getByRole('button', { name: 'Remove Apple' }).click()
  await expect(field.locator('.st-tag__label')).toHaveText(['Cherry'])
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await expect(page.getByRole('combobox', { name: 'md multi select' })).toBeFocused()
})

test('MultiSelect / the clear button removes every value', async ({ page }) => {
  await open(page, 'sizes')
  const field = page.locator('.st-multi-select__trigger').nth(1)
  await field.getByRole('button', { name: 'Clear' }).click()
  await expect(field.locator('.st-tag__label')).toHaveCount(0)
  await expect(page.getByRole('combobox', { name: 'md multi select' })).toBeFocused()
})

test('MultiSelect / Tab skips the tag buttons, closes the panel and reaches Clear', async ({
  page,
}) => {
  await open(page, 'sizes')
  const input = page.getByRole('combobox', { name: 'md multi select' })
  await page.getByRole('combobox', { name: 'sm multi select' }).focus()
  // Safari skips buttons in the Tab order by default, so the number of presses
  // to reach the md input differs. No press may land on a tag's button.
  for (let press = 0; press < 3; press++) {
    await page.keyboard.press('Tab')
    await expect(page.locator('.st-tag__remove:focus')).toHaveCount(0)
    if (await input.evaluate((element) => element === document.activeElement)) break
  }
  await expect(input).toBeFocused()

  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('listbox')).toHaveCount(0)
})

test('MultiSelect / the chevron closes a searchable field and an outside click closes it', async ({
  page,
}) => {
  await open(page, 'searchable')
  await fruits(page).click()
  await page.locator('.st-multi-select__icon').click()
  await expect(page.getByRole('listbox')).toHaveCount(0)

  await page.locator('.st-multi-select__icon').click()
  await expect(page.getByRole('listbox')).toBeVisible()
  // Radix starts listening for outside presses one task after the panel mounts,
  // sooner than anyone can click but not sooner than Playwright.
  await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 100)))
  await page.mouse.click(5, 5)
  await expect(page.getByRole('listbox')).toHaveCount(0)
})

test('MultiSelect / a required field stops the submit, then sends and resets', async ({ page }) => {
  await open(page, 'in-form')
  const output = page.locator('output')

  await page.getByRole('button', { name: 'Submit' }).click()
  await expect(output).toHaveText('')
  await expect(fruits(page)).toBeFocused()

  await fruits(page).click()
  await page.getByRole('option', { name: 'Apple' }).click()
  await page.getByRole('option', { name: 'Banana' }).click()
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Submit' }).click()
  await expect(output).toHaveText('sent: apple,banana')

  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(tags(page)).toHaveCount(0)
})

test('MultiSelect / inside a Dialog the list scrolls and Esc closes the panel only', async ({
  page,
}) => {
  await open(page, 'in-dialog')
  await page.getByRole('button', { name: 'Edit basket' }).click()
  await fruits(page).click()

  const list = page.getByRole('listbox', { name: 'Fruits' })
  await page.getByRole('option', { name: 'Apple' }).click()
  await expect(fruits(page)).toBeFocused()

  const box = await list.boundingBox()
  if (!box) throw new Error('The listbox is not on screen.')
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.wheel(0, 300)
  await expect.poll(() => list.evaluate((element) => element.scrollTop)).toBeGreaterThan(0)

  await page.keyboard.press('Escape')
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await expect(page.getByRole('dialog', { name: 'Edit basket' })).toBeVisible()
})
