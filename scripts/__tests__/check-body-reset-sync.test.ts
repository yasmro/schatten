import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { checkBodyReset, extractBodyDeclaration } from '../check-body-reset-sync.mjs'

// Unit tests for the helpers behind `pnpm check:body-reset` (#784). Linux
// Chromium ignores font-smoothing, so VRT cannot see these declarations; this
// script is the only guard, and it must not be fooled by a moved or
// commented-out declaration.

const body = (decls: string) => `body { ${decls} }`

describe('extractBodyDeclaration', () => {
  it('reads a declaration from a body rule, whitespace-normalized', () => {
    expect(
      extractBodyDeclaration(body('font-size-adjust:  cap-height   0.7;'), 'font-size-adjust'),
    ).toBe('cap-height 0.7')
  })

  it('reads a body rule nested in @layer', () => {
    const css = `@layer reset { *, *::before { box-sizing: border-box; } body { -webkit-font-smoothing: antialiased; } }`
    expect(extractBodyDeclaration(css, '-webkit-font-smoothing')).toBe('antialiased')
  })

  it('ignores a declaration that was moved to another selector (S1)', () => {
    const css = `body { margin: 0; } .foo { -webkit-font-smoothing: antialiased; }`
    expect(extractBodyDeclaration(css, '-webkit-font-smoothing')).toBeNull()
  })

  it('ignores a commented-out declaration (S2)', () => {
    const css = `body { /* -webkit-font-smoothing: antialiased; */ margin: 0; }`
    expect(extractBodyDeclaration(css, '-webkit-font-smoothing')).toBeNull()
  })

  it('does not take a property whose name only ends the same way', () => {
    expect(extractBodyDeclaration(body('x-font-size-adjust: 1;'), 'font-size-adjust')).toBeNull()
  })
})

describe('checkBodyReset', () => {
  const full = body(
    'font-size-adjust: cap-height 0.7; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;',
  )

  it('passes when both sources declare the same values in body', () => {
    expect(checkBodyReset(full, full)).toEqual([])
  })

  it('fails when a value drifts', () => {
    const drifted = full.replace('antialiased', 'auto')
    expect(checkBodyReset(full, drifted).join('\n')).toMatch(/-webkit-font-smoothing/)
  })

  it('fails when a declaration moves out of body', () => {
    const moved = `body { margin: 0; } .foo { font-size-adjust: cap-height 0.7; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }`
    expect(checkBodyReset(full, moved)).toHaveLength(3)
  })

  it('fails when a declaration is commented out', () => {
    const commented = full.replace(
      '-moz-osx-font-smoothing: grayscale;',
      '/* -moz-osx-font-smoothing: grayscale; */',
    )
    expect(checkBodyReset(full, commented).join('\n')).toMatch(/-moz-osx-font-smoothing/)
  })
})

describe('check-body-reset-sync CLI', () => {
  const script = resolve('scripts/check-body-reset-sync.mjs')
  const run = (reset: string, globals: string) => {
    const dir = mkdtempSync(join(tmpdir(), 'body-reset-'))
    mkdirSync(join(dir, 'src/styles'), { recursive: true })
    writeFileSync(join(dir, 'src/styles/reset.css'), reset)
    writeFileSync(join(dir, 'src/styles/globals.css'), globals)
    try {
      execFileSync('node', [script], { cwd: dir, stdio: 'pipe' })
      return 0
    } catch (e) {
      return (e as { status: number }).status
    }
  }
  const ok = body(
    'font-size-adjust: cap-height 0.7; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;',
  )

  it('exits 0 when the files agree', () => {
    expect(run(ok, ok)).toBe(0)
  })

  it('exits 1 when a declaration is commented out in one file', () => {
    expect(
      run(
        ok,
        ok.replace(
          '-webkit-font-smoothing: antialiased;',
          '/* -webkit-font-smoothing: antialiased; */',
        ),
      ),
    ).toBe(1)
  })
})
