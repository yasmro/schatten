import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/*
 * `.st-backdrop--*` vivid palettes.
 *
 * A vivid region is four fixed colors, dark to light. No text contrast is
 * guaranteed on it, so what this test pins is the shape: every palette is
 * four OKLCH stops on one shared lightness ladder (so a palette can be swapped
 * without the region getting lighter or darker), and every palette is wired
 * to the same four stop variables.
 */

const CSS = readFileSync(resolve(__dirname, 'backdrop.css'), 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
)

const PALETTES = ['indigo-dusk', 'ember', 'jade', 'wisteria', 'mist'] as const
const LADDER = [0.17, 0.42, 0.68, 0.85]

function stops(name: string): { l: number; c: number; h: number }[] {
  // The last member of a grouped selector list also ends in `.st-backdrop--<name> {`,
  // so take the rule whose body declares the stops.
  const rules = [...CSS.matchAll(new RegExp(`\\.st-backdrop--${name} \\{([^}]*)\\}`, 'g'))]
  const own = rules.filter((m) => m[1].includes('--schatten-backdrop-p1:')).pop()
  expect(own, `.st-backdrop--${name} rule with stops`).toBeDefined()
  const found = [
    ...(own?.[1] ?? '').matchAll(
      /--schatten-backdrop-p([1-4]):\s*oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)/g,
    ),
  ]
  return found
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .map((m) => ({ l: Number(m[2]), c: Number(m[3]), h: Number(m[4]) }))
}

describe('vivid backdrop palettes', () => {
  for (const name of PALETTES) {
    it(`${name} has four stops on the shared lightness ladder`, () => {
      expect(stops(name).map((s) => s.l)).toEqual(LADDER)
    })

    it(`${name} keeps chroma inside a range the sRGB gamut can show`, () => {
      for (const s of stops(name)) expect(s.c).toBeLessThanOrEqual(0.2)
    })
  }

  it('the palettes are distinct from one another', () => {
    const keys = PALETTES.map((n) => JSON.stringify(stops(n)))
    expect(new Set(keys).size).toBe(PALETTES.length)
  })

  it('every palette modifier reads the four public stop variables', () => {
    for (const n of [1, 2, 3, 4]) {
      expect(CSS).toContain(`--st-backdrop-stop-${n}, var(--schatten-backdrop-p${n})`)
    }
    for (const name of ['vivid', ...PALETTES]) {
      expect(CSS).toContain(`.st-backdrop--${name}::before`)
    }
  })

  it('drops the gradient under the reduced-fidelity queries for vivid too', () => {
    const flat = CSS.match(/\.st-backdrop--vivid,[^{]*\{[^}]*background-image: none/g)
    expect(flat?.length).toBe(2)
  })

  it('stays within the five-layer cap of the ADR (decision 12)', () => {
    const image = /background-image:\s*(\n\s*radial-gradient\([^;]*linear-gradient\([^;]*);/.exec(
      CSS,
    )
    expect(image).not.toBeNull()
    expect(image?.[1].match(/(?:radial|linear)-gradient\(/g)).toHaveLength(5)
  })
})
