#!/usr/bin/env node
// Checks that every story id a `*.vrt.spec.ts` rosters is a real story id (#372).
//
// A spec lists the stories it shoots as `const stories = ['sizes', …] as const`.
// Storybook redirects an unknown `?id=<prefix>--<x>` to a story whose id starts
// with `<x>`, so a wrong id can keep working by accident: `'error'` loaded
// `error-state` until a second `error-*` story appeared. This script reads the
// ids from the component's stories (the same derivation the `vrt.roster`
// column of audit-coverage.mjs uses) and fails on a roster id that matches no
// story exactly. It needs no Storybook build, so it runs next to the other
// static checks.
//
// The opposite direction — a story that is in no roster and has no skip
// comment — is the `vrt.roster` column of `pnpm audit:coverage`.

import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { storyIdsFromSource } from './audit-coverage.mjs'
import { isCliEntry } from './is-cli-entry.mjs'

const THEMES = new Set(['light', 'dark'])

/**
 * The quoted string literals of every `[ … ] as const` array in a spec, with
 * their 1-based line numbers. Comment lines are dropped first. An array whose
 * items are all theme names is not a roster. An array of objects rosters their
 * `id` fields.
 * @param {string} source
 * @returns {{ id: string, line: number }[]}
 */
export function rosterIds(source) {
  const code = source
    .split('\n')
    .map((line) => (line.trim().startsWith('//') ? '' : line))
    .join('\n')
  const found = []
  for (const match of code.matchAll(/\[([^\]]*)\]\s*as const/g)) {
    // `{ id: 'sizes', settle: '…' }` entries roster the `id` only.
    const objectIds = [...match[1].matchAll(/\bid:\s*(['"`])([^'"`\n]+)\1/g)]
    const items =
      objectIds.length > 0 ? objectIds : [...match[1].matchAll(/(['"`])([^'"`\n]+)\1/g)]
    if (items.length === 0 || items.every((item) => THEMES.has(item[2]))) continue
    const bodyStart = match.index + 1
    for (const item of items) {
      const offset = bodyStart + (item.index ?? 0)
      found.push({ id: item[2], line: code.slice(0, offset).split('\n').length })
    }
  }
  return found
}

/**
 * Story ids an interaction spec loads without listing them in an array:
 * `open(page, '<id>')` calls and `\${STORY_ID_PREFIX}--<id>` or
 * `<prefix>--<id>` URL literals. A `\${…}` part is a variable, not an id.
 * @param {string} source
 * @returns {{ id: string, line: number }[]}
 */
export function loadedIds(source) {
  const code = source
    .split('\n')
    .map((line) => (line.trim().startsWith('//') ? '' : line))
    .join('\n')
  const found = []
  const patterns = [
    /\bopen\(\s*page\s*,\s*(['"`])([a-z0-9][a-z0-9-]*)\1/g,
    /(?:STORY_ID_PREFIX\}|components-lv[12]-[a-z0-9]+)--([a-z0-9][a-z0-9-]*)(?=[&'"`])/g,
  ]
  for (const re of patterns) {
    for (const match of code.matchAll(re)) {
      const id = match[2] ?? match[1]
      found.push({ id, line: code.slice(0, match.index).split('\n').length })
    }
  }
  return found
}

/**
 * @typedef {{ file: string, line: number, id: string, message: string }} RosterProblem
 */

/**
 * Roster ids of one component's specs that are not a story id.
 * @param {string} componentDir
 * @returns {RosterProblem[]}
 */
export function rosterProblems(componentDir) {
  const names = readdirSync(componentDir)
  const storyIds = new Set(
    names
      .filter((f) => f.endsWith('.stories.tsx'))
      .flatMap((f) => storyIdsFromSource(readFileSync(path.join(componentDir, f), 'utf8'))),
  )
  const problems = []
  for (const name of names.filter((f) => f.endsWith('.vrt.spec.ts')).sort()) {
    const file = path.join(componentDir, name)
    const source = readFileSync(file, 'utf8')
    for (const { id, line } of [...rosterIds(source), ...loadedIds(source)]) {
      if (storyIds.has(id)) continue
      const candidates = [...storyIds].filter((s) => s.startsWith(`${id}-`))
      const message =
        candidates.length === 0
          ? `'${id}' is not a story id`
          : `'${id}' is not a story id; it only resolves by Storybook's prefix redirect to ${candidates
              .map((c) => `'${c}'`)
              .join(' / ')}`
      problems.push({ file, line, id, message })
    }
  }
  return problems
}

/**
 * @param {string} root repository root
 * @returns {RosterProblem[]}
 */
export function allRosterProblems(root) {
  return ['lv1', 'lv2'].flatMap((level) => {
    const dir = path.join(root, 'src/components', level)
    return readdirSync(dir)
      .map((name) => path.join(dir, name))
      .filter((d) => statSync(d).isDirectory())
      .flatMap(rosterProblems)
  })
}

if (isCliEntry(import.meta.url)) {
  const root = process.cwd()
  const problems = allRosterProblems(root)
  for (const p of problems) {
    console.error(`${path.relative(root, p.file)}:${p.line}: ${p.message}`)
  }
  if (problems.length > 0) {
    console.error(
      `\n${problems.length} roster id(s) match no story. Use the id Storybook derives from the export name (vrt-spec-guideline).`,
    )
    process.exit(1)
  }
  console.log('check-vrt-roster: every rostered story id is a story id')
}
