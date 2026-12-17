import AxeBuilder from '@axe-core/playwright'
import { expect, type Locator, type Page, test } from '@playwright/test'

const STORY_ID_PREFIX = 'components-lv1-toast'

const stories = [
  'subtle-treatments',
  'solid-treatments',
  'with-action',
  'title-only',
  'long-content',
  'loading',
  'long-action-label',
  // 'promise-demo' — interactive (button-triggered, async timing); not a deterministic visual state
  // 'remaining-time' — interactive (button-triggered, bar moves with time); the full bar is in the other stories' frames, the movement is asserted by the interaction tests below
] as const

const themes = ['light', 'dark'] as const

// Stories whose only remaining axe `color-contrast` findings are the
// intentional solid-treatment exception: a solid Toast is light foreground
// (`--color-{state}-foreground`) on a saturated state fill, which cannot reach
// 4.5:1 (the white-on-vivid trilemma — state-token-guideline.md §Phase B). The
// meaning is carried by the variant icon + visible title (WCAG 1.4.1), not by
// colour alone, so this is an intentional AA exception. The subtle treatments
// use the AA `emphasis` rung and pass. Disable just this rule, just here;
// mirrored in the story's `parameters.a11y`. #344 (Phase B) / #346.
const COLOR_CONTRAST_EXCEPTION_STORIES = new Set<(typeof stories)[number]>([
  'solid-treatments',
  // its second toast is solid; the subtle one passes on its own
  'long-action-label',
])

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Toast / ${story} / ${theme}`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      await page.waitForLoadState('networkidle')

      const root = page.locator('#storybook-root')
      await root.waitFor({ state: 'visible', timeout: 10_000 })

      // Wait for the toast viewport to populate (toasts are fired in useEffect)
      await page.waitForFunction(
        () => document.querySelectorAll('[data-sonner-toast]').length > 0,
        {
          timeout: 10_000,
        },
      )

      // Pause animations for stable snapshots — Toasts have slide/fade in/out
      await page.addStyleTag({
        content: `
          *, *::before, *::after {
            animation-play-state: paused !important;
            animation-delay: -0.0001s !important;
            transition: none !important;
          }
        `,
      })

      // Toasts render in a fixed-positioned viewport, so capture the full page.
      await expect(page).toHaveScreenshot(`${story}-${theme}.png`, { fullPage: true })
    })

    test(`Toast / ${story} / ${theme} / a11y`, async ({ page }) => {
      await page.goto(storyUrl(story, theme))
      await page.waitForLoadState('networkidle')

      // Toasts fire in useEffect and render into a fixed viewport on body, so
      // wait for them to mount, then analyze the whole page.
      await page.waitForFunction(
        () => document.querySelectorAll('[data-sonner-toast]').length > 0,
        {
          timeout: 10_000,
        },
      )

      const builder = new AxeBuilder({ page }).withTags([
        'wcag2a',
        'wcag2aa',
        'wcag21a',
        'wcag21aa',
      ])

      if (COLOR_CONTRAST_EXCEPTION_STORIES.has(story)) {
        builder.disableRules(['color-contrast'])
      }

      const results = await builder.analyze()

      expect(results.violations).toEqual([])
    })
  }
}

// Interaction: a real pointer click must dismiss. jsdom can't reproduce this —
// the dedicated close button is icon-only, so the click target is the inner
// <svg>, and Sonner's swipe handler captures the pointer unless the icon is
// pointer-events:none (#318). Pairs with the id-clobber regression covered in
// the unit test.
test('Toast / close button dismisses on real click', async ({ page }) => {
  await page.goto(storyUrl('subtle-treatments', 'light'))
  await page.waitForLoadState('networkidle')
  await page.waitForFunction(() => document.querySelectorAll('[data-sonner-toast]').length > 0, {
    timeout: 10_000,
  })
  const toasts = page.locator('li[data-sonner-toast]')
  const before = await toasts.count()
  await page.locator('button.st-toast__close').first().click()
  await expect(toasts).toHaveCount(before - 1)
})

test('Toast / action button dismisses on real click', async ({ page }) => {
  await page.goto(storyUrl('with-action', 'light'))
  await page.waitForLoadState('networkidle')
  await page.waitForFunction(() => document.querySelectorAll('[data-sonner-toast]').length > 0, {
    timeout: 10_000,
  })
  const toasts = page.locator('li[data-sonner-toast]')
  const before = await toasts.count()
  await page.getByRole('button', { name: 'Undo' }).click()
  await expect(toasts).toHaveCount(before - 1)
})

// Interaction: the auto-dismiss timer pauses while focus is inside the toast
// viewport (#719). Time is driven by Playwright's clock, so the 5s default
// duration costs no real time.
async function fireToastWithFakeClock(page: Page, buttonName: string) {
  await page.clock.install()
  await page.goto(storyUrl('playground-story', 'light'))
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: buttonName }).focus()
  await page.keyboard.press('Enter')
  const toastItem = page.locator('li[data-sonner-toast]')
  // Sonner mounts the toast through setTimeout, which the fake clock owns.
  await expect
    .poll(async () => {
      await page.clock.runFor(100)
      return toastItem.count()
    })
    .toBe(1)
  return toastItem
}

// Plain Tab, deliberately not Sonner's Alt+T hotkey: the hotkey also sets
// Sonner's own `expanded` state, so it would pass without our pause.
async function tabToCloseButton(page: Page, toastItem: Locator) {
  await page.keyboard.press('Tab') // → 'Long content', the last demo button
  await page.keyboard.press('Tab')
  await expect(toastItem).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Close' })).toBeFocused()
}

test('Toast / does not auto-dismiss while the close button has keyboard focus', async ({
  page,
}) => {
  const toastItem = await fireToastWithFakeClock(page, 'Title only')
  await tabToCloseButton(page, toastItem)

  await page.clock.runFor(20_000)
  await expect(toastItem).toHaveCount(1)
})

test('Toast / auto-dismisses after keyboard focus leaves the toast', async ({ page }) => {
  const toastItem = await fireToastWithFakeClock(page, 'Title only')
  await tabToCloseButton(page, toastItem)
  await page.clock.runFor(20_000)
  await expect(toastItem).toHaveCount(1)

  await page.keyboard.press('Shift+Tab')
  await expect(toastItem).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(page.getByRole('button', { name: 'Long content' })).toBeFocused()

  await page.clock.runFor(8_000)
  await expect(toastItem).toHaveCount(0)
})

test('Toast / does not auto-dismiss while hovered', async ({ page }) => {
  const toastItem = await fireToastWithFakeClock(page, 'Title only')
  await page.clock.runFor(1_000)
  await toastItem.hover()
  await page.clock.runFor(20_000)
  await expect(toastItem).toHaveCount(1)

  await page.mouse.move(5, 5, { steps: 5 })
  await page.clock.runFor(8_000)
  await expect(toastItem).toHaveCount(0)
})

// Interaction: the remaining-time bar is drawn from the auto-dismiss timer, so it
// stops under every condition that pauses the timer (#765). The bar is measured
// as rendered width; transitions are turned off so a measurement right after the
// fake clock moves is the final value.
async function fireToastWithTimerBar(page: Page) {
  const toastItem = await fireToastWithFakeClock(page, 'Title only')
  await page.addStyleTag({ content: '.st-toast__timer { transition: none !important; }' })
  const bar = page.locator('.st-toast__timer')
  const width = async () => (await bar.boundingBox())?.width ?? 0
  return { toastItem, bar, width }
}

async function expectBarToRun(page: Page, width: () => Promise<number>) {
  const before = await width()
  await page.clock.runFor(1_000)
  expect(await width()).toBeLessThan(before * 0.95)
}

async function expectBarToStop(page: Page, width: () => Promise<number>) {
  // One tick for the pause condition to be sampled.
  await page.clock.runFor(200)
  const before = await width()
  expect(before).toBeGreaterThan(0)
  // Longer than the 5s duration: a running bar would be empty by now.
  await page.clock.runFor(20_000)
  expect(await width()).toBe(before)
}

test('Toast / remaining-time bar shrinks as time passes', async ({ page }) => {
  const { width } = await fireToastWithTimerBar(page)
  await expectBarToRun(page, width)
  await expectBarToRun(page, width)
})

test('Toast / remaining-time bar stops while hovered and resumes after', async ({ page }) => {
  const { toastItem, width } = await fireToastWithTimerBar(page)
  await page.clock.runFor(1_000)
  await toastItem.hover()
  await expectBarToStop(page, width)

  await page.mouse.move(5, 5, { steps: 5 })
  await expectBarToRun(page, width)
})

test('Toast / remaining-time bar stops while focused and resumes after', async ({ page }) => {
  const { toastItem, width } = await fireToastWithTimerBar(page)
  await page.clock.runFor(1_000)
  await tabToCloseButton(page, toastItem)
  await expectBarToStop(page, width)

  await page.getByRole('button', { name: 'Close' }).blur()
  await expectBarToRun(page, width)
})

test('Toast / remaining-time bar stops while the document is hidden and resumes after', async ({
  page,
}) => {
  const { width } = await fireToastWithTimerBar(page)
  const setHidden = (hidden: boolean) =>
    page.evaluate((value) => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => value })
    }, hidden)
  await page.clock.runFor(1_000)
  await setHidden(true)
  await expectBarToStop(page, width)

  await setHidden(false)
  await expectBarToRun(page, width)
})

test('Toast / remaining-time bar stops while being swiped and resumes after', async ({ page }) => {
  const { toastItem, width } = await fireToastWithTimerBar(page)
  await page.clock.runFor(1_000)
  // A mouse drag also hovers and focuses the toast, and both pause the timer on
  // their own. Take both out, so only the swipe can stop the bar.
  await page.evaluate(() => {
    const original = Element.prototype.matches
    Element.prototype.matches = function (selector: string) {
      return selector === ':hover' ? false : original.call(this, selector)
    }
    document.addEventListener('mousedown', (event) => event.preventDefault(), true)
    ;(document.activeElement as HTMLElement | null)?.blur()
  })
  // hover() waits for Sonner's enter transition to finish, so the box is final.
  await toastItem.hover({ position: { x: 8, y: 8 } })
  const box = await toastItem.boundingBox()
  if (!box) throw new Error('toast has no box')
  const x = box.x + 8
  const y = box.y + 8
  await page.mouse.down()
  await page.mouse.move(x + 12, y, { steps: 3 })
  await expect(toastItem).toHaveAttribute('data-swiping', 'true')
  expect(
    await toastItem.evaluate((el) =>
      el.closest('[data-sonner-toaster]')?.contains(document.activeElement),
    ),
  ).toBe(false)
  await expectBarToStop(page, width)

  // Back to the start before releasing, so the swipe is cancelled, not a dismiss.
  await page.mouse.move(x, y, { steps: 3 })
  await page.clock.runFor(1_000)
  await page.mouse.up()
  await expect(toastItem).not.toHaveAttribute('data-swiping', 'true')
  await expectBarToRun(page, width)
})

test('Toast / remaining-time bar returns to full when update() restarts the timer', async ({
  page,
}) => {
  await page.clock.install()
  await page.goto(storyUrl('remaining-time', 'light'))
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: 'neutral' }).first().click()
  const toastItem = page.locator('li[data-sonner-toast]')
  await expect
    .poll(async () => {
      await page.clock.runFor(100)
      return toastItem.count()
    })
    .toBe(1)
  await page.addStyleTag({ content: '.st-toast__timer { transition: none !important; }' })
  const bar = page.locator('.st-toast__timer')
  const ratio = () =>
    bar.evaluate((el: HTMLElement) =>
      Number(el.style.getPropertyValue('--schatten-toast-timer-remaining')),
    )
  await page.clock.runFor(4_000)
  expect(await ratio()).toBeLessThan(0.7)

  await page.getByRole('button', { name: 'update() the last toast' }).click()
  await expect
    .poll(async () => {
      await page.clock.runFor(100)
      return ratio()
    })
    .toBeGreaterThan(0.9)
})

test('Toast / reduced motion shrinks the remaining-time bar in quarter steps', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const toastItem = await fireToastWithFakeClock(page, 'Title only')
  const bar = toastItem.locator('.st-toast__timer')
  const scaleAt = (remaining: string) =>
    bar.evaluate((el: HTMLElement, value) => {
      el.style.setProperty('--schatten-toast-timer-remaining', value)
      // The bar is absolutely positioned, so its 100% is the parent's padding box.
      const ratio = el.getBoundingClientRect().width / (el.parentElement?.clientWidth ?? 0)
      return Math.round(ratio * 100) / 100
    }, remaining)
  expect(await scaleAt('0.9')).toBe(1)
  expect(await scaleAt('0.6')).toBe(0.75)
  expect(await scaleAt('0.3')).toBe(0.5)
  expect(await scaleAt('0.1')).toBe(0.25)
  expect(await bar.evaluate((el) => getComputedStyle(el).transitionDuration)).toBe('0s')
})
