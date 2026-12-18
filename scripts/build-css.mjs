#!/usr/bin/env node
// Build `dist/schatten.css` — bundle + minify `src/styles/entry.css` with
// lightningcss (#317, replacing the Tailwind v4 CLI).
//
// What the Tailwind CLI used to do here and where each job went:
//
//   1. `@import` bundling            → lightningcss `bundle()` (this script)
//   2. `@theme { … }` expansion      → hand-maintained registrar
//                                      `src/styles/public-tokens.css`
//   3. preflight injection           → vendored `src/styles/preflight.css`
//   4. minify (lightningcss inside)  → lightningcss `minify: true`
//
// The dist entry chain is plain CSS — no `@theme`, no `@apply`, no
// `@custom-variant` — so lightningcss is a complete replacement. Storybook
// keeps its own Tailwind entry (`src/styles/globals.css` via
// `@tailwindcss/vite`); that path is dev-only and never ships.
//
// TARGETS — pinned to the Tailwind v4 browser baseline, as a literal (not
// browserslist-driven): the compiled output feeds the VRT baselines
// (`CSSApiDist.vrt.spec.ts`), so a silent baseline shift from a browserslist
// data update would drift snapshots with no source diff. Verified in the
// #317 spike (lightningcss 1.32.0): with this baseline, `oklch()` /
// `color-mix()` / `:has()` / two-value `font-size-adjust: cap-height 0.7`
// all pass through verbatim (no downleveling — every target supports
// oklch), while still-needed vendor prefixes (`-webkit-user-select` etc.)
// are preserved. Do NOT remove targets entirely — an unset `targets` makes
// lightningcss drop prefixes current engines still require.
//
// `lightningcss` is exact-pinned in package.json for the same reason vite /
// biome / storybook are: a toolchain whose output feeds a deterministic
// check (VRT baselines, the manifest) must not float.

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { bundle } from 'lightningcss'
import { isCliEntry } from './is-cli-entry.mjs'

// Tailwind v4 baseline: Safari 16.4, Chrome 111, Firefox 128.
// lightningcss encodes versions as (major << 16) | (minor << 8) | patch.
export const TW4_BASELINE_TARGETS = {
  safari: (16 << 16) | (4 << 8),
  chrome: 111 << 16,
  firefox: 128 << 16,
}

// lightningcss strips ALL comments (including `/*! … */`), so the MIT
// attribution for the vendored preflight (src/styles/preflight.css) would
// silently vanish from the shipped stylesheet — the pre-#317 Tailwind build
// carried its own `/*! tailwindcss … MIT License */` banner for exactly this
// reason. Prepend it after compilation; a comment is invisible to the
// manifest extractor and to VRT pixels. Pinned by the build-css smoke test.
export const DIST_BANNER =
  '/*! @yasmro/schatten | includes a vendored copy of the Tailwind CSS v4 preflight (MIT License, https://tailwindcss.com) */\n'

/**
 * Bundle + minify the dist stylesheet (attribution banner included —
 * the returned string is byte-for-byte what `dist/schatten.css` ships).
 * Pure-ish (reads the entry tree from disk, returns the compiled CSS as a
 * string) — exported so the smoke test can assert on the output without
 * touching `dist/`.
 *
 * @param {string} [entry] entry stylesheet path
 * @returns {string} compiled CSS
 */
export function buildSchattenCss(entry = 'src/styles/entry.css') {
  const { code } = bundle({
    filename: entry,
    minify: true,
    targets: TW4_BASELINE_TARGETS,
  })
  return DIST_BANNER + code.toString('utf8')
}

/**
 * Bundle + minify `dist/reset.css` — the preflight and the Schatten reset
 * alone, for consumers of the per-component route (#710). Same compiler,
 * targets and banner as `buildSchattenCss`; only the entry differs.
 *
 * @returns {string} compiled CSS
 */
export function buildResetCss() {
  return buildSchattenCss('src/styles/reset-entry.css')
}

if (isCliEntry(import.meta.url)) {
  try {
    for (const [file, build] of [
      ['dist/schatten.css', buildSchattenCss],
      ['dist/reset.css', buildResetCss],
    ]) {
      const outPath = resolve(file)
      const css = build()
      mkdirSync(dirname(outPath), { recursive: true })
      writeFileSync(outPath, css)
      console.log(`✓ ${file} built (${(css.length / 1024).toFixed(1)} KB, lightningcss)`)
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exit(1)
  }
}
