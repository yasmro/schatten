import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * The per-component route (#674).
 *
 * A consumer who skips `schatten.css` imports `core/tokens` +
 * `themes/default` + `css/<slug>` (README, "Optimized — per-component CSS").
 * Those two token subpaths are copied into `dist/` verbatim
 * (`scripts/copy-css-assets.mjs`), so no build step strips Tailwind syntax
 * from them — and a browser silently drops an `@theme` block. That is how
 * `themes/default/fonts.css` shipped a Tailwind `@theme` and the route
 * defined no font stacks at all, while every gate stayed green.
 *
 * This test follows each exported token entry through its `@import`s, the
 * way a browser does, and checks what the route actually declares.
 */

const ROOT = process.cwd()
const pkg = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf8')) as {
  exports: Record<string, unknown>
}

/** `./dist/core/tokens/index.css` → `src/core/tokens/index.css` (copied verbatim). */
const sourceOf = (distPath: string) => resolve(ROOT, distPath.replace(/^\.\/dist\//, 'src/'))

const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')

/** Every file reached from `entry` through relative `@import`s, in order. */
function importChain(entry: string, seen = new Set<string>()): string[] {
  if (seen.has(entry)) return []
  seen.add(entry)
  const css = stripComments(readFileSync(entry, 'utf8'))
  const imports = [...css.matchAll(/@import\s+["'](\.[^"']+)["']\s*;/g)].map((match) =>
    resolve(dirname(entry), match[1] as string),
  )
  return [entry, ...imports.flatMap((file) => importChain(file, seen))]
}

const TOKEN_ENTRIES = ['./core/tokens', './themes/default'] as const

const routeFiles = TOKEN_ENTRIES.flatMap((key) => importChain(sourceOf(pkg.exports[key] as string)))
const routeCss = routeFiles.map((file) => stripComments(readFileSync(file, 'utf8'))).join('\n')

/** The value of the last `--name:` declaration in `css`. */
function declared(css: string, name: string): string | undefined {
  const values = [...css.matchAll(new RegExp(`${name}\\s*:\\s*([^;]+);`, 'g'))]
  return values.at(-1)?.[1]?.trim()
}

const registrarCss = stripComments(
  readFileSync(resolve(ROOT, 'src/styles/public-tokens.css'), 'utf8'),
)

describe('per-component route (core/tokens + themes/default)', () => {
  it('follows the exported entries into their imported files', () => {
    const relative = routeFiles.map((file) => file.slice(ROOT.length + 1))
    expect(relative).toContain('src/core/tokens/primitives.css')
    expect(relative).toContain('src/themes/default/colors.css')
    expect(relative).toContain('src/themes/default/fonts.css')
  })

  it('ships no Tailwind build-time syntax, which a browser would drop', () => {
    for (const file of routeFiles) {
      const css = stripComments(readFileSync(file, 'utf8'))
      expect(css, file).not.toContain('@theme')
      expect(css, file).not.toContain('@apply')
      expect(css, file).not.toContain('@custom-variant')
      expect(css, file).not.toContain('--theme(')
    }
  })

  for (const name of ['--font-sans', '--font-serif', '--font-mono']) {
    it(`declares ${name} with the same brand stack as schatten.css`, () => {
      expect(declared(routeCss, name)).toBeDefined()
      expect(declared(routeCss, name)).toBe(declared(registrarCss, name))
    })
  }
})
