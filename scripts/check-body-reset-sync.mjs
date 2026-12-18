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
// What it checks: both files contain the same `font-size-adjust: …;`,
// `-webkit-font-smoothing: …;` and `-moz-osx-font-smoothing: …;`
// declarations (normalized for whitespace). Run as `pnpm check:body-reset`.
// Wired into CI's `lint` job alongside `check:layer-order`.

import { existsSync, readFileSync } from 'node:fs'

const ENTRY_CSS = 'src/styles/reset.css'
const GLOBALS_CSS = 'src/styles/globals.css'

/** Body declarations that must be identical in the dist reset and Storybook. */
const PROPERTIES = ['font-size-adjust', '-webkit-font-smoothing', '-moz-osx-font-smoothing']

/**
 * Extract a `<property>: …;` declaration value, normalized to a
 * canonical single-spaced form so a stray space can't trip the diff.
 *
 * @param {string} source
 * @param {string} property
 * @returns {string | null}
 */
function extractDeclaration(source, property) {
  const match = source.match(new RegExp(`(?<![\\w-])${property}\\s*:\\s*([^;]+);`))
  if (!match) return null
  return match[1].trim().replace(/\s+/g, ' ')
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

const entrySource = readOrThrow(ENTRY_CSS)
const globalsSource = readOrThrow(GLOBALS_CSS)

let failed = false
for (const property of PROPERTIES) {
  const entryValue = extractDeclaration(entrySource, property)
  const globalsValue = extractDeclaration(globalsSource, property)
  if (!entryValue || !globalsValue) {
    for (const [path, value] of [
      [ENTRY_CSS, entryValue],
      [GLOBALS_CSS, globalsValue],
    ]) {
      if (!value) {
        console.error(`check-body-reset-sync: no \`${property}\` declaration found in ${path}.`)
      }
    }
    failed = true
  } else if (entryValue !== globalsValue) {
    console.error(`check-body-reset-sync: body \`${property}\` drift between dist and Storybook`)
    console.error('')
    console.error(`  ${ENTRY_CSS}:`)
    console.error(`    ${property}: ${entryValue};`)
    console.error(`  ${GLOBALS_CSS}:`)
    console.error(`    ${property}: ${globalsValue};`)
    console.error('')
    failed = true
  }
}

if (failed) {
  console.error('Update both in the same commit. Otherwise Storybook/VRT renders the')
  console.error('Storybook value while consumers get the dist value — a silent visual')
  console.error('drift no other gate catches.')
  process.exit(1)
}

console.log(`check-body-reset-sync: OK — ${PROPERTIES.join(', ')}`)
