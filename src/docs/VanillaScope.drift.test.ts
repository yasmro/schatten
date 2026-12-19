import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PARITY_EXEMPT } from '../../scripts/audit-coverage.mjs'
import { discoverLv1 } from '../../scripts/lv1-slugs.mjs'

/*
 * Drift guard for the "Vanilla HTML scope" table in .claude/rules/css-api.md
 * (#297).
 *
 * The table tells a consumer which lv1 works from the class API alone. The
 * classification itself is owned elsewhere: C / D is PARITY_EXEMPT in
 * scripts/audit-coverage.mjs, and everything else is A / B (a parity story
 * exists). This test keeps the consumer-facing copy from drifting:
 *
 *   - every lv1 on disk has exactly one row, and no row names a missing lv1;
 *   - a row is C / D exactly when the lv1 is in PARITY_EXEMPT.
 */

const DOC_PATH = '.claude/rules/css-api.md'
const SECTION = '## Vanilla HTML scope'

function readRows(): { name: string; cls: string }[] {
  const doc = readFileSync(DOC_PATH, 'utf8')
  const start = doc.indexOf(SECTION)
  expect(start, `${DOC_PATH} has no "${SECTION}" section`).toBeGreaterThanOrEqual(0)
  const rest = doc.slice(start + SECTION.length)
  const end = rest.search(/\n## /)
  const body = end === -1 ? rest : rest.slice(0, end)
  const rows: { name: string; cls: string }[] = []
  for (const line of body.split('\n')) {
    const m = line.match(/^\| ([A-Z][A-Za-z]+) \| ([A-D]) \|/)
    if (m) rows.push({ name: m[1], cls: m[2] })
  }
  return rows
}

describe('css-api.md Vanilla HTML scope table', () => {
  const rows = readRows()
  const lv1 = discoverLv1().map((c: { name: string }) => c.name)

  it('lists every lv1 component exactly once', () => {
    const names = rows.map((r) => r.name)
    expect(new Set(names).size, 'a component appears in two rows').toBe(names.length)
    expect([...names].sort()).toEqual([...lv1].sort())
  })

  it('marks a component C or D exactly when it is in PARITY_EXEMPT', () => {
    const fromTable = rows
      .filter((r) => r.cls === 'C' || r.cls === 'D')
      .map((r) => r.name)
      .sort()
    expect(fromTable).toEqual([...PARITY_EXEMPT].sort())
  })
})
