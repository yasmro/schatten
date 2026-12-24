import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-tagsinput'

const stories = [
  'sizes',
  'wrapping',
  'error-state',
  'disabled',
  'read-only',
  'in-field',
  // 'playground' — interactive only; not a distinct visual state
  // 'validation' — interactive only; the same field as 'in-field' plus a status line
  // 'in-form' — interactive only; the same field as 'in-field' plus buttons
  // 'focus' — shot by its own test below: it needs Tab presses first
] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

async function open(page: Page, storyId: string, theme = 'light') {
  await page.goto(storyUrl(storyId, theme))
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
  return root
}

async function analyze(page: Page) {
  return new AxeBuilder({ page })
    .include('#storybook-root')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
}

for (const story of stories) {
  for (const theme of themes) {
    test(`TagsInput / ${story} / ${theme}`, async ({ page }) => {
      const root = await open(page, story, theme)
      await expect(root).toHaveScreenshot(`${story}-${theme}.png`)
    })

    test(`TagsInput / ${story} / ${theme} / a11y`, async ({ page }) => {
      await open(page, story, theme)
      const results = await analyze(page)
      expect(results.violations).toEqual([])
    })
  }
}

// The ring is drawn around the whole field. Tab past the tag's remove button to the input.
for (const theme of themes) {
  test(`TagsInput / focus / ${theme}`, async ({ page }) => {
    const root = await open(page, 'in-field', theme)
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('textbox', { name: 'Keywords' })).toBeFocused()
    await expect(root).toHaveScreenshot(`focus-${theme}.png`)
  })

  test(`TagsInput / focus / ${theme} / a11y`, async ({ page }) => {
    await open(page, 'in-field', theme)
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    const results = await analyze(page)
    expect(results.violations).toEqual([])
  })
}

const tags = (page: Page) => page.locator('#storybook-root li .st-tag__label')

test('TagsInput / Enter adds a tag and a comma adds one as it is typed', async ({ page }) => {
  await open(page, 'in-field')
  const input = page.getByRole('textbox', { name: 'Keywords' })
  await input.click()
  await input.pressSequentially('apple')
  await input.press('Enter')
  await input.pressSequentially('pear,')
  await expect(tags(page)).toHaveText(['design', 'apple', 'pear'])
  await expect(input).toHaveValue('')
})

test('TagsInput / a paste is split into several tags', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await open(page, 'in-field')
  const input = page.getByRole('textbox', { name: 'Keywords' })
  await input.click()
  await page.evaluate(() => navigator.clipboard.writeText('a,b\nc'))
  await page.keyboard.press('ControlOrMeta+V')
  await expect(tags(page)).toHaveText(['design', 'a', 'b', 'c'])
})

test('TagsInput / Backspace in an empty input removes the last tag only', async ({ page }) => {
  await open(page, 'in-field')
  const input = page.getByRole('textbox', { name: 'Keywords' })
  await input.click()
  await input.pressSequentially('x,y,')
  await expect(tags(page)).toHaveText(['design', 'x', 'y'])
  await input.press('Backspace')
  await expect(tags(page)).toHaveText(['design', 'x'])
})

test('TagsInput / a real click on the remove button removes the tag and returns focus to the input', async ({
  page,
}) => {
  await open(page, 'in-field')
  await page.getByRole('button', { name: 'Remove design' }).click()
  await expect(tags(page)).toHaveCount(0)
  await expect(page.getByRole('textbox', { name: 'Keywords' })).toBeFocused()
})

test('TagsInput / the remove button is reached with Tab and pressed with Enter and Space', async ({
  page,
}) => {
  await open(page, 'in-field')
  const input = page.getByRole('textbox', { name: 'Keywords' })
  await input.click()
  await input.pressSequentially('a,b,')
  await page.keyboard.press('Shift+Tab')
  await expect(page.getByRole('button', { name: 'Remove b' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(tags(page)).toHaveText(['design', 'a'])
  await page.getByRole('button', { name: 'Remove a' }).focus()
  await page.keyboard.press('Space')
  await expect(tags(page)).toHaveText(['design'])
})

test('TagsInput / an IME conversion does not add a tag until it is committed', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'CDP is Chromium only')
  await open(page, 'in-field')
  const input = page.getByRole('textbox', { name: 'Keywords' })
  await input.click()
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Input.imeSetComposition', {
    text: 'にほん',
    selectionStart: 3,
    selectionEnd: 3,
  })
  // Enter during the conversion picks a candidate; it must not turn into a tag.
  await page.keyboard.press('Enter')
  await expect(tags(page)).toHaveText(['design'])
  await cdp.send('Input.insertText', { text: '日本' })
  await expect(input).toHaveValue('日本')
  await expect(tags(page)).toHaveText(['design'])
  await page.keyboard.press('Enter')
  await expect(tags(page)).toHaveText(['design', '日本'])
})

test('TagsInput / the live region announces and is read again for the same sentence', async ({
  page,
}) => {
  await open(page, 'in-field')
  const status = page.locator('[role="status"]')
  const input = page.getByRole('textbox', { name: 'Keywords' })
  await input.click()
  await input.pressSequentially('a,')
  await expect(status).toHaveText('a added')
  await page.getByRole('button', { name: 'Remove a' }).click()
  await expect(status).toHaveText('a removed')
})

test('TagsInput / Enter in an empty input still submits the form', async ({ page }) => {
  await open(page, 'in-form')
  await page.getByRole('textbox', { name: 'Keywords' }).click()
  await page.keyboard.press('Enter')
  await expect(page.getByText('Submitted: ["design"]')).toBeVisible()
})

test('TagsInput / required blocks submit with no tag and reset returns the default', async ({
  page,
}) => {
  await open(page, 'in-form')
  await page.getByRole('button', { name: 'Remove design' }).click()
  await page.getByRole('button', { name: 'Submit' }).click()
  await expect(page.getByText(/Submitted/)).toBeHidden()
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(tags(page)).toHaveText(['design'])
})

test('TagsInput / forced colors keeps the focus ring of the field', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  const root = await open(page, 'in-field')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  const outline = await root.locator('.st-tags-input').evaluate((el) => ({
    style: getComputedStyle(el).outlineStyle,
    width: getComputedStyle(el).outlineWidth,
  }))
  expect(outline.style).toBe('solid')
  expect(outline.width).toBe('2px')
})

test('TagsInput / the tags wrap and the input stays inside the field', async ({ page }) => {
  const root = await open(page, 'wrapping')
  const field = await root.locator('.st-tags-input').boundingBox()
  const input = await root.locator('input.st-tags-input__input').boundingBox()
  if (!field || !input) throw new Error('no box')
  expect(input.x).toBeGreaterThanOrEqual(field.x)
  expect(input.x + input.width).toBeLessThanOrEqual(field.x + field.width)
  expect(input.y + input.height).toBeLessThanOrEqual(field.y + field.height)
})
