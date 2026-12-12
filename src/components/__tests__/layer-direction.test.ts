/// <reference types="vite/client" />
import { readFileSync } from 'node:fs'
import { dirname, posix, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as ts from 'typescript'
import { describe, expect, it } from 'vitest'

/*
 * Layer direction between lv1 and lv2.
 *
 * Contract: component-architecture.md §6 "Dependency direction — strictly
 * one-way". A layer may only depend on layers below it, so:
 *
 *   1. lv1 never imports from lv2. An lv1 that needs an lv2 is misclassified.
 *   2. lv1 and lv2 never reach a lower layer through a barrel
 *      ("barrel-export laundering"). The barrels are `components/lv1/index`,
 *      `components/lv2/index`, `components/index`, and the package root
 *      `src/index`. They re-export lv2 as well, so importing one from lv1
 *      pulls lv2 in by the back door, and a cycle can form without any
 *      import that names lv2. A component imports a sibling by its own
 *      directory (`../Button`) instead.
 *
 * No other gate sees this. TypeScript and Biome accept both imports, the
 * build bundles them without complaint, and Storybook and the unit tests run
 * from source where a cycle through a barrel often resolves by luck. The
 * `noRestrictedImports` override in biome.json covers `core` / `variants` /
 * `themes` only, not `components`. Reviewers are the only other line of
 * defense, and a barrel import looks like any other import in a diff.
 *
 * Sources are read as TEXT (never imported) and walked through the
 * TypeScript AST, the same approach as `no-tailwind-in-component-jsx.test.ts`
 * and `src/runtime-dependencies.test.ts`. Every specifier a file can load is
 * collected: `import`, `export … from`, `import()`, `import('x').T` types,
 * and `require()`. A relative specifier is resolved against the importing
 * file, so `../../lv2/Foo` and `../../../components/lv2/Foo` are both seen.
 * A bare specifier (a package) is flagged when one of its path segments is
 * `lv2` or when it names a barrel, which catches a self-import such as
 * `@yasmro/schatten/components/lv2`.
 *
 * Test and story files are scanned too: they sit in the same directories,
 * and a story that imports a barrel hides the same cycle.
 */

const here = dirname(fileURLToPath(import.meta.url))

const sourcePaths = Object.keys(
  import.meta.glob(['../lv1/**/*.{ts,tsx}', '../lv2/**/*.{ts,tsx}']),
).filter((path) => !path.endsWith('.d.ts'))

/** Barrels, as paths under `src/` without extension. */
const BARRELS = new Set(['', 'components', 'components/lv1', 'components/lv2'])

/**
 * Barrels named by a bare specifier: the package itself (`@yasmro/schatten`,
 * `@yasmro/schatten/components/lv2`) and the `@/` alias for `src/`
 * (`tsconfig.json`: `@/*` → `src/*`). Other packages are not matched, so
 * `some-lib/components` is not a violation.
 */
const BARE_BARREL = /^(?:@yasmro\/schatten|@)(?:\/components(?:\/lv[12])?)?$/

interface Violation {
  rule: 'lv1-imports-lv2' | 'barrel-laundering'
  specifier: string
}

function specifiersOf(source: string): string[] {
  const file = ts.createSourceFile(
    'source',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const specifiers: string[] = []
  const visit = (node: ts.Node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      specifiers.push(node.moduleSpecifier.text)
    } else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument) &&
      ts.isStringLiteral(node.argument.literal)
    ) {
      specifiers.push(node.argument.literal.text)
    } else if (
      ts.isCallExpression(node) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) && node.expression.text === 'require')) &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      specifiers.push(node.arguments[0].text)
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return specifiers
}

/**
 * `fileUnderSrc` is the importing file's path under `src/`
 * (`components/lv1/Dialog/Dialog.tsx`).
 */
function findViolations(fileUnderSrc: string, source: string): Violation[] {
  const inLv1 = fileUnderSrc.startsWith('components/lv1/')
  const violations: Violation[] = []

  for (const specifier of specifiersOf(source)) {
    const isRelative = specifier.startsWith('.')
    // A relative specifier becomes a path under src/; a bare one is matched as written.
    const target = isRelative
      ? posix.normalize(posix.join(posix.dirname(fileUnderSrc), specifier))
      : specifier
    const trimmed = target.replace(/\/index(\.[tj]sx?)?$/, '').replace(/\.[tj]sx?$/, '')
    const normalized = trimmed === '.' ? '' : trimmed.replace(/\/$/, '')
    const segments = normalized.split('/')

    const isBarrel = isRelative ? BARRELS.has(normalized) : BARE_BARREL.test(normalized)
    if (isBarrel) violations.push({ rule: 'barrel-laundering', specifier })
    if (inLv1 && segments.includes('lv2')) violations.push({ rule: 'lv1-imports-lv2', specifier })
  }
  return violations
}

describe('layer direction (component-architecture.md §6)', () => {
  it('finds the lv1 and lv2 sources', () => {
    expect(sourcePaths).toContain('../lv1/Dialog/Dialog.tsx')
    expect(sourcePaths.some((path) => path.startsWith('../lv2/'))).toBe(true)
  })

  it.each(sourcePaths)('%s imports no higher layer and no barrel', (path) => {
    const source = readFileSync(resolve(here, path), 'utf8')
    const fileUnderSrc = posix.join('components', path.replace(/^\.\.\//, ''))
    const found = findViolations(fileUnderSrc, source).map(
      (v) => `${fileUnderSrc} imports '${v.specifier}' (${v.rule})`,
    )
    expect(found).toEqual([])
  })

  describe('the detector', () => {
    const lv1 = 'components/lv1/Dialog/Dialog.tsx'
    const lv2 = 'components/lv2/DatePicker/DatePicker.tsx'

    it('flags an lv1 import of an lv2 component', () => {
      expect(findViolations(lv1, `import { EmptyState } from '../../lv2/EmptyState'`)).toEqual([
        { rule: 'lv1-imports-lv2', specifier: '../../lv2/EmptyState' },
      ])
    })

    it('flags an lv1 import of lv2 spelled through components/', () => {
      const source = `import { X } from '../../../components/lv2/EmptyState/EmptyState'`
      expect(findViolations(lv1, source).map((v) => v.rule)).toEqual(['lv1-imports-lv2'])
    })

    it('flags lv2 reached by dynamic import, re-export, and type import', () => {
      const source = [
        `const a = import('../../lv2/A')`,
        `export * from '../../lv2/B'`,
        `type C = import('../../lv2/C').C`,
      ].join('\n')
      expect(findViolations(lv1, source)).toHaveLength(3)
    })

    it('flags the lv1 barrel imported from lv2', () => {
      expect(findViolations(lv2, `import { Button } from '../../lv1'`)).toEqual([
        { rule: 'barrel-laundering', specifier: '../../lv1' },
      ])
      expect(findViolations(lv2, `import { Button } from '../../lv1/index'`)).toHaveLength(1)
    })

    it('flags the lv1 barrel and the components barrel imported from lv1', () => {
      expect(findViolations(lv1, `import { Button } from '..'`)).toHaveLength(1)
      expect(findViolations(lv1, `import { Button } from '../../index'`)).toHaveLength(1)
      expect(findViolations(lv1, `import { X } from '../../..'`)).toHaveLength(1)
    })

    it('flags a self-import of a package barrel', () => {
      expect(
        findViolations(lv1, `import { X } from '@yasmro/schatten/components/lv2'`),
      ).toHaveLength(2)
    })

    it('flags the @/ alias of the barrels and of lv2', () => {
      expect(findViolations(lv2, `import { X } from '@/components'`)).toHaveLength(1)
      expect(findViolations(lv2, `import { X } from '@/components/lv1'`)).toHaveLength(1)
      expect(findViolations(lv2, `import { X } from '@/components/lv2'`)).toHaveLength(1)
      expect(
        findViolations(lv1, `import { X } from '@/components/lv2'`).map((v) => v.rule),
      ).toEqual(['barrel-laundering', 'lv1-imports-lv2'])
    })

    it('flags the package root as a barrel', () => {
      expect(findViolations(lv1, `import { X } from '@yasmro/schatten'`)).toHaveLength(1)
    })

    it('does not flag another package whose path ends in components', () => {
      expect(findViolations(lv1, `import { X } from 'some-lib/components'`)).toEqual([])
      expect(findViolations(lv1, `import { X } from '@radix-ui/x/components'`)).toEqual([])
      expect(findViolations(lv2, `import { X } from 'some-lib/components/lv1'`)).toEqual([])
    })

    it('allows a sibling lv1 by directory, and lv2 importing lv1 by directory', () => {
      expect(findViolations(lv1, `import { Button } from '../Button'`)).toEqual([])
      expect(findViolations(lv2, `import { Button } from '../../lv1/Button'`)).toEqual([])
      expect(findViolations(lv2, `import { cn } from '../../../lib/utils'`)).toEqual([])
    })
  })
})
