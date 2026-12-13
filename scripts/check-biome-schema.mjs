#!/usr/bin/env node
// Guard that `biome.json`'s `$schema` version matches the installed
// `@biomejs/biome` version in `package.json` (#701).
//
// `@biomejs/biome` is pinned exact, and Dependabot bumps it without touching
// `biome.json`. The `$schema` URL then lags behind (2.6.6 vs 2.6.9 in #701),
// and the editor validates the config against an old schema. This check makes
// that bump fail CI in the `lint` job, so the drift is noticed on the
// Dependabot PR itself instead of staying silent.
//
// To fix a failure, run `pnpm exec biome migrate --write` and commit the
// updated `biome.json`.
//
// Run as `pnpm check:biome-schema`.

import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const config = JSON.parse(readFileSync('biome.json', 'utf8'))

const pinned = pkg.devDependencies?.['@biomejs/biome'] ?? pkg.dependencies?.['@biomejs/biome']
if (!pinned) {
  console.error('check:biome-schema — "@biomejs/biome" is not declared in package.json.')
  process.exit(1)
}
const installed = pinned.replace(/^[\^~]/, '')

const match = /\/schemas\/([^/]+)\/schema\.json$/.exec(config.$schema ?? '')
const schemaVersion = match?.[1]

if (schemaVersion !== installed) {
  console.error(
    `check:biome-schema — biome.json "$schema" is ${schemaVersion ?? '(missing or unparsable)'} but @biomejs/biome is ${installed}.\n` +
      'Run `pnpm exec biome migrate --write` and commit the updated biome.json.',
  )
  process.exit(1)
}

console.log(`check:biome-schema — biome.json $schema matches @biomejs/biome ${installed}.`)
