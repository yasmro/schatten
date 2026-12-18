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

/** `--color-solid*` declarations of the first block whose selector is exactly `selector`. */
function solidOf(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`)
  if (start === -1) throw new Error(`block not found: ${selector}`)
  const body = css.slice(css.indexOf('{', start), css.indexOf('}', start))
  return Object.fromEntries(
    [...body.matchAll(/(--color-solid[\w-]*):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
  )
}

const FAMILY = [
  '--color-solid',
  '--color-solid-hover',
  '--color-solid-foreground',
  '--color-solid-foreground-hover',
]

describe('themes.css scoped solid family', () => {
  const light = solidOf(semanticCss, ':root')
  const dark = solidOf(semanticCss, '.dark')

  it('declares the full solid family in every scoped block', () => {
    for (const selector of [
      '[data-theme]',
      '.dark[data-theme],\n.dark [data-theme]',
      ':root:not(.light)[data-theme],\n  :root:not(.light) [data-theme]',
    ]) {
      expect(Object.keys(solidOf(seasonalCss, selector)).sort()).toEqual([...FAMILY].sort())
    }
  })

  it('picks the same light rungs as semantic.css :root', () => {
    expect(solidOf(seasonalCss, '[data-theme]')).toEqual(light)
  })

  it('picks the same dark rungs as semantic.css .dark, for the class and the system block', () => {
    expect(solidOf(seasonalCss, '.dark[data-theme],\n.dark [data-theme]')).toEqual(dark)
    expect(
      solidOf(seasonalCss, ':root:not(.light)[data-theme],\n  :root:not(.light) [data-theme]'),
    ).toEqual(dark)
  })

  it('writes no other Mode-owned token', () => {
    const forbidden = seasonalCss.match(/--color-(?!theme-|solid)[\w-]+:/g)
    expect(forbidden).toBeNull()
  })
})
