import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  collectVars,
  extractCvaAxes,
  generateDesignMd,
  resolveValue,
  toYaml,
} from '../generate-design-md.mjs'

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

describe('extractCvaAxes', () => {
  const source = `
    import { cva } from 'class-variance-authority'
    export const demoVariants = cva('st-demo', {
      variants: {
        variant: { primary: 'st-demo--primary', 'ghost-2': 'st-demo--ghost' },
        size: { sm: 'st-demo--sm', md: 'st-demo--md' },
      },
      defaultVariants: { variant: 'primary', size: 'md' },
    })
    export const plainVariants = cva('st-plain')
  `

  it('reads each axis with its values and default', () => {
    expect(extractCvaAxes(source)[0]).toEqual({
      exportName: 'demoVariants',
      base: 'st-demo',
      axes: [
        { axis: 'variant', values: ['primary', 'ghost-2'], default: 'primary' },
        { axis: 'size', values: ['sm', 'md'], default: 'md' },
      ],
    })
  })

  it('reports a cva() without axes as a block with no axes', () => {
    expect(extractCvaAxes(source)[1]).toEqual({
      exportName: 'plainVariants',
      base: 'st-plain',
      axes: [],
    })
  })
})

// The prose in docs/design-md/body.md states contracts the code owns. If one
// side moves, these fail before an AI reads a stale rule.
describe('DESIGN.md claims that the code owns', () => {
  const output = generateDesignMd()
  const src = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8')

  it('lists every Button variant and size from buttonVariants()', () => {
    const [button] = extractCvaAxes(src('src/variants/button.ts'))
    for (const { axis, values } of button.axes) {
      const row = output
        .split('\n')
        .find((l) => l.startsWith('| `Button` |') && l.includes(`\`${axis}\``))
      expect(row, `Button ${axis} row`).toBeDefined()
      for (const v of values) expect(row).toContain(`\`${v}\``)
    }
  })

  it('has a table row for every CVA file with axes', () => {
    for (const file of ['avatar', 'badge', 'callout', 'card', 'text', 'toast', 'fieldset']) {
      const hasAxes = extractCvaAxes(src(`src/variants/${file}.ts`)).some((b) => b.axes.length > 0)
      const name = file === 'fieldset' ? 'FieldSet' : file[0].toUpperCase() + file.slice(1)
      expect(output.includes(`| \`${name}\` |`), name).toBe(hasAxes)
    }
  })

  it('names the localStorage key that ThemeProvider and the FOUC snippet use', () => {
    expect(output).toContain("localStorage['schatten-theme']")
    expect(src('src/providers/ThemeProvider/ThemeProvider.tsx')).toContain(
      "DEFAULT_STORAGE_KEY = 'schatten-theme'",
    )
    expect(src('src/theme-init.ts')).toContain("buildThemeInitScript('schatten-theme')")
  })

  it('names only APIs that exist', () => {
    const lv1 = src('src/components/lv1/index.ts')
    const lv2 = src('src/components/lv2/index.ts')
    for (const name of [
      'Field',
      'FieldSet',
      'Input',
      'Dialog',
      'Toaster',
      'toast',
      'buttonVariants',
    ]) {
      expect(lv1 + src('src/variants/index.ts'), name).toContain(name)
    }
    expect(lv2).toContain('ConfirmDialog')
    expect(src('src/providers/index.ts') + src('src/providers/ThemeProvider/index.ts')).toContain(
      'ThemeInitScript',
    )
    expect(src('src/components/lv1/Dialog/Dialog.tsx')).not.toContain('DialogTrigger')
    expect(src('src/components/lv1/Toast/Toast.tsx')).toContain('loading:')
  })

  it('does not teach a variant the code does not have', () => {
    const [button] = extractCvaAxes(src('src/variants/button.ts'))
    const variants = button.axes.find((a) => a.axis === 'variant')?.values ?? []
    expect(variants).not.toContain('success')
    expect(variants).not.toContain('outline')
  })
})
