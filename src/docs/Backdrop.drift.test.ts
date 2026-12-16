import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { BACKDROP_TOKENS } from './Backdrop.tokens'

/*
 * Backdrop docs drift guard (#703).
 *
 * The `Tokens/Backdrop` page prints the default of each `--st-backdrop-*` token.
 * The defaults live in `src/styles/backdrop.css` as `var()` fallbacks, so the
 * printed value is a hand-copy of them. This test reads the CSS as text and
 * pins the table in `Backdrop.tokens.ts` to it, and pins the table's token
 * list to the registrar.
 */

// Comments out, then one line: the formatter wraps long `var()` chains.
const CSS = readFileSync(resolve(__dirname, '../styles/backdrop.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\( /g, '(')
  .replace(/ \)/g, ')')
const REGISTRAR = readFileSync(resolve(__dirname, '../styles/public-tokens.css'), 'utf8')

const storyDefaults = new Map<string, string>(BACKDROP_TOKENS.map((t) => [t.name, t.default]))

/** The fallback of `var(<name>, <fallback>)` in backdrop.css, balanced on parentheses. */
function cssFallback(name: string): string {
  const start = CSS.indexOf(`var(${name},`)
  if (start === -1) throw new Error(`${name} is not read with a fallback in backdrop.css`)
  let depth = 0
  for (let i = start + 3; i < CSS.length; i++) {
    if (CSS[i] === '(') depth++
    else if (CSS[i] === ')' && --depth === 0) {
      return CSS.slice(start + `var(${name},`.length, i).trim()
    }
  }
  throw new Error(`unbalanced var() for ${name}`)
}

describe('Backdrop story ↔ backdrop.css defaults', () => {
  it('lists the nine public tokens', () => {
    expect([...storyDefaults.keys()].sort()).toEqual([
      '--st-backdrop-accent',
      '--st-backdrop-accent-2',
      '--st-backdrop-base',
      '--st-backdrop-grain',
      '--st-backdrop-grain-size',
      '--st-backdrop-stop-1',
      '--st-backdrop-stop-2',
      '--st-backdrop-stop-3',
      '--st-backdrop-stop-4',
    ])
  })

  for (const name of [
    '--st-backdrop-base',
    '--st-backdrop-accent',
    '--st-backdrop-accent-2',
    '--st-backdrop-grain',
    '--st-backdrop-grain-size',
    '--st-backdrop-stop-1',
    '--st-backdrop-stop-2',
    '--st-backdrop-stop-3',
    '--st-backdrop-stop-4',
  ]) {
    it(`${name} default matches the fallback in backdrop.css`, () => {
      const stop = name.match(/^--st-backdrop-stop-([1-4])$/)?.[1]
      // A stop falls back to the season's color first; the table prints the last fallback.
      const fallback = stop ? cssFallback(`--schatten-backdrop-season-${stop}`) : cssFallback(name)
      expect(storyDefaults.get(name)).toBe(fallback)
    })

    it(`${name} is registered as public in public-tokens.css`, () => {
      expect(REGISTRAR).toContain(`${name}: var(${name});`)
    })
  }
})
