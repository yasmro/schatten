#!/usr/bin/env node
// Generate `DESIGN.md` — Schatten described in Google's DESIGN.md format
// (https://github.com/google-labs-code/design.md, spec version `alpha`), for
// AI coding agents working in a project that consumes Schatten.
//
// The file has two parts, and only one is hand-written:
//
//   - YAML front matter (generated here): colors / typography / rounded /
//     spacing / motion, resolved to literal values from the token CSS under
//     src/core/tokens/, src/themes/default/fonts.css, and the (variant ×
//     size) rules in src/components/lv1/Text/Text.css. Nothing is copied by
//     hand, so a token change cannot leave DESIGN.md behind — `--check`
//     fails CI until `pnpm update:design-md` is run.
//   - Markdown body (hand-written): docs/design-md/body.md. The component
//     list in it is generated from src/components/lv{1,2}/ at the
//     `<!-- generated:components -->` marker, and the variant / size table
//     from the `cva()` definitions in src/variants/ at
//     `<!-- generated:variants -->`.
//
// Only the default theme's Light and Dark modes are emitted. The seasonal
// Specials swap the `--color-theme-*` ramp at runtime; the format has no
// theme-switching concept, so the body describes them instead of listing
// eight more copies of every token.
//
// Usage:
//   node scripts/generate-design-md.mjs           # write DESIGN.md
//   node scripts/generate-design-md.mjs --check   # exit 1 when DESIGN.md is stale

import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import postcss from 'postcss'
import ts from 'typescript'
import { isCliEntry } from './is-cli-entry.mjs'

const ROOT = process.cwd()
const read = (path) => readFileSync(resolve(ROOT, path), 'utf8')

/* ------------------------------------------------------------------ */
/* CSS → custom-property maps                                          */
/* ------------------------------------------------------------------ */

/**
 * Custom properties declared directly inside rules (or at-rules such as
 * `@theme`) whose selector / name matches `match`.
 *
 * @param {string} css
 * @param {(node: import('postcss').Rule | import('postcss').AtRule) => boolean} match
 * @returns {Map<string, string>}
 */
export function collectVars(css, match) {
  const vars = new Map()
  postcss.parse(css).walk((node) => {
    if ((node.type === 'rule' || node.type === 'atrule') && match(node)) {
      for (const child of node.nodes ?? []) {
        if (child.type === 'decl' && child.prop.startsWith('--')) vars.set(child.prop, child.value.trim())
      }
    }
  })
  return vars
}

const rootRule = (node) => node.type === 'rule' && node.selector === ':root'

/**
 * Follow every `var(--x[, fallback])` to a literal. A name missing from the
 * scope falls back to its fallback, or throws when there is none — a broken
 * reference must fail the build, not print `var(--typo)` into DESIGN.md.
 *
 * @param {string} value
 * @param {Map<string, string>} scope
 * @param {number} [depth]
 * @returns {string}
 */
export function resolveValue(value, scope, depth = 0) {
  if (depth > 20) throw new Error(`var() chain too deep: ${value}`)
  const VAR = /var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))*[^()]*))?\)/
  let out = value
  for (let m = out.match(VAR); m; m = out.match(VAR)) {
    const [whole, name, fallback] = m
    let replacement
    if (scope.has(name)) replacement = resolveValue(scope.get(name), scope, depth + 1)
    else if (fallback !== undefined) replacement = resolveValue(fallback.trim(), scope, depth + 1)
    else throw new Error(`unresolved custom property: ${name}`)
    out = out.replace(whole, replacement)
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Token groups                                                        */
/* ------------------------------------------------------------------ */

/** `0` → `0px`: the format's Dimension requires a unit. */
const dimension = (v) => (v === '0' ? '0px' : v)

/**
 * Semantic colours per mode. A token whose Light and Dark values match is
 * mode-agnostic and goes to the top level; the rest go under `light` /
 * `dark` (the format's recommended theme-mode groups).
 */
function buildColors(scope, darkScope) {
  // Declaration order of semantic.css, which groups related tokens.
  const names = [...scope.keys()].filter((n) => n.startsWith('--color-'))
  const shared = {}
  const light = {}
  const dark = {}
  for (const name of names) {
    const key = name.slice('--color-'.length)
    const l = resolveValue(`var(${name})`, scope)
    const d = resolveValue(`var(${name})`, darkScope)
    if (l === d) shared[key] = l
    else {
      light[key] = l
      dark[key] = d
    }
  }
  return { ...shared, light, dark }
}

/** Typography levels from the `.st-text--{variant}.st-text--{size}` rules. */
function buildTypography(textCss, scope) {
  // The named faces of the stack, without the system fallback behind the
  // `var(--font-sans-fallback)` at its end.
  const families = scope
    .get('--font-sans')
    .split(',')
    .map((f) => f.trim())
    .filter((f) => /^["']/.test(f))
    .map((f) => f.slice(1, -1))
  const fontFamily = families.join(', ')
  /** @type {Record<string, Record<string, string | number>>} */
  const levels = {}
  const RE = /^\.st-text--(body|label|heading)\.st-text--(xs|sm|md|lg|xl|2xl)$/
  postcss.parse(textCss).walkRules((rule) => {
    const m = rule.selector.match(RE)
    if (!m) return
    const level = { fontFamily }
    rule.walkDecls((decl) => {
      const v = resolveValue(decl.value, scope)
      if (decl.prop === 'font-size') level.fontSize = v
      if (decl.prop === 'font-weight') level.fontWeight = Number(v)
      if (decl.prop === 'line-height') level.lineHeight = Number(v)
    })
    levels[`${m[1]}-${m[2]}`] = level
  })
  if (Object.keys(levels).length === 0) throw new Error('no (variant × size) rules found in Text.css')
  return levels
}

/** `--<prefix>-<key>` declarations of one token file, resolved, in source order. */
// A Map, not an object: an object would move the integer-like keys (`0`,
// `1`, …) ahead of `px` / `0-5` and lose the source order.
function buildScale(tokens, prefix, scope) {
  const out = new Map()
  for (const name of tokens.keys()) {
    if (!name.startsWith(prefix)) continue
    out.set(name.slice(prefix.length), dimension(resolveValue(`var(${name})`, scope)))
  }
  return out
}

/**
 * Motion tokens. The enter/exit tiers pair a duration with the easing the
 * component CSS uses for that direction (`--motion-ease-enter` /
 * `--motion-ease-exit`, css-api.md "Motion"); the rest are durations only.
 */
function buildMotion(scope) {
  const v = (name) => resolveValue(`var(${name})`, scope)
  const enter = v('--motion-ease-enter')
  const exit = v('--motion-ease-exit')
  return {
    quick: { duration: v('--motion-quick') },
    base: { duration: v('--motion-base') },
    expressive: { duration: v('--motion-expressive') },
    feedback: { duration: v('--motion-feedback') },
    'overlay-enter': { duration: v('--motion-overlay-enter'), timingFunction: enter },
    'overlay-exit': { duration: v('--motion-overlay-exit'), timingFunction: exit },
    'popover-enter': { duration: v('--motion-popover-enter'), timingFunction: enter },
    'popover-exit': { duration: v('--motion-popover-exit'), timingFunction: exit },
  }
}

/* ------------------------------------------------------------------ */
/* YAML                                                                */
/* ------------------------------------------------------------------ */

/** Minimal YAML emitter for nested string / number maps (objects or Maps). */
export function toYaml(value, indent = 0) {
  const pad = ' '.repeat(indent)
  const entries = value instanceof Map ? [...value] : Object.entries(value)
  return entries
    .map(([key, v]) => {
      const k = /^[A-Za-z_][\w-]*$/.test(key) ? key : JSON.stringify(key)
      if (v !== null && typeof v === 'object') return `${pad}${k}:\n${toYaml(v, indent + 2)}`
      return `${pad}${k}: ${typeof v === 'number' ? v : JSON.stringify(v)}`
    })
    .join('\n')
}

/* ------------------------------------------------------------------ */
/* Body                                                                */
/* ------------------------------------------------------------------ */

const COMPONENTS_MARKER = '<!-- generated:components -->'
const VARIANTS_MARKER = '<!-- generated:variants -->'

/** Component directories under `src/components/<level>/`. */
function componentNames(level) {
  const dir = resolve(ROOT, 'src/components', level)
  return readdirSync(dir)
    .filter((name) => statSync(resolve(dir, name)).isDirectory() && !name.startsWith('_'))
    .sort()
}


/**
 * Every `cva('<base>', { variants: { <axis>: { <value>: … } } })` in one
 * variants file, as `{ exportName, base, axes: [{ axis, values, default }] }`.
 * Read from the AST, so the table below cannot disagree with the class
 * strings consumers get from `buttonVariants()` and friends.
 *
 * @param {string} source
 * @returns {{ exportName: string, base: string, axes: { axis: string, values: string[], default: string | undefined }[] }[]}
 */
export function extractCvaAxes(source) {
  const sf = ts.createSourceFile('variants.ts', source, ts.ScriptTarget.Latest, true)
  const keyName = (n) => (ts.isIdentifier(n) || ts.isStringLiteral(n) ? n.text : undefined)
  const prop = (obj, name) =>
    obj.properties.find((p) => ts.isPropertyAssignment(p) && keyName(p.name) === name)?.initializer
  const out = []
  sf.forEachChild((stmt) => {
    if (!ts.isVariableStatement(stmt)) return
    for (const decl of stmt.declarationList.declarations) {
      const call = decl.initializer
      if (!call || !ts.isCallExpression(call) || call.expression.getText(sf) !== 'cva') continue
      const [baseArg, config] = call.arguments
      if (!baseArg || !ts.isStringLiteralLike(baseArg)) continue
      const variants = config && ts.isObjectLiteralExpression(config) ? prop(config, 'variants') : undefined
      const defaults = config && ts.isObjectLiteralExpression(config) ? prop(config, 'defaultVariants') : undefined
      const axes = []
      if (variants && ts.isObjectLiteralExpression(variants)) {
        for (const p of variants.properties) {
          if (!ts.isPropertyAssignment(p) || !ts.isObjectLiteralExpression(p.initializer)) continue
          const axis = keyName(p.name)
          const values = p.initializer.properties.map((v) => keyName(v.name)).filter(Boolean)
          const d = defaults && ts.isObjectLiteralExpression(defaults) ? prop(defaults, axis) : undefined
          axes.push({ axis, values, default: d && ts.isStringLiteralLike(d) ? d.text : d?.getText(sf) })
        }
      }
      out.push({ exportName: decl.name.getText(sf), base: baseArg.text, axes })
    }
  })
  return out
}

// `fieldset` is the one file whose component name has a capital in the middle.
const PASCAL_OVERRIDES = { fieldset: 'FieldSet' }
const pascal = (kebab) =>
  PASCAL_OVERRIDES[kebab] ?? kebab.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())

/** Table of every CVA axis under src/variants/, one row per (class block, prop). */
function variantTable() {
  const dir = resolve(ROOT, 'src/variants')
  const rows = []
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts').sort()) {
    for (const { base, axes } of extractCvaAxes(readFileSync(resolve(dir, file), 'utf8'))) {
      for (const a of axes) {
        const values = a.values.map((v) => (v === a.default ? `\`${v}\` (default)` : `\`${v}\``)).join(', ')
        rows.push(`| \`${pascal(file.replace(/\.ts$/, ''))}\` | \`.${base.split(' ')[0]}\` | \`${a.axis}\` | ${values} |`)
      }
    }
  }
  return ['| Component | Class block | Prop | Values |', '| --- | --- | --- | --- |', ...rows].join('\n')
}

function componentList() {
  const lv1 = componentNames('lv1')
    .map((n) => `\`${n}\``)
    .join(', ')
  const lv2 = componentNames('lv2')
    .map((n) => `\`${n}\``)
    .join(', ')
  return [
    `- **Primitives (lv1)** — React and \`.st-*\` classes: ${lv1}`,
    `- **Composites (lv2)** — React only: ${lv2}`,
  ].join('\n')
}

/* ------------------------------------------------------------------ */
/* Assemble                                                            */
/* ------------------------------------------------------------------ */

/** @returns {string} the full DESIGN.md text */
export function generateDesignMd() {
  const primitives = collectVars(read('src/core/tokens/primitives.css'), rootRule)
  const semanticCss = read('src/core/tokens/semantic.css')
  const semantic = collectVars(semanticCss, rootRule)
  const semanticDark = collectVars(semanticCss, (n) => n.type === 'rule' && n.selector === '.dark')
  const spacingTokens = collectVars(read('src/core/tokens/spacing.css'), rootRule)
  const typographyTokens = collectVars(read('src/core/tokens/typography.css'), rootRule)
  const animationTokens = collectVars(read('src/core/tokens/animation.css'), rootRule)
  const fonts = collectVars(
    read('src/themes/default/fonts.css'),
    (n) => n.type === 'rule' && n.selectors.includes(':root'),
  )

  const scope = new Map([
    ...primitives,
    ...semantic,
    ...spacingTokens,
    ...typographyTokens,
    ...animationTokens,
    ...fonts,
  ])
  // Dark mode overlays the `.dark` block; tokens it does not redeclare keep
  // their `:root` value (the theme ramp, for one).
  const darkScope = new Map([...scope, ...semanticDark])

  const tokens = {
    version: 'alpha',
    name: 'Schatten',
    description:
      'Shadow as the gradation between paper and ink: warm and cool neutrals, two brand colours (vermillion and indigo), and seasonal accents that never touch legibility.',
    colors: buildColors(scope, darkScope),
    typography: buildTypography(read('src/components/lv1/Text/Text.css'), scope),
    rounded: buildScale(spacingTokens, '--radius-', scope),
    spacing: buildScale(spacingTokens, '--spacing-', scope),
    motion: buildMotion(scope),
  }

  const body = read('docs/design-md/body.md')
  if (!body.includes(COMPONENTS_MARKER)) throw new Error(`docs/design-md/body.md lacks ${COMPONENTS_MARKER}`)

  const header = [
    '<!-- Generated by scripts/generate-design-md.mjs — do not edit.',
    '     Tokens come from the token CSS; prose from docs/design-md/body.md.',
    '     Regenerate with `pnpm update:design-md`. -->',
  ].join('\n')

  if (!body.includes(VARIANTS_MARKER)) throw new Error(`docs/design-md/body.md lacks ${VARIANTS_MARKER}`)
  const filled = body.replace(COMPONENTS_MARKER, componentList()).replace(VARIANTS_MARKER, variantTable())

  return `---\n${toYaml(tokens)}\n---\n\n${header}\n\n${filled.trimEnd()}\n`
}

if (isCliEntry(import.meta.url)) {
  const target = resolve(ROOT, 'DESIGN.md')
  const next = generateDesignMd()
  if (process.argv.includes('--check')) {
    let current = ''
    try {
      current = readFileSync(target, 'utf8')
    } catch {}
    if (current !== next) {
      console.error('✗ DESIGN.md is out of date with the tokens or docs/design-md/body.md.')
      console.error('  Run `pnpm update:design-md` and commit the result.')
      process.exit(1)
    }
    console.log('✓ DESIGN.md in sync')
  } else {
    writeFileSync(target, next)
    console.log('✓ wrote DESIGN.md')
  }
}
