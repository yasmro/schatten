import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'
import { PNG } from 'pngjs'

const STORY_ID_PREFIX = 'components-lv1-sidebar'

// 'playground' — interactive only; visual covered by 'groups'.
const stories = [
  'links',
  'groups',
  'with-icons',
  'router-links',
  'counts',
  'count-formats',
  'dots',
  'long-labels',
  'current-with-trailing',
] as const

const themes = ['light', 'dark'] as const

function storyUrl(storyId: string, theme: string) {
  return `/iframe.html?id=${STORY_ID_PREFIX}--${storyId}&globals=theme:${theme}&viewMode=story`
}

for (const story of stories) {
  for (const theme of themes) {
    test(`Sidebar / ${story} / ${theme}`, async ({ page }) => {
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

    test(`Sidebar / ${story} / ${theme} / a11y`, async ({ page }) => {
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

// jsdom loads no stylesheet and computes names differently; the name a screen
// reader gets from a label plus a trailing count or dot is checked in Chromium.
test('Sidebar / a trailing count is part of the link name', async ({ page }) => {
  await page.goto(storyUrl('counts', 'light'))
  await expect(page.getByRole('link', { name: 'Inbox 12', exact: true })).toBeVisible()
})

test('Sidebar / a formatted count is the text of the link name', async ({ page }) => {
  await page.goto(storyUrl('count-formats', 'light'))
  await expect(
    page.getByRole('link', { name: 'Inbox 99+ unread, over 99', exact: true }),
  ).toBeVisible()
  await expect(page.getByRole('link', { name: 'Archive 1,024', exact: true })).toBeVisible()
})

test('Sidebar / a dot label is part of the link name', async ({ page }) => {
  await page.goto(storyUrl('dots', 'light'))
  await expect(
    page.getByRole('link', { name: 'Messages Unread messages', exact: true }),
  ).toBeVisible()
})

// #745: a scroll container clips whatever a link paints outside its own box,
// so the ring has to be drawn inside it. The stills above render no focus, and
// a computed style cannot tell whether the pixels survive the clip.
async function visibleRingSides(page: Page, index: number) {
  const link = page.locator('.st-sidebar__link').nth(index)
  await expect(link).toBeFocused()

  const ring = await link.evaluate((el) => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    if (!ctx) throw new Error('no 2d context')
    ctx.fillStyle = getComputedStyle(el).getPropertyValue('--color-ring')
    ctx.fillRect(0, 0, 1, 1)
    return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3))
  })

  const box = await link.boundingBox()
  if (!box) throw new Error('the link has no box')
  const margin = 6
  const png = PNG.sync.read(
    await page.screenshot({
      animations: 'disabled',
      scale: 'css',
      clip: {
        x: box.x - margin,
        y: box.y - margin,
        width: box.width + margin * 2,
        height: box.height + margin * 2,
      },
    }),
  )
  const isRing = (x: number, y: number) => {
    const i = (Math.round(y) * png.width + Math.round(x)) * 4
    return ring.every((channel, c) => Math.abs(png.data[i + c] - channel) <= 24)
  }
  // From `margin` outside an edge to 4px inside it: wide enough for a ring on
  // either side of the edge, short of the label (padding is 8px / 12px).
  const band = Array.from({ length: margin + 4 }, (_, i) => i)
  const midX = png.width / 2
  const midY = png.height / 2
  return {
    top: band.some((d) => isRing(midX, d)),
    bottom: band.some((d) => isRing(midX, png.height - 1 - d)),
    left: band.some((d) => isRing(d, midY)),
    right: band.some((d) => isRing(png.width - 1 - d, midY)),
  }
}

for (const theme of themes) {
  test(`Sidebar / the focus ring is not clipped by a scroll container (${theme})`, async ({
    page,
  }) => {
    await page.goto(storyUrl('links', theme))
    await page.waitForLoadState('networkidle')
    const links = page.locator('.st-sidebar__link')
    await links.first().waitFor()
    // No current page: its bar is drawn on the left edge in the text colour,
    // which would count as the left side of the ring.
    await links.evaluateAll((els) => {
      for (const el of els) el.removeAttribute('aria-current')
    })
    await page.addStyleTag({
      content: '.st-sidebar { overflow-y: auto; } .st-sidebar__link { transition: none; }',
    })
    await page.mouse.move(0, 0)

    const allSides = { top: true, bottom: true, left: true, right: true }
    // The first link touches the top of the frame, the last one the bottom.
    await page.keyboard.press('Tab')
    expect(await visibleRingSides(page, 0)).toEqual(allSides)

    const count = await links.count()
    for (let i = 1; i < count; i++) await page.keyboard.press('Tab')
    expect(await visibleRingSides(page, count - 1)).toEqual(allSides)
  })
}
