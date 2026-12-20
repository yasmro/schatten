import { render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Progress } from './Progress'

// jsdom loads no stylesheet, so the colours of the track and of the bar (a
// `::-webkit-progress-value` pseudo-element) are read in a real browser (#650).
// WCAG 1.4.11: the bar must stand out from the track by 3:1 or more.

/** WCAG relative luminance of a computed colour. */
function luminance(color: string): number {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('no 2d context')
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const SEASONS = [
  'season--spring-early',
  'season--spring-late',
  'season--summer-early',
  'season--summer-peak',
  'season--autumn-early',
  'season--autumn-late',
  'season--winter-early',
  'season--winter-deep',
] as const

afterEach(() => {
  document.documentElement.classList.remove('dark')
  document.documentElement.removeAttribute('data-theme')
})

/** What a token resolves to under the current theme, as the browser computes it. */
function token(name: string): string {
  const span = document.createElement('span')
  span.style.color = `var(${name})`
  document.body.append(span)
  const value = getComputedStyle(span).color
  span.remove()
  return value
}

/**
 * The declared `background-color` of a rule, read from the loaded stylesheet.
 * `getComputedStyle(el, '::-webkit-progress-value')` returns the element's own
 * style in Chromium, so the pseudo-element cannot be read that way.
 */
function declared(selector: string): string | undefined {
  const walk = (rules: CSSRuleList): string | undefined => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule && rule.selectorText === selector) {
        const v = rule.style.getPropertyValue('background-color')
        if (v) return v
      } else if ('cssRules' in rule) {
        const found = walk((rule as CSSGroupingRule).cssRules)
        if (found) return found
      }
    }
    return undefined
  }
  for (const sheet of Array.from(document.styleSheets)) {
    const found = walk(sheet.cssRules)
    if (found) return found
  }
  return undefined
}

function colors() {
  return { track: token('--color-surface-hover'), bar: token('--color-solid') }
}

function setup(mode: 'light' | 'dark', special?: string) {
  if (mode === 'dark') document.documentElement.classList.add('dark')
  if (special) document.documentElement.setAttribute('data-theme', special)
}

function expectBarStandsOut(mode: 'light' | 'dark', special?: string) {
  setup(mode, special)
  const { track, bar } = colors()
  expect(bar).not.toBe(track)
  expect(contrast(bar, track), `${mode} ${special ?? 'default'}`).toBeGreaterThanOrEqual(3)
}

describe('Progress (computed colour)', () => {
  it('paints the bar with --color-solid and the track with --color-surface-hover', () => {
    render(<Progress aria-label="Upload" value={50} />)
    const el = document.querySelector('progress') as HTMLProgressElement
    expect(getComputedStyle(el).backgroundColor).toBe(token('--color-surface-hover'))
    expect(declared('.st-progress::-webkit-progress-value')).toBe('var(--color-solid)')
    // `::-moz-progress-bar` is unknown to Chromium, which drops the rule: Firefox is not covered here.
    expect(declared('.st-progress::-webkit-progress-bar')).toBe('var(--color-surface-hover)')
  })

  it('keeps the bar 3:1 against the track in light mode', () => {
    expectBarStandsOut('light')
  })

  it('keeps the bar 3:1 against the track in dark mode', () => {
    expectBarStandsOut('dark')
  })

  it('changes the bar colour with a seasonal theme', () => {
    const base = colors().bar
    document.documentElement.setAttribute('data-theme', 'season--spring-early')
    expect(colors().bar).not.toBe(base)
  })

  it('keeps the bar 3:1 against the track in every seasonal theme, light and dark', () => {
    for (const season of SEASONS) {
      for (const mode of ['light', 'dark'] as const) {
        document.documentElement.classList.remove('dark')
        expectBarStandsOut(mode, season)
        document.body.innerHTML = ''
      }
    }
  })

  it('gives the three sizes 4, 8 and 12px of thickness', () => {
    const { container } = render(
      <>
        <Progress aria-label="s" size="sm" value={1} />
        <Progress aria-label="m" size="md" value={1} />
        <Progress aria-label="l" size="lg" value={1} />
      </>,
    )
    const heights = [...container.querySelectorAll('progress')].map(
      (el) => getComputedStyle(el).height,
    )
    expect(heights).toEqual(['4px', '8px', '12px'])
  })
})
