import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/*
 * `.st-backdrop--vivid` — four color stops, dark to light, that follow the
 * seasonal Special. No text contrast is guaranteed on it, so what this test
 * pins is the shape: every season declares four stops, the stops get lighter
 * in order, and the season list matches the Specials the theme ships. The soft
 * variant (#878) reads the same four stops.
 * Whether the colors reach the element is checked in a real browser
 * (`Backdrop.vrt.spec.ts`).
 */

const read = (path: string) =>
  readFileSync(resolve(__dirname, path), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

const CSS = read('backdrop.css')
const THEMES = read('../themes/seasonal/themes.css')

const seasonsIn = (css: string) =>
  [...new Set([...css.matchAll(/data-theme=["'](season--[a-z-]+)["']/g)].map((m) => m[1]))].sort()

function lightness(season: string): number[] {
  const body = CSS.match(new RegExp(`\\[data-theme="${season}"\\] \\{([^}]*)\\}`))?.[1] ?? ''
  return [...body.matchAll(/--schatten-backdrop-season-[1-4]:\s*oklch\(([\d.]+)/g)].map((m) =>
    Number(m[1]),
  )
}

describe('vivid backdrop', () => {
  it('has a palette for every seasonal Special, and for nothing else', () => {
    expect(seasonsIn(THEMES)).toHaveLength(8)
    expect(seasonsIn(CSS)).toEqual(seasonsIn(THEMES))
  })

  it('gives every season four stops, dark to light', () => {
    for (const season of seasonsIn(THEMES)) {
      const l = lightness(season)
      expect(l, season).toHaveLength(4)
      expect(l, season).toEqual([...l].sort((a, b) => a - b))
    }
  })

  it('reads each stop as public override, then season, then the ash default', () => {
    const flat = CSS.replace(/\s+/g, '')
    for (const n of [1, 2, 3, 4]) {
      expect(flat).toMatch(
        new RegExp(`var\\(--st-backdrop-stop-${n},var\\(--schatten-backdrop-season-${n},oklch\\(`),
      )
    }
  })

  // Other modifiers may exist; what must not come back is a class per palette (ADR decision 19).
  it('selects its colors by season, not by a modifier class per palette', () => {
    const palettes = CSS.match(
      /\.st-backdrop--[a-z-]+[^{}]*\{[^}]*--schatten-backdrop-season-[1-4]:/g,
    )
    expect(palettes).toBeNull()
    for (const name of ['indigo-dusk', 'ember', 'jade', 'wisteria', 'mist']) {
      expect(CSS).not.toContain(`.st-backdrop--${name}`)
    }
  })

  it('drops the gradient under both reduced-fidelity queries', () => {
    const flat = CSS.match(/\.st-backdrop,\s*\.st-backdrop--vivid \{[^}]*background-image: none/g)
    expect(flat).toHaveLength(2)
  })

  it('stays within the five-layer cap of the ADR (decision 12)', () => {
    const rule = CSS.match(/\n {2}\.st-backdrop--vivid \{([^}]*)\}/)?.[1] ?? ''
    const layers = rule.match(/(?:radial|linear)-gradient\(/g) ?? []
    expect(layers.length).toBeGreaterThan(0)
    expect(layers.length).toBeLessThanOrEqual(5)
  })
})
