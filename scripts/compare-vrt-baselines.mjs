#!/usr/bin/env node
// Compare two sets of VRT baselines, PNG by PNG (#633).
//
// A full re-baseline — moving the VRT runtime, bumping Playwright — rewrites
// hundreds of PNGs at once, so the per-category triage in vrt-spec-guideline
// does not scale to it. This script sorts every pair into the classes #633
// §3.3 reviews and writes a page that shows expected | actual | diff side by
// side, for the eye pass.
//
// The expected side is either the PNGs committed at a git ref (`--base`,
// default origin/develop) or a directory laid out like the repo (`--against`,
// e.g. the `vrt-snapshots` artifact of the CI snapshot job). The actual side
// is always the working tree.
//
// Each pair is counted twice: at threshold 0 (any channel differs) and at
// 0.2, the per-pixel tolerance `toHaveScreenshot` applies by default. #583
// found that renders of the same commit still jitter by 1/255 on a few PNGs,
// even on one machine, so only the 0.2 count decides a class and `--check`.
// The 0.2 count is pixelmatch, the algorithm Playwright's default comparator
// uses. `pixelmatch` is pinned to 7.1.1 on purpose: Playwright 1.65 vendors a
// pre-8 copy, and pixelmatch 8 counts differently — on 52 sampled pairs from
// #633 it matched Playwright's count on none, while 7.1.1 matched on all 375
// pairs that differed. A test pins the two counts together, so a Playwright
// bump that changes its copy fails CI instead of skewing the classes.
//
// Run as `pnpm vrt:compare [--base <ref> | --against <dir>] [--large <ratio>] [--check]`.
// Output goes to the gitignored `.vrt-compare/` and is rewritten on every run.

import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'
import { isCliEntry } from './is-cli-entry.mjs'

export const OUT_DIR = '.vrt-compare'

/** `toHaveScreenshot`'s default per-pixel colour tolerance. */
export const THRESHOLD = 0.2

/**
 * The share of differing pixels above which a pair is "large". It is the
 * `maxDiffPixelRatio` the VRT gate fails at today, so "large" reads as "would
 * fail the current gate".
 */
export const DEFAULT_LARGE_RATIO = 0.01

/** Classes in the order the report lists them. */
export const CLASSES = ['size', 'large', 'small', 'added', 'removed', 'tolerance', 'same']

/** Classes `--check` fails on: a difference the 0.2 tolerance does not absorb. */
export const FAILING_CLASSES = new Set(['size', 'large', 'small', 'added', 'removed'])

const SNAPSHOT_RE = /(?:^|\/)__snapshots__\/[^/]+\.png$/

/**
 * The repo-relative key (`src/…/__snapshots__/x.png`) for a path found under
 * some root, or `null` when the path is not a VRT baseline. A leading
 * directory before `src/` (an artifact's wrapper) is dropped.
 *
 * @param {string} path a path relative to the root it was found under
 * @returns {string | null}
 */
export function snapshotKey(path) {
  const normalized = path.split('\\').join('/')
  if (!SNAPSHOT_RE.test(normalized)) return null
  if (normalized.startsWith('src/')) return normalized
  const index = normalized.indexOf('/src/')
  return index === -1 ? null : normalized.slice(index + 1)
}

/**
 * Compare one pair of PNGs.
 *
 * @param {Buffer} expected
 * @param {Buffer} actual
 * @param {{ threshold?: number }} [options]
 * @returns {{
 *   kind: 'same' | 'size' | 'diff',
 *   width?: number, height?: number,
 *   expectedSize?: [number, number], actualSize?: [number, number],
 *   rawPixels: number, pixels: number, ratio: number,
 *   diffPng?: Buffer,
 * }}
 */
export function comparePngs(expected, actual, { threshold = THRESHOLD } = {}) {
  if (expected.equals(actual)) return { kind: 'same', rawPixels: 0, pixels: 0, ratio: 0 }

  const a = PNG.sync.read(expected)
  const b = PNG.sync.read(actual)
  if (a.width !== b.width || a.height !== b.height) {
    return {
      kind: 'size',
      expectedSize: [a.width, a.height],
      actualSize: [b.width, b.height],
      rawPixels: 0,
      pixels: 0,
      ratio: 0,
    }
  }

  let rawPixels = 0
  for (let i = 0; i < a.data.length; i += 4) {
    if (
      a.data[i] !== b.data[i] ||
      a.data[i + 1] !== b.data[i + 1] ||
      a.data[i + 2] !== b.data[i + 2] ||
      a.data[i + 3] !== b.data[i + 3]
    ) {
      rawPixels++
    }
  }
  // Same pixels, different bytes (another encoder or compression level).
  if (rawPixels === 0) return { kind: 'same', rawPixels: 0, pixels: 0, ratio: 0 }

  const { width, height } = a
  const diff = new PNG({ width, height })
  const pixels = pixelmatch(a.data, b.data, diff.data, width, height, { threshold })
  return {
    kind: 'diff',
    width,
    height,
    rawPixels,
    pixels,
    ratio: pixels / (width * height),
    diffPng: PNG.sync.write(diff),
  }
}

/**
 * The review class of one compared pair.
 *
 * @param {ReturnType<typeof comparePngs>} result
 * @param {{ large?: number }} [options]
 * @returns {'same' | 'tolerance' | 'small' | 'large' | 'size'}
 */
export function classify(result, { large = DEFAULT_LARGE_RATIO } = {}) {
  if (result.kind === 'same') return 'same'
  if (result.kind === 'size') return 'size'
  if (result.pixels === 0) return 'tolerance'
  return result.ratio > large ? 'large' : 'small'
}

/**
 * Compare every key of two sets.
 *
 * @param {Map<string, Buffer>} expected
 * @param {Map<string, Buffer>} actual
 * @param {{ threshold?: number, large?: number }} [options]
 * @returns {{ key: string, class: string, result?: ReturnType<typeof comparePngs> }[]}
 */
export function compareSets(expected, actual, options = {}) {
  const keys = [...new Set([...expected.keys(), ...actual.keys()])].sort()
  return keys.map((key) => {
    const before = expected.get(key)
    const after = actual.get(key)
    if (!before) return { key, class: 'added' }
    if (!after) return { key, class: 'removed' }
    const result = comparePngs(before, after, options)
    return { key, class: classify(result, options), result }
  })
}

/** Whether any row is a difference the 0.2 tolerance does not absorb. */
export function failsCheck(rows) {
  return rows.some((row) => FAILING_CLASSES.has(row.class))
}

/** Row counts per class, in {@link CLASSES} order. */
export function countByClass(rows) {
  return Object.fromEntries(CLASSES.map((name) => [name, rows.filter((r) => r.class === name).length]))
}

const LABELS = {
  size: 'Size changed',
  large: 'Large diff',
  small: 'Small diff',
  added: 'Added',
  removed: 'Removed',
  tolerance: 'Within the 0.2 tolerance',
  same: 'Same pixels',
}

const percent = (ratio) => `${(ratio * 100).toFixed(3)}%`

function detail(row) {
  const { result } = row
  if (!result) return ''
  if (result.kind === 'size') {
    return `${result.expectedSize.join('×')} → ${result.actualSize.join('×')}`
  }
  return `${result.pixels} px (${percent(result.ratio)}) at 0.2, ${result.rawPixels} px at 0`
}

/**
 * The Markdown summary printed to stdout.
 *
 * @param {ReturnType<typeof compareSets>} rows
 * @param {{ expected: string, actual: string, large?: number }} meta
 * @returns {string}
 */
export function renderMarkdown(rows, { expected, actual, large = DEFAULT_LARGE_RATIO }) {
  const counts = countByClass(rows)
  const lines = [
    `## VRT baselines: ${expected} → ${actual}`,
    '',
    `${rows.length} PNGs compared. "Large" means more than ${percent(large)} of the pixels differ at threshold 0.2.`,
    '',
    '| Class | PNGs |',
    '|---|---|',
    ...CLASSES.map((name) => `| ${LABELS[name]} | ${counts[name]} |`),
  ]
  const listed = rows
    .filter((row) => FAILING_CLASSES.has(row.class))
    .sort(
      (x, y) =>
        CLASSES.indexOf(x.class) - CLASSES.indexOf(y.class) ||
        (y.result?.ratio ?? 0) - (x.result?.ratio ?? 0),
    )
  if (listed.length > 0) {
    lines.push('', '| PNG | Class | Difference |', '|---|---|---|')
    for (const row of listed) lines.push(`| \`${row.key}\` | ${LABELS[row.class]} | ${detail(row)} |`)
  }
  return `${lines.join('\n')}\n`
}

const escapeHtml = (text) =>
  text.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char])

/**
 * The side-by-side review page. Image paths are relative to the page:
 * `expected/<key>`, `actual/<key>`, `diff/<key>`.
 *
 * @param {ReturnType<typeof compareSets>} rows
 * @param {{ expected: string, actual: string, large?: number }} meta
 * @returns {string}
 */
export function renderHtml(rows, meta) {
  const shown = rows.filter((row) => FAILING_CLASSES.has(row.class))
  const groups = new Map()
  for (const row of shown) {
    const group = dirname(dirname(row.key))
    groups.set(group, [...(groups.get(group) ?? []), row])
  }
  const image = (side, row) =>
    `<figure><figcaption>${side}</figcaption><img loading="lazy" src="${escapeHtml(`${side}/${row.key}`)}" alt=""></figure>`
  const sections = [...groups].map(
    ([group, groupRows]) => `<section>
<h2>${escapeHtml(group)}</h2>
${groupRows
  .map(
    (row) => `<article>
<h3>${escapeHtml(row.key.split('/').at(-1))} <span>${LABELS[row.class]} · ${escapeHtml(detail(row))}</span></h3>
<div class="row">${[
      row.class !== 'added' ? image('expected', row) : '',
      row.class !== 'removed' ? image('actual', row) : '',
      row.result?.diffPng ? image('diff', row) : '',
    ].join('')}</div>
</article>`,
  )
  .join('\n')}
</section>`,
  )
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>VRT baselines</title>
<style>
  body { margin: 0 auto; padding: 16px; max-width: 1600px; font: 14px/1.5 system-ui, sans-serif; background: #fff; color: #222; }
  h2 { margin-top: 32px; font-size: 16px; }
  h3 { font-size: 14px; }
  h3 span { font-weight: normal; color: #666; }
  .row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; align-items: start; }
  figure { margin: 0; }
  figcaption { color: #666; }
  img { max-width: 100%; border: 1px solid #ddd; background: #f6f6f6; }
</style>
</head>
<body>
${renderHtmlHeader(rows, meta)}
${sections.join('\n') || '<p>No PNG differs beyond the 0.2 tolerance.</p>'}
</body>
</html>
`
}

function renderHtmlHeader(rows, { expected, actual }) {
  const counts = countByClass(rows)
  const items = CLASSES.map((name) => `<li>${LABELS[name]}: ${counts[name]}</li>`).join('')
  return `<h1>VRT baselines: ${escapeHtml(expected)} → ${escapeHtml(actual)}</h1><ul>${items}</ul>`
}

function parseArgs(argv) {
  const options = { base: 'origin/develop', against: null, large: DEFAULT_LARGE_RATIO, check: false }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--base') options.base = argv[++i]
    else if (argv[i] === '--against') options.against = argv[++i]
    else if (argv[i] === '--large') options.large = Number(argv[++i])
    else if (argv[i] === '--check') options.check = true
    else if (argv[i] === '--') continue
    else throw new Error(`Unknown argument: ${argv[i]}`)
  }
  if (!(options.large > 0 && options.large < 1)) throw new Error('--large takes a ratio between 0 and 1')
  return options
}

// `prefix` restores the part of the path the walk starts below (`src/` for
// the working tree), so keys match the ones read from a git ref.
function readTree(root, prefix = '') {
  const files = new Map()
  for (const path of readdirSync(root, { recursive: true })) {
    const key = snapshotKey(`${prefix}${String(path)}`)
    if (key && statSync(join(root, String(path))).isFile()) files.set(key, readFileSync(join(root, String(path))))
  }
  return files
}

function readRef(ref) {
  const listing = execFileSync('git', ['ls-tree', '-r', '--name-only', '-z', ref, '--', 'src'], {
    encoding: 'utf8',
  })
  const files = new Map()
  for (const path of listing.split('\0')) {
    if (!snapshotKey(path)) continue
    files.set(path, execFileSync('git', ['show', `${ref}:${path}`], { maxBuffer: 256 * 1024 * 1024 }))
  }
  return files
}

function writeImages(rows, expected, actual) {
  const write = (side, key, buffer) => {
    const target = join(OUT_DIR, side, key)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, buffer)
  }
  for (const row of rows) {
    if (!FAILING_CLASSES.has(row.class)) continue
    if (expected.has(row.key)) write('expected', row.key, expected.get(row.key))
    if (actual.has(row.key)) write('actual', row.key, actual.get(row.key))
    if (row.result?.diffPng) write('diff', row.key, row.result.diffPng)
  }
}

function main() {
  const options = parseArgs(process.argv.slice(2))
  const expectedLabel = options.against ?? options.base
  const expected = options.against ? readTree(options.against) : readRef(options.base)
  const actual = readTree('src', 'src/')

  const rows = compareSets(expected, actual, { large: options.large })
  const meta = { expected: expectedLabel, actual: 'working tree', large: options.large }

  rmSync(OUT_DIR, { recursive: true, force: true })
  mkdirSync(OUT_DIR, { recursive: true })
  writeImages(rows, expected, actual)
  writeFileSync(join(OUT_DIR, 'index.html'), renderHtml(rows, meta))
  writeFileSync(
    join(OUT_DIR, 'report.json'),
    `${JSON.stringify(
      rows.map(({ key, class: name, result }) => ({
        key,
        class: name,
        ...(result && { ...result, diffPng: undefined }),
      })),
      null,
      2,
    )}\n`,
  )

  process.stdout.write(renderMarkdown(rows, meta))
  console.log(`\nReview page: ${join(OUT_DIR, 'index.html')}`)
  if (options.check && failsCheck(rows)) process.exitCode = 1
}

if (isCliEntry(import.meta.url)) {
  try {
    main()
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}
