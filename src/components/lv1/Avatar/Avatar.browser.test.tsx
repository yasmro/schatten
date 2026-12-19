import { render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Avatar, type AvatarStatus } from './Avatar'

// The status dot's colour and the root's clipping are CSS facts jsdom cannot
// see (it loads no stylesheet), so they are pinned in a real browser (#650).

function tokenColor(token: string): string {
  const probe = document.createElement('span')
  probe.style.color = `var(${token})`
  document.body.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

/** Resolve any CSS colour to [r, g, b] through a canvas. */
function rgb(color: string): [number, number, number] {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('no 2d context')
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r, g, b]
}

function luminance(color: string): number {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  const [r, g, b] = rgb(color)
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function dotOf(status: AvatarStatus) {
  const { container } = render(<Avatar fallback="JD" status={status} statusLabel={status} />)
  const root = container.firstChild as HTMLElement
  return { root, dot: root.querySelector('.st-avatar__status') as HTMLElement }
}

// Token each status takes its colour from (as the dot's own colour or ring).
const EXPECTED: Record<AvatarStatus, string> = {
  online: '--color-success',
  away: '--color-warning',
  busy: '--color-error',
  offline: '--color-foreground-muted',
}

function checkColour(status: AvatarStatus) {
  const { dot } = dotOf(status)
  const style = getComputedStyle(dot)
  const painted = status === 'offline' ? style.borderTopColor : style.backgroundColor
  expect(painted).toBe(tokenColor(EXPECTED[status]))
}

function checkContrast(status: AvatarStatus) {
  const { dot } = dotOf(status)
  const style = getComputedStyle(dot)
  const painted = status === 'offline' ? style.borderTopColor : style.backgroundColor
  // WCAG 1.4.11: a non-text mark against what surrounds it (the ring).
  const ring = tokenColor('--color-background')
  expect(contrast(painted, ring)).toBeGreaterThanOrEqual(3)
}

afterEach(() => {
  document.documentElement.classList.remove('dark')
})

// Colour is not the only signal (css-api.md "Color alone is not enough"): each
// status has its own shape. The dot is 8-12px, so a screenshot cannot pin it
// (vrt-spec-guideline, #524), and this reads the computed style instead.
function shapeOf(status: AvatarStatus) {
  const { dot } = dotOf(status)
  const style = getComputedStyle(dot)
  return {
    backgroundImage: style.backgroundImage,
    borderWidth: style.borderTopWidth,
    backgroundSize: style.backgroundSize,
  }
}

describe('Avatar status dot shape', () => {
  it('online is a plain filled dot with no image and no border', () => {
    expect(shapeOf('online')).toMatchObject({ backgroundImage: 'none', borderWidth: '0px' })
  })

  it('away has a notch cut out with a conic gradient', () => {
    expect(shapeOf('away').backgroundImage).toContain('conic-gradient')
  })

  it('busy has a bar across it drawn with a linear gradient', () => {
    const { backgroundImage, backgroundSize } = shapeOf('busy')
    expect(backgroundImage).toContain('linear-gradient')
    expect(backgroundSize).not.toBe('auto')
  })

  it('offline is a hollow ring with a 2px border and no image', () => {
    expect(shapeOf('offline')).toMatchObject({ backgroundImage: 'none', borderWidth: '2px' })
  })

  it('gives every status a different shape', () => {
    const shapes = (['online', 'away', 'busy', 'offline'] as const).map((status) =>
      JSON.stringify(shapeOf(status)),
    )
    expect(new Set(shapes).size).toBe(4)
  })
})

describe('Avatar status dot', () => {
  describe('light', () => {
    it('online takes --color-success', () => checkColour('online'))
    it('away takes --color-warning', () => checkColour('away'))
    it('busy takes --color-error', () => checkColour('busy'))
    it('offline takes --color-foreground-muted', () => checkColour('offline'))
    it('online has at least 3:1 against the ring', () => checkContrast('online'))
    it('away has at least 3:1 against the ring', () => checkContrast('away'))
    it('busy has at least 3:1 against the ring', () => checkContrast('busy'))
    it('offline has at least 3:1 against the ring', () => checkContrast('offline'))
  })

  describe('dark', () => {
    it('online takes --color-success', () => {
      document.documentElement.classList.add('dark')
      checkColour('online')
    })
    it('away takes --color-warning', () => {
      document.documentElement.classList.add('dark')
      checkColour('away')
    })
    it('busy takes --color-error', () => {
      document.documentElement.classList.add('dark')
      checkColour('busy')
    })
    it('offline takes --color-foreground-muted', () => {
      document.documentElement.classList.add('dark')
      checkColour('offline')
    })
    it('online has at least 3:1 against the ring', () => {
      document.documentElement.classList.add('dark')
      checkContrast('online')
    })
    it('away has at least 3:1 against the ring', () => {
      document.documentElement.classList.add('dark')
      checkContrast('away')
    })
    it('busy has at least 3:1 against the ring', () => {
      document.documentElement.classList.add('dark')
      checkContrast('busy')
    })
    it('offline has at least 3:1 against the ring', () => {
      document.documentElement.classList.add('dark')
      checkContrast('offline')
    })
  })

  describe('clipping', () => {
    it('does not clip the dot that overhangs the root', () => {
      const { root } = dotOf('online')
      expect(getComputedStyle(root).overflow).toBe('visible')
    })

    it('keeps clipping the root when there is no dot', () => {
      const { container } = render(<Avatar fallback="JD" />)
      expect(getComputedStyle(container.firstChild as HTMLElement).overflow).toBe('hidden')
    })

    it('puts the dot on the inline-end, block-end corner of the root', () => {
      const { root, dot } = dotOf('online')
      const r = root.getBoundingClientRect()
      const d = dot.getBoundingClientRect()
      expect(Math.round(d.right)).toBe(Math.round(r.right))
      expect(Math.round(d.bottom)).toBe(Math.round(r.bottom))
    })
  })
})
