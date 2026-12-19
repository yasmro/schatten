import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/*
 * Scoped-solid drift guard (#689).
 *
 * themes.css re-declares the solid family on `[data-theme]` elements so that
 * a Special applied to a subtree re-tints solid surfaces. The rung picks are
 * decided in semantic.css (Mode owns them); the copy in themes.css must
 * never disagree with it.
 */

const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')
const read = (path: string) => strip(readFileSync(resolve(process.cwd(), path), 'utf8'))
const semanticCss = read('src/core/tokens/semantic.css')
const seasonalCss = read('src/themes/seasonal/themes.css')

const squash = (css: string) => css.replace(/\s+/g, ' ')

/** Split a stylesheet into `[selectorList, body]` blocks, whitespace-squashed (flat blocks only). */
function blocks(css: string): { selectors: string[]; body: string }[] {
  return [...squash(css).matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({
    selectors: m[1].split(',').map((x) => x.trim()),
    body: m[2],
  }))
}

const solidDecls = (body: string): Record<string, string> =>
  Object.fromEntries(
    [...body.matchAll(/(--color-solid[\w-]*):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
  )

/** The solid declarations of the block whose selector list contains `selector`. */
function solidOf(css: string, selector: string): Record<string, string> {
  const block = blocks(css).find((b) => b.selectors.includes(selector))
  if (!block) throw new Error(`block not found: ${selector}`)
  return solidDecls(block.body)
}

const FAMILY = [
  '--color-solid',
  '--color-solid-hover',
  '--color-solid-foreground',
  '--color-solid-foreground-hover',
]

const SYSTEM_DARK = ':root:not(.light)[data-theme]'
const SYSTEM_DARK_NESTED = ':root:not(.light) [data-theme]'

describe('themes.css scoped solid family', () => {
  const light = solidOf(semanticCss, ':root')
  const dark = solidOf(semanticCss, '.dark')

  it('copies one block per Mode that semantic.css declares solid in', () => {
    // :root, @media system dark, .dark. A new Mode that declares solid needs a
    // matching copy in themes.css; this count makes forgetting it fail here.
    const declaring = blocks(semanticCss).filter((b) => '--color-solid' in solidDecls(b.body))
    expect(declaring).toHaveLength(3)
  })

  it('declares solid in exactly as many blocks as semantic.css does (#803)', () => {
    // The copy is a second place to maintain. If one side gains a block (a new
    // Mode, a new selector form) and the other does not, the two drift without
    // any value differing, so pin both counts. Update both in the same commit.
    const count = (css: string) =>
      blocks(css).filter((b) => '--color-solid' in solidDecls(b.body)).length
    expect(count(seasonalCss)).toBe(3)
    expect(count(seasonalCss)).toBe(count(semanticCss))
  })

  it('declares the full solid family in every scoped block', () => {
    for (const selector of ['[data-theme]', '.dark[data-theme]', SYSTEM_DARK]) {
      expect(Object.keys(solidOf(seasonalCss, selector)).sort()).toEqual([...FAMILY].sort())
    }
  })

  it('picks the same light rungs as semantic.css :root', () => {
    expect(solidOf(seasonalCss, '[data-theme]')).toEqual(light)
  })

  it('picks the same dark rungs as semantic.css .dark, for the class and the system block', () => {
    expect(solidOf(seasonalCss, '.dark[data-theme]')).toEqual(dark)
    expect(solidOf(seasonalCss, '.dark [data-theme]')).toEqual(dark)
    expect(solidOf(seasonalCss, SYSTEM_DARK)).toEqual(dark)
    expect(solidOf(seasonalCss, SYSTEM_DARK_NESTED)).toEqual(dark)
  })

  it('writes no other Mode-owned token', () => {
    const forbidden = seasonalCss.match(/--color-(?!theme-|solid)[\w-]+:/g)
    expect(forbidden).toBeNull()
  })
})
