import { expect, type Page, test } from '@playwright/test'

// 区分 D: focus, portal hit-testing and keyboard handling need a real browser.
// No screenshots, so no baseline. Also runs on WebKit with `pnpm test:webkit`:
// Safari does not focus a button on click, so where focus returns after the
// panel closes can differ from Chromium.

const STORY_ID_PREFIX = 'components-lv1-combobox'

async function open(page: Page, story: string) {
  await page.goto(`/iframe.html?id=${STORY_ID_PREFIX}--${story}&viewMode=story`)
  await page.waitForLoadState('networkidle')
  await page.locator('#storybook-root').waitFor({ state: 'visible', timeout: 10_000 })
}

test('Combobox / typing narrows the options and a click selects one', async ({ page }) => {
  await open(page, 'sizes')

  const trigger = page.getByRole('combobox', { name: 'md combobox' })
  await trigger.click()

  const search = page.getByRole('searchbox', { name: 'Search fruit' })
  await expect(search).toBeFocused()

  await search.fill('ban')
  await expect(page.getByRole('option')).toHaveCount(1)

  await page.getByRole('option', { name: 'Banana' }).click()
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await expect(trigger).toContainText('Banana')
  await expect(trigger).toBeFocused()
})

test('Combobox / keyboard opens, moves the highlight and selects', async ({ page }) => {
  await open(page, 'sizes')

  const trigger = page.getByRole('combobox', { name: 'md combobox' })
  await trigger.focus()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('searchbox', { name: 'Search fruit' })).toBeFocused()

  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await expect(trigger).toContainText('Banana')
})

test('Combobox / the search text is cleared when the panel reopens', async ({ page }) => {
  await open(page, 'sizes')

  const trigger = page.getByRole('combobox', { name: 'md combobox' })
  await trigger.click()
  await page.getByRole('searchbox', { name: 'Search fruit' }).fill('zzz')
  await expect(page.getByRole('status')).toHaveText('No results')

  await page.keyboard.press('Escape')
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await trigger.click()
  await expect(page.getByRole('searchbox', { name: 'Search fruit' })).toHaveValue('')
  await expect(page.getByRole('option')).toHaveCount(8)
})

test('Combobox / Tab and Esc close the panel and return focus to the trigger', async ({ page }) => {
  await open(page, 'sizes')
  const trigger = page.getByRole('combobox', { name: 'md combobox' })

  await trigger.focus()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await expect(trigger).toBeFocused()

  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('listbox')).toHaveCount(0)
  await expect(trigger).toBeFocused()
})

// accname 1.2: a `combobox` referenced by aria-labelledby lends its value, not
// its name, so pointing the panel at the trigger would name it "Apple". jsdom
// does not settle this; Chromium does.
test('Combobox / the panel and the listbox take the Field label as their name', async ({
  page,
}) => {
  await open(page, 'states')
  await page.getByRole('combobox', { name: 'Error' }).click()
  await expect(page.getByRole('dialog', { name: 'Error' })).toBeVisible()
  await expect(page.getByRole('listbox', { name: 'Error' })).toBeVisible()
})

// Like Select, a click on the Field label opens the panel: the label forwards
// the click to the trigger button.
test('Combobox / a click on the Field label opens the panel', async ({ page }) => {
  await open(page, 'states')
  await page.getByText('Error', { exact: true }).click()
  await expect(page.getByRole('listbox', { name: 'Error' })).toBeVisible()
  await expect(page.getByRole('searchbox')).toBeFocused()
})

test.describe('Combobox / inside a Dialog', () => {
  async function openInDialog(page: Page) {
    await open(page, 'in-dialog')
    await page.getByRole('button', { name: 'Edit address' }).click()
    const trigger = page.getByRole('combobox', { name: 'Country' })
    await trigger.click()
    await expect(page.getByRole('listbox', { name: 'Country' })).toBeVisible()
    return trigger
  }

  test('Esc closes the panel only, and focus returns to the trigger', async ({ page }) => {
    const trigger = await openInDialog(page)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('listbox')).toHaveCount(0)
    await expect(page.getByRole('dialog', { name: 'Edit address' })).toBeVisible()
    await expect(trigger).toBeFocused()
  })

  test('the list scrolls with the wheel', async ({ page }) => {
    await openInDialog(page)
    const list = page.getByRole('listbox', { name: 'Country' })
    const box = await list.boundingBox()
    if (!box) throw new Error('The listbox is not on screen.')
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.wheel(0, 300)
    await expect.poll(() => list.evaluate((element) => element.scrollTop)).toBeGreaterThan(0)
  })

  test('focus stays in the search field, not pulled back by the focus trap', async ({ page }) => {
    await openInDialog(page)
    const search = page.getByRole('searchbox', { name: 'Search country' })
    await expect(search).toBeFocused()
    await search.pressSequentially('ja')
    await expect(search).toBeFocused()
    await expect(page.getByRole('option')).toHaveCount(1)
  })
})

test('Combobox / a required combobox left empty stops the submit and focuses the trigger', async ({
  page,
}) => {
  await open(page, 'required-in-form')

  await page.getByRole('button', { name: 'Submit' }).click()

  // The hidden input fails validation, so the form does not submit.
  await expect(page.getByRole('status', { name: 'Submit count' })).toHaveText('submitted: 0')
  // That input is aria-hidden and out of the tab order. The user has to be
  // sent to the trigger, the control they can see and operate.
  await expect(page.getByRole('combobox', { name: 'Fruit' })).toBeFocused()
})

test('Combobox / the form submits once a required combobox has a value', async ({ page }) => {
  await open(page, 'required-in-form')

  await page.getByRole('combobox', { name: 'Fruit' }).click()
  await page.getByRole('option', { name: 'Apple' }).click()
  await page.getByRole('button', { name: 'Submit' }).click()

  await expect(page.getByRole('status', { name: 'Submit count' })).toHaveText('submitted: 1')
})
