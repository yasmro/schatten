// TypeScript declarations for scripts/compare-vrt-baselines.mjs. Typed
// consumers (scripts/__tests__/compare-vrt-baselines.test.ts) import the
// helpers from a .ts module — an explicit .d.mts gives TypeScript a
// strongly-typed view without converting the script to .ts. Mirrors the
// capture-review-shots.d.mts pattern.

/** Gitignored directory the review page, report, and images are written to. */
export const OUT_DIR: string

/** `toHaveScreenshot`'s default per-pixel colour tolerance. */
export const THRESHOLD: number

/** The share of differing pixels above which a pair is "large" (today's gate). */
export const DEFAULT_LARGE_RATIO: number

export type ReviewClass = 'size' | 'large' | 'small' | 'added' | 'removed' | 'tolerance' | 'same'

/** Classes in the order the report lists them. */
export const CLASSES: ReviewClass[]

/** Classes `--check` fails on: a difference the 0.2 tolerance does not absorb. */
export const FAILING_CLASSES: Set<ReviewClass>

/** One compared pair. Counts are at threshold 0 (`rawPixels`) and at the tolerance (`pixels`). */
export interface PngComparison {
  kind: 'same' | 'size' | 'diff'
  width?: number
  height?: number
  expectedSize?: [number, number]
  actualSize?: [number, number]
  rawPixels: number
  pixels: number
  ratio: number
  diffPng?: Buffer
}

export interface CompareRow {
  key: string
  class: ReviewClass
  result?: PngComparison
}

/** The repo-relative key `src/…/__snapshots__/x.png`, or `null` for any other path. */
export function snapshotKey(path: string): string | null

/** Compare one pair of PNGs. */
export function comparePngs(
  expected: Buffer,
  actual: Buffer,
  options?: { threshold?: number },
): PngComparison

/** The review class of one compared pair. */
export function classify(
  result: PngComparison,
  options?: { large?: number },
): Exclude<ReviewClass, 'added' | 'removed'>

/** Compare every key of two sets. */
export function compareSets(
  expected: Map<string, Buffer>,
  actual: Map<string, Buffer>,
  options?: { threshold?: number; large?: number },
): CompareRow[]

/** Whether any row is a difference the 0.2 tolerance does not absorb. */
export function failsCheck(rows: CompareRow[]): boolean

/** Row counts per class. */
export function countByClass(rows: CompareRow[]): Record<ReviewClass, number>

/** The Markdown summary the CLI prints. */
export function renderMarkdown(
  rows: CompareRow[],
  meta: { expected: string; actual: string; large?: number },
): string

/** The side-by-side review page. */
export function renderHtml(
  rows: CompareRow[],
  meta: { expected: string; actual: string; large?: number },
): string
