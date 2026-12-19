import { render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { cdp } from 'vitest/browser'
import { Button } from '../../components/lv1/Button'

// #689: a Special on a subtree re-tints that subtree, including the solid
// family. jsdom loads no stylesheet, so this runs in a real browser (#650).

const root = document.documentElement

/** The colour `--token` resolves to on `el`, as the browser computes it. */
function resolved(el: Element, token: string): string {
  const probe = document.createElement('span')
  probe.style.color = `var(${token})`
  el.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

function scope(special: string, className = ''): HTMLElement {
  const el = document.createElement('div')
  el.setAttribute('data-theme', special)
  if (className) el.className = className
  document.body.append(el)
  return el
}

async function emulateScheme(value: 'dark' | 'light') {
  await cdp().send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-color-scheme', value }],
  })
}

afterEach(async () => {
  root.classList.remove('dark', 'light')
  root.removeAttribute('data-theme')
  for (const el of document.querySelectorAll('[data-theme]')) el.remove()
  await emulateScheme('light')
})

/** Solid must be the scoped ramp's rung, and differ from the outer (default) one. */
function expectScopedSolid(el: Element, rungs: Record<string, string>) {
  for (const [solid, rung] of Object.entries(rungs)) {
    expect(resolved(el, solid)).toBe(resolved(el, rung))
    expect(resolved(el, solid)).not.toBe(resolved(root, solid))
  }
}

const LIGHT = {
  '--color-solid': '--color-theme-700',
  '--color-solid-hover': '--color-theme-900',
  '--color-solid-foreground': '--color-theme-100',
  '--color-solid-foreground-hover': '--color-theme-300',
}
const DARK = {
  '--color-solid': '--color-theme-300',
  '--color-solid-hover': '--color-theme-100',
  '--color-solid-foreground': '--color-theme-800',
  '--color-solid-foreground-hover': '--color-theme-700',
}

describe('Special scoped to an element', () => {
  it('re-tints the ramp and solid in light mode', () => {
    const el = scope('season--autumn-early')
    expect(resolved(el, '--color-theme-500')).not.toBe(resolved(root, '--color-theme-500'))
    expectScopedSolid(el, LIGHT)
  })

  it('re-tints solid when the dark class is on an ancestor', () => {
    root.classList.add('dark')
    expectScopedSolid(scope('season--autumn-early'), DARK)
  })

  it('re-tints solid when the dark class is on the scoped element itself', () => {
    expectScopedSolid(scope('season--autumn-early', 'dark'), DARK)
  })

  it('re-tints solid under the system dark preference without a dark class', async () => {
    await emulateScheme('dark')
    expectScopedSolid(scope('season--autumn-early'), DARK)
  })

  it('keeps solid light under the system dark preference when the page is forced light', async () => {
    await emulateScheme('dark')
    root.classList.add('light')
    expectScopedSolid(scope('season--autumn-early'), LIGHT)
  })

  it('lets the nearest Special win when scopes nest', () => {
    const outer = scope('season--autumn-early')
    const inner = document.createElement('div')
    inner.setAttribute('data-theme', 'season--spring-early')
    outer.append(inner)
    expect(resolved(inner, '--color-solid')).toBe(resolved(inner, '--color-theme-700'))
    expect(resolved(inner, '--color-solid')).not.toBe(resolved(outer, '--color-solid'))
  })

  it('paints a primary Button with the scoped solid', () => {
    const el = scope('season--summer-peak')
    render(<Button>Save</Button>, { container: el })
    const button = el.querySelector('.st-btn--primary') as HTMLElement
    expect(getComputedStyle(button).backgroundColor).toBe(resolved(el, '--color-theme-700'))
  })
})

describe('Special on <html>', () => {
  it('resolves solid to the ramp rungs, light and dark', () => {
    root.setAttribute('data-theme', 'season--autumn-early')
    for (const [solid, rung] of Object.entries(LIGHT)) {
      expect(resolved(root, solid)).toBe(resolved(root, rung))
    }
    root.classList.add('dark')
    for (const [solid, rung] of Object.entries(DARK)) {
      expect(resolved(root, solid)).toBe(resolved(root, rung))
    }
  })

  it('resolves solid to the ramp rungs under the system dark preference', async () => {
    root.setAttribute('data-theme', 'season--autumn-early')
    await emulateScheme('dark')
    for (const [solid, rung] of Object.entries(DARK)) {
      expect(resolved(root, solid)).toBe(resolved(root, rung))
    }
  })
})
