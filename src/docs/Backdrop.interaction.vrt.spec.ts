import { expect, type Page, test } from '@playwright/test'

// The behaviour of `<Backdrop>` a screenshot cannot show (#878). Also run in
// WebKit (`pnpm test:webkit`).

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=tokens-backdrop--${storyId}&globals=theme:${theme}&viewMode=story`
}

/** A WebGL canvas is created only once its region is on screen. */
async function waitForFrames(page: Page) {
  await page.waitForFunction(() => {
    const canvases = [...document.querySelectorAll('canvas[data-state]')]
    return canvases.length > 0 && canvases.every((c) => c.getAttribute('data-state') !== 'pending')
  })
}

test('Backdrop / pause button stops and starts the motion on real click and keyboard', async ({
  browserName,
  page,
}) => {
  await page.goto(storyUrl('motion-playing', 'light'))
  await waitForFrames(page)
  const soft = page.locator('.st-backdrop--soft').first()
  const frame = () => soft.locator('canvas').screenshot()

  const moving = await frame()
  await page.waitForTimeout(700)
  expect(await frame()).not.toEqual(moving)

  await soft.getByRole('button', { name: 'Pause background animation' }).click()
  const play = soft.getByRole('button', { name: 'Play background animation' })
  // Safari does not focus a button on click, so the keyboard half starts there.
  if (browserName === 'webkit') await play.focus()
  await expect(play).toBeFocused()
  await page.mouse.move(0, 0)
  await page.waitForTimeout(100)
  const stopped = await frame()
  await page.waitForTimeout(700)
  expect((await frame()).equals(stopped)).toBe(true)

  await page.keyboard.press('Enter')
  await expect(soft.getByRole('button', { name: 'Pause background animation' })).toBeVisible()
  await page.waitForTimeout(700)
  expect((await frame()).equals(stopped)).toBe(false)
})

test('Backdrop / reduced motion draws a still frame with no button', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(storyUrl('motion-playing', 'light'))
  await waitForFrames(page)
  const canvas = page.locator('canvas[data-state]').first()
  await expect(canvas).toHaveAttribute('data-state', 'still')
  await expect(page.getByRole('button')).toHaveCount(0)
  // WebKit's first capture can differ by a few levels from the settled one.
  await page.waitForTimeout(500)
  const first = await canvas.screenshot()
  await page.waitForTimeout(700)
  // `toEqual` on two screenshots takes minutes to print a difference.
  expect((await canvas.screenshot()).equals(first)).toBe(true)
})

test('Backdrop / forced colors hides the canvas and the button, and they come back', async ({
  page,
}) => {
  await page.goto(storyUrl('motion-playing', 'light'))
  await waitForFrames(page)
  const canvas = page.locator('canvas[data-state]').first()
  await expect(page.getByRole('button').first()).toBeVisible()

  await page.emulateMedia({ forcedColors: 'active' })
  await expect(canvas).toBeHidden()
  await expect(page.getByRole('button')).toHaveCount(0)

  await page.emulateMedia({ forcedColors: 'none' })
  await expect(canvas).toBeVisible()
  await expect(page.getByRole('button').first()).toBeVisible()
})

// Every story that shows the button, so that none ships one that does nothing
// (a fixed `paused` without `onPausedChange` did).
const PAUSED_AT_FIRST = ['motion-soft', 'motion-vivid']

for (const story of PAUSED_AT_FIRST) {
  test(`Backdrop / every button of ${story} starts and stops its motion`, async ({ page }) => {
    test.slow()
    await page.goto(storyUrl(story, 'light'))
    await waitForFrames(page)
    const roots = page.locator('.st-backdrop:has(> canvas)')
    await expect(roots).toHaveCount(9)

    const frames = async () => {
      const shots: Buffer[] = []
      for (let i = 0; i < 9; i++) shots.push(await roots.nth(i).locator('canvas').screenshot())
      return shots
    }
    /** How many canvases changed over a short wait. */
    const moving = async () => {
      const first = await frames()
      await page.waitForTimeout(700)
      const second = await frames()
      return second.filter((shot, i) => !shot.equals(first[i])).length
    }
    const press = async (name: 'Play' | 'Pause', i: number) => {
      await roots
        .nth(i)
        .getByRole('button', { name: `${name} background animation` })
        .click()
    }

    // One at a time.
    for (let i = 0; i < 9; i++) {
      const canvas = roots.nth(i).locator('canvas')
      await press('Play', i)
      const first = await canvas.screenshot()
      await page.waitForTimeout(700)
      expect((await canvas.screenshot()).equals(first)).toBe(false)
      await press('Pause', i)
      await page.waitForTimeout(300)
      const stopped = await canvas.screenshot()
      await page.waitForTimeout(700)
      expect((await canvas.screenshot()).equals(stopped)).toBe(true)
    }

    // All nine at once.
    for (let i = 0; i < 9; i++) await press('Play', i)
    expect(await moving()).toBe(9)
    for (let i = 0; i < 9; i++) await press('Pause', i)
    await page.mouse.move(0, 0)
    await page.waitForTimeout(300)
    expect(await moving()).toBe(0)
  })
}
