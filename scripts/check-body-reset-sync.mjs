#!/usr/bin/env node
// Check that the JP/EN `font-size-adjust` compensation and the font smoothing
// on the `body` reset are declared identically in the dist reset (`src/styles/reset.css`,
// split out of entry.css by #317) and the Storybook entry
// (`src/styles/globals.css`).
//
// Why this exists: the JP/EN cap-height compensation (#184) lives on the
// `body` reset so it inherits to every component. It MUST be duplicated in
// both entries — `reset.css` ships in `dist/schatten.css` (what consumers
// get), and `globals.css` is what Storybook (and therefore every VRT
// screenshot) renders against. If the two drift, Storybook/VRT stays green
// while the shipped dist looks different — a regression that no other gate
// catches (the manifest doesn't track reset declarations, and VRT screenshots
// Storybook, not the dist). This script makes that drift fail at lint time.
//
// What it checks: both files declare the same `font-size-adjust: …;`,
// `-webkit-font-smoothing: …;` and `-moz-osx-font-smoothing: …;` values
// (normalized for whitespace), each inside a rule whose selector is exactly
// `body` and not inside a comment (#784) — Linux Chromium ignores
// font-smoothing, so VRT cannot catch a moved or commented-out declaration.
// Limits: the selector must be exactly `body`, so regrouping as `html, body`
// fails (safe direction, the message names the cause); a `body` inside
// `@media` / `@supports` counts as an unconditional declaration. Run as `pnpm check:body-reset`.
// Wired into CI's `lint` job alongside `check:layer-order`.

import { existsSync, readFileSync } from 'node:fs'
import { isCliEntry } from './is-cli-entry.mjs'

const ENTRY_CSS = 'src/styles/reset.css'
const GLOBALS_CSS = 'src/styles/globals.css'

/** Body declarations that must be identical in the dist reset and Storybook. */
export const PROPERTIES = ['font-size-adjust', '-webkit-font-smoothing', '-moz-osx-font-smoothing']

/**
 * Collect the declaration bodies of every rule whose selector is exactly
 * `body`, descending into at-rules (`@layer`, `@media`, …).
 *
 * @param {string} text comment-free CSS
 * @returns {string[]}
 */
function bodyRuleBodies(text) {
  /** @type {string[]} */
  const out = []
  let i = 0
  let preludeStart = 0
  while (i < text.length) {
    if (text[i] === ';' || text[i] === '}') {
      preludeStart = i + 1
    } else if (text[i] === '{') {
      let depth = 1
      let j = i + 1
      while (j < text.length && depth > 0) {
        if (text[j] === '{') depth++
        else if (text[j] === '}') depth--
        j++
      }
      const prelude = text.slice(preludeStart, i).trim()
      const inner = text.slice(i + 1, j - 1)
      if (prelude.startsWith('@')) out.push(...bodyRuleBodies(inner))
      else if (prelude === 'body') out.push(inner)
      i = j
      preludeStart = j
      continue
    }
    i++
  }
  return out
}

/**
 * Extract a `<property>: …;` declaration value from a `body` rule, normalized
 * to a canonical single-spaced form so a stray space can't trip the diff.
 * Comments are ignored; a declaration in any other selector does not count.
 *
 * @param {string} source
 * @param {string} property
 * @returns {string | null}
 */
export function extractBodyDeclaration(source, property) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, '')
  let value = null
  for (const body of bodyRuleBodies(css)) {
    const match = body.match(new RegExp(`(?<![\\w-])${property}\\s*:\\s*([^;]+);`))
    if (match) value = match[1].trim().replace(/\s+/g, ' ')
  }
  return value
}

/**
 * @param {string} entrySource
 * @param {string} globalsSource
 * @returns {string[]} one message per drift; empty when in sync
 */
export function checkBodyReset(entrySource, globalsSource) {
  /** @type {string[]} */
  const problems = []
  for (const property of PROPERTIES) {
    const entryValue = extractBodyDeclaration(entrySource, property)
    const globalsValue = extractBodyDeclaration(globalsSource, property)
    if (!entryValue || !globalsValue) {
      for (const [path, value] of [
        [ENTRY_CSS, entryValue],
        [GLOBALS_CSS, globalsValue],
      ]) {
        if (!value) {
          problems.push(
            `no \`${property}\` declaration in a \`body\` rule (outside comments) in ${path}.`,
          )
        }
      }
    } else if (entryValue !== globalsValue) {
      problems.push(
        `body \`${property}\` drift between dist and Storybook: ` +
          `${ENTRY_CSS} has \`${entryValue}\`, ${GLOBALS_CSS} has \`${globalsValue}\`.`,
      )
    }
  }
  return problems
}

/**
 * @param {string} path
 * @returns {string}
 */
function readOrThrow(path) {
  if (!existsSync(path)) {
    console.error(`check-body-reset-sync: required file not found: ${path}`)
    process.exit(2)
  }
  return readFileSync(path, 'utf8')
}

if (isCliEntry(import.meta.url)) {
  const problems = checkBodyReset(readOrThrow(ENTRY_CSS), readOrThrow(GLOBALS_CSS))
  if (problems.length > 0) {
    for (const p of problems) console.error(`check-body-reset-sync: ${p}`)
    console.error('')
    console.error('Update both in the same commit. Otherwise Storybook/VRT renders the')
    console.error('Storybook value while consumers get the dist value — a silent visual')
    console.error('drift no other gate catches.')
    process.exit(1)
  }
  console.log(`check-body-reset-sync: OK — ${PROPERTIES.join(', ')}`)
}
