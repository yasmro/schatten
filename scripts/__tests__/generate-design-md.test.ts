import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'
import {
  collectVars,
  extractCvaAxes,
  generateDesignMd,
  ownerLabel,
  resolveValue,
  SPACING_STEPS,
  toYaml,
  VARIANT_OWNERS,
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

describe('extractCvaAxes reads numeric keys and spacingClasses()', () => {
  it('reads a numeric literal key as its text', () => {
    const src = "export const aVariants = cva('st-a', { variants: { gap: { 0: 'a', 4: 'b' } } })"
    expect(extractCvaAxes(src)[0].axes[0].values).toEqual(['0', '4'])
  })

  it('expands spacingClasses() to one value per spacing step', () => {
    const src =
      "export const aVariants = cva('st-a', { variants: { gap: spacingClasses('st-a--gap') } })"
    expect(extractCvaAxes(src)[0].axes[0].values).toEqual(SPACING_STEPS.map(String))
  })

  it('keeps SPACING_STEPS equal to the keys spacingClasses() returns', () => {
    const layout = readFileSync(resolve(__dirname, '../../src/variants/layout.ts'), 'utf8')
    const body = layout.slice(layout.indexOf('export function spacingClasses'))
    const keys = [...body.matchAll(/^\s+(\d+):/gm)].map((m) => Number(m[1]))
    expect(keys).toEqual(SPACING_STEPS)
  })
})

describe('extractCvaAxes refuses what it cannot read', () => {
  it('throws on a base class that is not a string literal', () => {
    expect(() =>
      extractCvaAxes("export const cardVariants = cva(['st-card'], { variants: {} })"),
    ).toThrow('cardVariants')
  })

  it('throws on a spread inside variants', () => {
    const src =
      'export const aVariants = cva("st-a", { variants: { ...shared, size: { sm: "x" } } })'
    expect(() => extractCvaAxes(src)).toThrow('aVariants')
  })

  it('throws on a spread inside an axis', () => {
    const src =
      'export const aVariants = cva("st-a", { variants: { size: { ...sizes, sm: "x" } } })'
    expect(() => extractCvaAxes(src)).toThrow('spread')
  })

  it('throws when the declaration count and the read count differ', () => {
    const src = "/*\nexport const ghost = cva('st-ghost')\n*/\nexport const aVariants = cva('st-a')"
    expect(() => extractCvaAxes(src)).toThrow('found 2')
  })
})

const root = process.cwd()
const read = (path: string) => readFileSync(resolve(root, path), 'utf8')
const variantFiles = readdirSync(resolve(root, 'src/variants')).filter(
  (f) => f.endsWith('.ts') && f !== 'index.ts',
)
/** Every `export const x = cva(` found by a regex, independent of extractCvaAxes. */
const declaredCva = variantFiles.flatMap((file) =>
  [...read(`src/variants/${file}`).matchAll(/^export const (\w+)\s*=\s*cva\(/gm)].map((m) => ({
    file,
    exportName: m[1],
  })),
)

describe('the variant table and the components', () => {
  const output = generateDesignMd()

  it('reads every cva() in src/variants/ that the regex finds', () => {
    const read1 = variantFiles.flatMap((f) =>
      extractCvaAxes(read(`src/variants/${f}`)).map((b) => b.exportName),
    )
    expect(read1.sort()).toEqual(declaredCva.map((d) => d.exportName).sort())
  })

  it('has an owner entry for every cva() with axes, and none for a missing one', () => {
    const withAxes = variantFiles.flatMap((f) =>
      extractCvaAxes(read(`src/variants/${f}`))
        .filter((b) => b.axes.length > 0)
        .map((b) => b.exportName),
    )
    expect(Object.keys(VARIANT_OWNERS).sort()).toEqual(withAxes.sort())
  })

  it('has a table row for every axis of every owned cva()', () => {
    for (const file of variantFiles) {
      for (const { exportName, axes } of extractCvaAxes(read(`src/variants/${file}`))) {
        const owner = VARIANT_OWNERS[exportName]
        if (!owner) continue
        for (const { axis } of axes) {
          expect(output, `${ownerLabel(owner)} ${axis}`).toContain(`| \`${ownerLabel(owner)}\` | `)
          expect(
            output
              .split('\n')
              .some(
                (l) =>
                  l.startsWith(`| \`${ownerLabel(owner)}\` |`) && l.includes(`| \`${axis}\` |`),
              ),
            `${ownerLabel(owner)} ${axis}`,
          ).toBe(true)
        }
      }
    }
  })

  it('names, for each owner, parts that the component exports and that call that cva()', () => {
    for (const [exportName, owner] of Object.entries(VARIANT_OWNERS)) {
      if (!owner) continue
      const dir = resolve(root, 'src/components', owner.level, owner.component)
      const files = readdirSync(dir).filter((f) => /^[A-Za-z]+\.tsx$/.test(f))
      const source = files.map((f) => readFileSync(resolve(dir, f), 'utf8')).join('\n')
      expect(source, `${owner.component} calls ${exportName}()`).toContain(`${exportName}(`)
      for (const part of owner.parts) {
        const exported = new RegExp(
          `export (?:const|function) ${part}\\b|export \\{[^}]*\\b${part}\\b[^}]*\\}`,
        ).test(source)
        expect(exported, `${owner.component} exports ${part}`).toBe(true)
      }
    }
  })

  it('does not teach a variant the code does not have', () => {
    const [button] = extractCvaAxes(read('src/variants/button.ts'))
    const variants = button.axes.find((a) => a.axis === 'variant')?.values ?? []
    expect(variants).not.toContain('success')
    expect(variants).not.toContain('outline')
  })

  it('names the localStorage key that ThemeProvider and the FOUC snippet use', () => {
    expect(output).toContain("localStorage['schatten-theme']")
    expect(read('src/providers/ThemeProvider/ThemeProvider.tsx')).toContain(
      "DEFAULT_STORAGE_KEY = 'schatten-theme'",
    )
    expect(read('src/theme-init.ts')).toContain("buildThemeInitScript('schatten-theme')")
  })
})

/** Compile virtual `.tsx` files against the package's own source; return the errors. */
function typeErrors(files: { name: string; text: string }[]): string[] {
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES2022,
    lib: ['lib.es2022.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    esModuleInterop: true,
    types: [],
    baseUrl: root,
    paths: {
      '@yasmro/schatten/components/lv1': ['src/components/lv1/index.ts'],
      '@yasmro/schatten/components/lv2': ['src/components/lv2/index.ts'],
      '@yasmro/schatten/providers': ['src/providers/index.ts'],
      '@yasmro/schatten/variants': ['src/variants/index.ts'],
    },
  }
  const host = ts.createCompilerHost(options)
  const realRead = host.readFile.bind(host)
  const realExists = host.fileExists.bind(host)
  const virtual = new Map(files.map((f) => [f.name, f.text]))
  host.readFile = (f) => virtual.get(f) ?? realRead(f)
  host.fileExists = (f) => virtual.has(f) || realExists(f)
  const sourceFile = host.getSourceFile.bind(host)
  host.getSourceFile = (f, lang, onError, shouldCreate) =>
    virtual.has(f)
      ? ts.createSourceFile(f, virtual.get(f) as string, lang)
      : sourceFile(f, lang, onError, shouldCreate)
  const program = ts.createProgram(
    files.map((f) => f.name),
    options,
    host,
  )
  return files.flatMap((f) =>
    ts.getPreEmitDiagnostics(program, program.getSourceFile(f.name)).map((d) => {
      const msg = ts.flattenDiagnosticMessageText(d.messageText, '\n')
      const line =
        d.file && d.start !== undefined ? d.file.getLineAndCharacterOfPosition(d.start).line + 1 : 0
      return `${f.name.split('/').pop()}:${line} TS${d.code} ${msg}`
    }),
  )
}

// The recipes are the part of DESIGN.md an AI copies. Each `tsx` block is
// compiled against the package's own source, with the `@yasmro/schatten/*`
// entry points mapped to src/, so a renamed prop or a removed export fails here.
describe('the code blocks in body.md compile', () => {
  const body = read('docs/design-md/body.md')
  const blocks = [...body.matchAll(/```tsx\n([\s\S]*?)```/g)].map((m) => m[1])

  const prelude = [
    'declare const error: string',
    'declare const open: boolean',
    'declare function setOpen(v: boolean): void',
    'declare function deleteProject(): Promise<void>',
    'declare function save(): Promise<void>',
    "declare function App(): import('react').JSX.Element",
  ].join('\n')

  it('has recipe blocks to check', () => {
    expect(blocks.length).toBeGreaterThanOrEqual(5)
  })

  it('type-checks every tsx block', { timeout: 120_000 }, () => {
    const dir = resolve(root, '.tmp-design-md-blocks')
    const files = blocks.map((b, i) => ({
      name: resolve(dir, `block-${i}.tsx`),
      text: `${prelude}\n${b}\nexport {}\n`,
    }))
    expect(typeErrors(files)).toEqual([])
  })
})

// The first column of the variant table says which part takes the prop. Each
// row is compiled: the part's props must accept every listed value for that
// prop and reject a value that is not listed, so a wrong part (the root
// `Select` for `size`, `DropdownMenuSubTrigger` for `variant`) fails here.
describe('the variant table names the part that takes each prop', () => {
  const output = generateDesignMd()
  const rows = output
    .split('\n')
    .filter((l) => /^\| `[^`]+` \| `\.st-/.test(l))
    .map((l) => l.split('|').map((c) => c.trim()))
    .map(([, label, , prop, values]) => ({
      parts: label.replaceAll('`', '').split(', '),
      prop: prop.replaceAll('`', ''),
      values: values.split(', ').map((v) => v.replace(' (default)', '').replaceAll('`', '')),
    }))
  const levelOf = (part: string) => {
    const owner = Object.values(VARIANT_OWNERS).find((o) => o?.parts.includes(part))
    return owner?.level === 'lv2' ? 'L2' : 'L1'
  }
  const propsOf = (part: string) =>
    part === 'toast()'
      ? 'Parameters<typeof L1.toast>[0]'
      : `import('react').ComponentProps<typeof ${levelOf(part)}.${part}>`
  const literal = (v: string) =>
    v === 'true' || v === 'false' || /^\d+$/.test(v) ? v : JSON.stringify(v)

  const header = [
    "import * as L1 from '@yasmro/schatten/components/lv1'",
    "import * as L2 from '@yasmro/schatten/components/lv2'",
  ]

  it('reads rows from the generated table', () => {
    expect(rows.length).toBeGreaterThan(30)
  })

  it('accepts every listed value and rejects an unlisted one', { timeout: 120_000 }, () => {
    const lines = [...header]
    rows.forEach((row, i) => {
      for (const part of row.parts) {
        lines.push(`type P${i}_${part.replace(/\W/g, '')} = ${propsOf(part)}`)
        const t = `P${i}_${part.replace(/\W/g, '')}`
        row.values.forEach((v, j) => {
          lines.push(
            `export const ok${i}_${j}_${part.replace(/\W/g, '')}: ${t}['${row.prop}'] = ${literal(v)}`,
          )
        })
        lines.push('// @ts-expect-error a value that is not in the table')
        lines.push(
          `export const bad${i}_${part.replace(/\W/g, '')}: ${t}['${row.prop}'] = '__not_listed__'`,
        )
      }
    })
    const dir = resolve(root, '.tmp-design-md-blocks')
    expect(typeErrors([{ name: resolve(dir, 'owners.tsx'), text: lines.join('\n') }])).toEqual([])
  })

  it('does not accept the prop on a part that does not take it', { timeout: 120_000 }, () => {
    const wrong: [part: string, prop: string][] = [
      ['Select', 'size'],
      ['Combobox', 'size'],
      ['DropdownMenuSubTrigger', 'variant'],
      ['DropdownMenuLabel', 'variant'],
      ['Dialog', 'variant'],
    ]
    const lines = [...header]
    wrong.forEach(([part, prop], i) => {
      lines.push('// @ts-expect-error this part has no such prop')
      lines.push(`export type W${i} = ${propsOf(part)}['${prop}']`)
    })
    const dir = resolve(root, '.tmp-design-md-blocks')
    expect(typeErrors([{ name: resolve(dir, 'wrong.tsx'), text: lines.join('\n') }])).toEqual([])
  })
})
