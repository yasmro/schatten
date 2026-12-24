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
 * The steps `spacingClasses()` returns in `src/variants/layout.ts`. A test
 * compares this list with that file, so the two cannot drift.
 */
export const SPACING_STEPS = [0, 1, 2, 3, 4, 6, 8, 12, 16]

/**
 * Every `cva('<base>', { variants: { <axis>: { <value>: … } } })` in one
 * variants file, as `{ exportName, base, axes: [{ axis, values, default }] }`.
 * Read from the AST, so the table below cannot disagree with the class
 * strings consumers get from `buttonVariants()` and friends.
 *
 * It throws on a `cva()` it cannot read statically (a non-literal base, a
 * spread or computed key in `variants`), and when the number of
 * `export const … = cva(` declarations differs from the number it returned:
 * a definition the generator skipped would otherwise vanish from DESIGN.md
 * without any check failing.
 *
 * @param {string} source
 * @returns {{ exportName: string, base: string, axes: { axis: string, values: string[], default: string | undefined }[] }[]}
 */
export function extractCvaAxes(source) {
  const sf = ts.createSourceFile('variants.ts', source, ts.ScriptTarget.Latest, true)
  const keyName = (n) =>
    n && (ts.isIdentifier(n) || ts.isStringLiteral(n) || ts.isNumericLiteral(n)) ? n.text : undefined
  // `spacingClasses('st-x--gap')` (src/variants/layout.ts) stands for one value per spacing step.
  const isSpacingCall = (n) =>
    ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'spacingClasses'
  const prop = (obj, name) =>
    obj.properties.find((p) => ts.isPropertyAssignment(p) && keyName(p.name) === name)?.initializer
  const unreadable = (exportName, why) => {
    throw new Error(`extractCvaAxes: cannot read ${exportName}: ${why}`)
  }
  const out = []
  sf.forEachChild((stmt) => {
    if (!ts.isVariableStatement(stmt)) return
    for (const decl of stmt.declarationList.declarations) {
      const call = decl.initializer
      if (!call || !ts.isCallExpression(call) || call.expression.getText(sf) !== 'cva') continue
      const exportName = decl.name.getText(sf)
      const [baseArg, config] = call.arguments
      if (!baseArg || !ts.isStringLiteralLike(baseArg)) unreadable(exportName, 'the base class is not a string literal')
      if (config && !ts.isObjectLiteralExpression(config)) unreadable(exportName, 'the config is not an object literal')
      const variants = config ? prop(config, 'variants') : undefined
      const defaults = config ? prop(config, 'defaultVariants') : undefined
      if (config?.properties.some((p) => !ts.isPropertyAssignment(p)))
        unreadable(exportName, 'the config has a spread or shorthand property')
      if (variants && !ts.isObjectLiteralExpression(variants)) unreadable(exportName, '`variants` is not an object literal')
      if (defaults && !ts.isObjectLiteralExpression(defaults))
        unreadable(exportName, '`defaultVariants` is not an object literal')
      const axes = []
      for (const p of variants?.properties ?? []) {
        const axis = ts.isPropertyAssignment(p) ? keyName(p.name) : undefined
        if (!axis || !(ts.isObjectLiteralExpression(p.initializer) || isSpacingCall(p.initializer)))
          unreadable(
            exportName,
            'an axis of `variants` is a spread, a computed key, or not an object literal or `spacingClasses()`',
          )
        const values = ts.isObjectLiteralExpression(p.initializer)
          ? p.initializer.properties.map((v) => {
              const name = ts.isPropertyAssignment(v) ? keyName(v.name) : undefined
              if (!name) unreadable(exportName, `a value of axis \`${axis}\` is a spread or a computed key`)
              return name
            })
          : SPACING_STEPS.map(String)
        const d = defaults ? prop(defaults, axis) : undefined
        axes.push({ axis, values, default: d && ts.isStringLiteralLike(d) ? d.text : d?.getText(sf) })
      }
      out.push({ exportName, base: baseArg.text, axes })
    }
  })
  const declared = (source.match(/^\s*export const \w+\s*=\s*cva\(/gm) ?? []).length
  if (declared !== out.length)
    throw new Error(`extractCvaAxes: found ${declared} \`export const … = cva(\` but read ${out.length}`)
  return out
}

/**
 * Which component receives each `cva()` axis as a prop. The variants files
 * are named after a class block, not after the React part that takes the
 * prop (`size` of `selectTriggerVariants` is a prop of `SelectTrigger`, not
 * of `Select`), so the table needs this map. `null` marks a class that
 * follows a parent's prop and is not a prop itself.
 *
 * `scripts/__tests__/generate-design-md.test.ts` checks every entry against
 * `src/components/`: the part is exported there and calls that `cva()`. A
 * `cva()` with axes and no entry here fails the generator.
 *
 * @type {Record<string, { level: 'lv1' | 'lv2', component: string, parts: string[] } | null>}
 */
export const VARIANT_OWNERS = {
  avatarVariants: { level: 'lv1', component: 'Avatar', parts: ['Avatar'] },
  avatarGroupVariants: { level: 'lv2', component: 'AvatarGroup', parts: ['AvatarGroup'] },
  badgeVariants: { level: 'lv1', component: 'Badge', parts: ['Badge'] },
  boxVariants: { level: 'lv1', component: 'Box', parts: ['Box'] },
  buttonVariants: { level: 'lv1', component: 'Button', parts: ['Button'] },
  calloutVariants: { level: 'lv1', component: 'Callout', parts: ['Callout'] },
  cardVariants: { level: 'lv1', component: 'Card', parts: ['Card'] },
  cellGroupVariants: { level: 'lv1', component: 'CellGroup', parts: ['CellGroup'] },
  checkboxVariants: { level: 'lv1', component: 'Checkbox', parts: ['Checkbox'] },
  comboboxTriggerVariants: {
    level: 'lv1',
    component: 'Combobox',
    parts: ['ComboboxTrigger'],
  },
  dropdownMenuItemVariants: {
    level: 'lv1',
    component: 'DropdownMenu',
    parts: ['DropdownMenuItem'],
  },
  emptyStateVariants: { level: 'lv2', component: 'EmptyState', parts: ['EmptyState'] },
  fieldsetChildrenVariants: { level: 'lv1', component: 'FieldSet', parts: ['FieldSet'] },
  flexVariants: { level: 'lv1', component: 'Flex', parts: ['Flex'] },
  gridVariants: { level: 'lv1', component: 'Grid', parts: ['Grid'] },
  iconVariants: { level: 'lv1', component: 'Icon', parts: ['Icon'] },
  inputWrapperVariants: { level: 'lv1', component: 'Input', parts: ['Input'] },
  pageHeaderVariants: { level: 'lv2', component: 'PageHeader', parts: ['PageHeader'] },
  multiSelectTriggerVariants: { level: 'lv1', component: 'MultiSelect', parts: ['MultiSelectTrigger'] },
  progressVariants: { level: 'lv1', component: 'Progress', parts: ['Progress'] },
  radioVariants: { level: 'lv1', component: 'Radio', parts: ['Radio'] },
  selectTriggerVariants: {
    level: 'lv1',
    component: 'Select',
    parts: ['SelectTrigger'],
  },
  spinnerVariants: { level: 'lv1', component: 'Spinner', parts: ['Spinner'] },
  switchVariants: { level: 'lv1', component: 'Switch', parts: ['Switch'] },
  // The thumb takes the `size` of its Switch; there is no prop of its own.
  switchThumbVariants: null,
  tableVariants: { level: 'lv1', component: 'Table', parts: ['Table'] },
  tagVariants: { level: 'lv1', component: 'Tag', parts: ['Tag'] },
  tagsInputVariants: { level: 'lv1', component: 'TagsInput', parts: ['TagsInput'] },
  textVariants: { level: 'lv1', component: 'Text', parts: ['Text'] },
  textareaVariants: { level: 'lv1', component: 'Textarea', parts: ['Textarea'] },
  toastVariants: { level: 'lv1', component: 'Toast', parts: ['toast'] },
}

/**
 * First column of the table: the parts, written as they are in JSX. `toast`
 * is a function, so it is written `toast()`.
 *
 * @param {{ parts: string[] }} owner
 */
export const ownerLabel = (owner) => owner.parts.map((p) => (p === 'toast' ? 'toast()' : p)).join(', ')

/** Table of every CVA axis under src/variants/, one row per (component, prop). */
function variantTable() {
  const dir = resolve(ROOT, 'src/variants')
  const rows = []
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts').sort()) {
    for (const { exportName, base, axes } of extractCvaAxes(readFileSync(resolve(dir, file), 'utf8'))) {
      if (axes.length === 0) continue
      if (!(exportName in VARIANT_OWNERS))
        throw new Error(`${exportName} (src/variants/${file}) has axes but no entry in VARIANT_OWNERS`)
      const owner = VARIANT_OWNERS[exportName]
      if (!owner) continue
      for (const a of axes) {
        const values = a.values.map((v) => (v === a.default ? `\`${v}\` (default)` : `\`${v}\``)).join(', ')
        rows.push(`| \`${ownerLabel(owner)}\` | \`.${base.split(' ')[0]}\` | \`${a.axis}\` | ${values} |`)
      }
    }
  }
  return ['| Takes the prop | Class block | Prop | Values |', '| --- | --- | --- | --- |', ...rows].join('\n')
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
