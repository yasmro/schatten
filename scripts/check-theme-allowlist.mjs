#!/usr/bin/env node
// Verify that each Special theme only overrides the CSS custom properties its
// `allowedTokens` permits (#664).
//
// Contract: .claude/rules/theme-architecture.md "Allowlist mechanism" and
// .claude/rules/state-token-guideline.md ("Specials must not override
// non-interactive state tokens / info-*").
//
// What it does:
//   1. Reads SEASONAL_THEME_METADATA (name + allowedTokens) and
//      FORBIDDEN_SPECIAL_TOKENS from src/themes/seasonal/index.ts.
//   2. Parses src/themes/seasonal/themes.css (and the Special blocks of
//      src/styles/backdrop.css, which may also write `--schatten-backdrop-season-*`) into rules (comments stripped,
//      @media bodies flattened) and lists the custom properties each declares.
//   3. A rule whose selector names `[data-theme="<id>"]` may only declare tokens
//      matching that Special's allowedTokens, and never one in the forbidden list.
//   4. Exits 1 with one line per violation.
//
// The one exception (#689, #803): the solid family is re-declared on bare
// `[data-theme]` selectors so a Special scoped to a subtree re-tints solid
// surfaces. Those rules may declare ONLY the four `--color-solid*` tokens, and
// each value must be a `var(--color-theme-<rung>)` reference. Anything else on
// a bare `[data-theme]` rule, or a solid write inside a named Special block,
// is still a violation. `solid-scope.test.ts` pins that the copy matches
// semantic.css and how many such blocks exist.
//
// Values are not checked (only solid's): a Special may point an allowed token at
// any value; the allowlist is a contract about which names it may write.
//
// Run as `pnpm check:theme-allowlist`. Wired into CI's `lint` job. No build
// dependency.

import { readFileSync } from 'node:fs'
import { isCliEntry } from './is-cli-entry.mjs'

const INDEX_TS = 'src/themes/seasonal/index.ts'
const THEMES_CSS = 'src/themes/seasonal/themes.css'
// backdrop.css also writes custom properties on `[data-theme="season--…"]`
// (the vivid stops). Its Special blocks are checked too; its own block rules
// are not Specials, so they are skipped.
const BACKDROP_CSS = 'src/styles/backdrop.css'
const BACKDROP_EXTRA_TOKENS = ['--schatten-backdrop-season-*']

/** The solid family a bare `[data-theme]` rule may re-declare (#689). */
export const SOLID_FAMILY_TOKENS = [
  '--color-solid',
  '--color-solid-hover',
  '--color-solid-foreground',
  '--color-solid-foreground-hover',
]

const SOLID_VALUE_RE = /^var\(--color-theme-\d+\)$/
const BARE_DATA_THEME_RE = /\[data-theme\](?!\s*=)/
const NAMED_DATA_THEME_RE = /\[data-theme="([^"]+)"\]/

/** @param {string} css */
export function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')
}

/**
 * List every rule that declares a custom property, flattening at-rule bodies
 * (`@media`, `@supports`, `@layer`).
 *
 * @param {string} css
 * @returns {{ selectors: string[], tokens: string[], declarations: { token: string, value: string }[] }[]}
 */
export function parseCustomPropertyBlocks(css) {
  const source = stripComments(css)
  /** @type {{ selectors: string[], tokens: string[], declarations: { token: string, value: string }[] }[]} */
  const out = []

  /** @param {string} text */
  function walk(text) {
    let i = 0
    let preludeStart = 0
    while (i < text.length) {
      const ch = text[i]
      if (ch === ';') {
        preludeStart = i + 1
      } else if (ch === '{') {
        let depth = 1
        let j = i + 1
        while (j < text.length && depth > 0) {
          if (text[j] === '{') depth++
          else if (text[j] === '}') depth--
          j++
        }
        const prelude = text.slice(preludeStart, i).trim()
        const body = text.slice(i + 1, j - 1)
        if (prelude.startsWith('@')) {
          walk(body)
        } else {
          const declarations = body
            .split(';')
            .map((d) => d.match(/^\s*(--[\w-]+)\s*:\s*([\s\S]*?)\s*$/))
            .filter((m) => m !== null)
            .map((m) => ({ token: m[1], value: m[2].replace(/\s+/g, ' ') }))
          if (declarations.length > 0) {
            out.push({
              selectors: prelude.split(',').map((s) => s.trim().replace(/\s+/g, ' ')),
              tokens: declarations.map((d) => d.token),
              declarations,
            })
          }
        }
        i = j
        preludeStart = j
        continue
      }
      i++
    }
  }

  walk(source)
  return out
}

/**
 * @param {string} token
 * @param {readonly string[]} allowedTokens exact names, or globs ending in `*`
 */
export function matchesAllowedToken(token, allowedTokens) {
  return allowedTokens.some((entry) =>
    entry.endsWith('*') ? token.startsWith(entry.slice(0, -1)) : token === entry,
  )
}

/**
 * @param {string} source text of src/themes/seasonal/index.ts
 * @returns {{ name: string, allowedTokens: string[] }[]}
 */
export function parseSpecialMetadata(source) {
  const specials = []
  const re = /name:\s*'([^']+)'\s*,\s*allowedTokens:\s*\[([^\]]*)\]/g
  for (const m of source.matchAll(re)) {
    specials.push({
      name: m[1],
      allowedTokens: [...m[2].matchAll(/'([^']+)'/g)].map((t) => t[1]),
    })
  }
  return specials
}

/**
 * @param {string} source text of src/themes/seasonal/index.ts
 * @returns {string[]}
 */
export function parseForbiddenTokens(source) {
  const m = source.match(/FORBIDDEN_SPECIAL_TOKENS\s*=\s*\[([\s\S]*?)\]\s*as const/)
  if (!m) return []
  return [...stripComments(m[1]).matchAll(/'([^']+)'/g)].map((t) => t[1])
}

/**
 * `extraAllowedTokens` adds globs every Special block in this stylesheet may also
 * write (backdrop.css's private `--schatten-backdrop-season-*`). `ignoreUnnamed`
 * skips rules that name no Special — for a component stylesheet that also
 * declares its own variables. themes.css uses neither.
 *
 * Values are not checked (except solid): `--color-theme-500: var(--color-error)`
 * passes, because the allowlist is a contract about names a Special may write.
 *
 * @param {{ css: string, specials: readonly { name: string, allowedTokens: readonly string[] }[], forbidden: readonly string[], extraAllowedTokens?: readonly string[], ignoreUnnamed?: boolean }} input
 * @returns {{ selector: string, token: string, reason: string }[]}
 */
export function checkThemeAllowlist({
  css,
  specials,
  forbidden,
  extraAllowedTokens = [],
  ignoreUnnamed = false,
}) {
  const byName = new Map(specials.map((s) => [s.name, s]))
  /** @type {{ selector: string, token: string, reason: string }[]} */
  const violations = []

  for (const block of parseCustomPropertyBlocks(css)) {
    const selector = block.selectors.join(', ')
    const named = [
      ...new Set(block.selectors.map((s) => s.match(NAMED_DATA_THEME_RE)?.[1]).filter(Boolean)),
    ]
    const allBare = block.selectors.every((s) => BARE_DATA_THEME_RE.test(s) && !NAMED_DATA_THEME_RE.test(s))

    if (named.length === 0 && ignoreUnnamed) continue

    if (named.length === 0 && allBare) {
      // The solid re-declaration (#689): four tokens, theme-ramp rungs only.
      for (const { token, value } of block.declarations) {
        if (!SOLID_FAMILY_TOKENS.includes(token)) {
          violations.push({
            selector,
            token,
            reason: 'a bare [data-theme] rule may only re-declare the solid family',
          })
        } else if (!SOLID_VALUE_RE.test(value)) {
          violations.push({
            selector,
            token,
            reason: `solid must pick a theme-ramp rung (var(--color-theme-N)), got \`${value}\``,
          })
        }
      }
      continue
    }

    if (named.length === 0) {
      for (const { token } of block.declarations) {
        violations.push({
          selector,
          token,
          reason: 'custom property written outside any Special block',
        })
      }
      continue
    }

    for (const id of named) {
      const special = byName.get(/** @type {string} */ (id))
      for (const { token } of block.declarations) {
        if (!special) {
          violations.push({
            selector,
            token,
            reason: `no allowlist metadata for Special "${id}"`,
          })
        } else if (forbidden.includes(token)) {
          violations.push({ selector, token, reason: 'Mode-owned token (forbidden for Specials)' })
        } else if (!matchesAllowedToken(token, [...special.allowedTokens, ...extraAllowedTokens])) {
          violations.push({
            selector,
            token,
            reason: `not in allowedTokens of "${id}" (${special.allowedTokens.join(', ')})`,
          })
        }
      }
    }
  }

  return violations
}

if (isCliEntry(import.meta.url)) {
  const indexSource = readFileSync(INDEX_TS, 'utf8')
  const specials = parseSpecialMetadata(indexSource)
  const forbidden = parseForbiddenTokens(indexSource)
  if (specials.length === 0 || forbidden.length === 0) {
    console.error(`✗ check-theme-allowlist: could not read metadata from ${INDEX_TS}`)
    process.exit(1)
  }

  const results = [
    [THEMES_CSS, checkThemeAllowlist({ css: readFileSync(THEMES_CSS, 'utf8'), specials, forbidden })],
    [
      BACKDROP_CSS,
      checkThemeAllowlist({
        css: readFileSync(BACKDROP_CSS, 'utf8'),
        specials,
        forbidden,
        extraAllowedTokens: BACKDROP_EXTRA_TOKENS,
        ignoreUnnamed: true,
      }),
    ],
  ]
  let failed = false
  for (const [file, violations] of results) {
    if (violations.length === 0) continue
    failed = true
    console.error(`✗ Special theme allowlist violations in ${file}:\n`)
    for (const v of violations) {
      console.error(`  - ${v.selector}\n      ${v.token}: ${v.reason}`)
    }
  }
  if (failed) process.exit(1)
  console.log(`✓ check-theme-allowlist: ${specials.length} Specials write only their allowedTokens`)
}
