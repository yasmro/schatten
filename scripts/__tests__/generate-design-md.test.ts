import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { collectVars, generateDesignMd, resolveValue, toYaml } from '../generate-design-md.mjs'

// Unit tests for the helpers behind DESIGN.md. The CI `check:design-md` gate
// diffs the whole generated file against the committed one; these pin the
// pieces whose failure would print a wrong value rather than fail loudly.

describe('resolveValue', () => {
  const scope = new Map([
    ['--sumi-900', 'oklch(0.18 0.01 250)'],
    ['--ink-black', 'var(--sumi-900)'],
    ['--color-foreground', 'var(--ink-black)'],
  ])

  it('follows a var() chain to the literal', () => {
    expect(resolveValue('var(--color-foreground)', scope)).toBe('oklch(0.18 0.01 250)')
  })

  it('uses the fallback when the name is not declared', () => {
    expect(resolveValue('var(--missing, 200ms)', scope)).toBe('200ms')
  })

  it('throws on an undeclared name without a fallback', () => {
    expect(() => resolveValue('var(--typo)', scope)).toThrow('--typo')
  })
})

describe('collectVars', () => {
  it('reads custom properties of the matching rule only', () => {
    const css = ':root { --a: 1; color: red; } .dark { --a: 2; }'
    const vars = collectVars(css, (n) => n.type === 'rule' && n.selector === '.dark')
    expect([...vars]).toEqual([['--a', '2']])
  })
})

describe('toYaml', () => {
  it('keeps Map order, quoting integer-like keys and strings', () => {
    const scale = new Map([
      ['0', '0px'],
      ['px', '1px'],
      ['0-5', '0.125rem'],
    ])
    expect(toYaml({ spacing: scale })).toBe(
      'spacing:\n  "0": "0px"\n  px: "1px"\n  "0-5": "0.125rem"',
    )
  })

  it('writes numbers bare', () => {
    expect(toYaml({ fontWeight: 600 })).toBe('fontWeight: 600')
  })
})

describe('generateDesignMd', () => {
  const output = generateDesignMd()

  it('matches the committed DESIGN.md', () => {
    expect(output).toBe(readFileSync(resolve(process.cwd(), 'DESIGN.md'), 'utf8'))
  })

  it('starts with front matter, as the format requires', () => {
    expect(output.startsWith('---\nversion: "alpha"\n')).toBe(true)
  })

  it('leaves no unresolved var() in the tokens', () => {
    const frontMatter = output.split('\n---\n')[0]
    expect(frontMatter).not.toContain('var(')
  })
})
