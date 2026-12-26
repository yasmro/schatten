import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { SOFT_FADE_FULL, SOFT_FADE_NONE, SOFT_WEIGHT, SOFT_WOBBLE } from '../backdrop/shader'

/*
 * `.st-backdrop` text contrast (#703).
 *
 * The backdrop is a mesh gradient with a grain laid over it. Text sits on any
 * point of it, so the guarantee is made at the two extremes: the lightest
 * point and the darkest point of the region. This test reads the real CSS
 * (`backdrop.css`, the tokens, the seasonal ramps), evaluates the five mesh
 * layer colors and the grain overlay, and asserts WCAG AA (4.5:1) for
 * `--color-foreground` and `--color-foreground-muted` at both extremes, in
 * light and dark, for the default ramp and every seasonal Special.
 *
 * Why the extremes are enough:
 *  - Every gradient pixel is a mix of the layer colors and the base. Relative
 *    luminance is monotonic in each channel and convex in the gamma-encoded
 *    channels, so a mix is never lighter than the lightest input and never
 *    darker than the channel-wise minimum of the inputs. The lower bound is
 *    therefore the luminance of that channel-wise minimum color.
 *  - The grain paints black and white specks. The most a speck can move a
 *    pixel is the opacity cap times the tile's peak alpha, both read from the
 *    CSS. Each input color is also taken at that bound toward white and
 *    toward black.
 *  - Text lies outside [darkest, lightest], so the lowest contrast is at one
 *    of the two ends.
 *
 * An `--st-backdrop-accent*` from outside the theme ramp is guaranteed only
 * while its lightness lies between ramp rungs 400 and 600; the test pins that
 * band by using rung 400 and rung 600 of each ramp as the accent. The two brand
 * colors, vermillion and indigo, are also guaranteed, each alone — not both at
 * once.
 */

const ROOT = resolve(__dirname, '..')
const read = (path: string) =>
  readFileSync(resolve(ROOT, path), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

const primitivesCss = read('core/tokens/primitives.css')
const semanticCss = read('core/tokens/semantic.css')
const seasonalCss = read('themes/seasonal/themes.css')
const backdropCss = read('styles/backdrop.css')

/* ------------------------------------------------------------------ */
/* CSS parsing                                                         */
/* ------------------------------------------------------------------ */

function blockBody(css: string, selector: string): string {
  const start = css.indexOf(selector)
  if (start === -1) throw new Error(`selector not found: ${selector}`)
  const open = css.indexOf('{', start)
  let depth = 0
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++
    else if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i)
  }
  throw new Error(`unbalanced braces for ${selector}`)
}

/** A value on one line, without the padding a formatter adds inside parentheses. */
const oneLine = (value: string) =>
  value.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').trim()

function declarations(body: string): Map<string, string> {
  const map = new Map<string, string>()
  for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    map.set(m[1], oneLine(m[2]))
  }
  return map
}

const primitives = declarations(blockBody(primitivesCss, ':root {'))
const semanticLight = declarations(blockBody(semanticCss, ':root {'))
const semanticDark = declarations(blockBody(semanticCss, '.dark {'))
const backdropVars = declarations(blockBody(backdropCss, '.st-backdrop {'))

const SPECIALS = [...seasonalCss.matchAll(/^\[data-theme="([^"]+)"\]/gm)].map((m) => m[1])

type Scope = Map<string, string>

function scopeFor(mode: 'light' | 'dark', special: string | null): Scope {
  const scope: Scope = new Map([...primitives, ...semanticLight])
  if (mode === 'dark') for (const [k, v] of semanticDark) scope.set(k, v)
  if (special) {
    // A Special writes the ramp only; Mode-owned tokens keep their values.
    const ramp = declarations(blockBody(seasonalCss, `[data-theme="${special}"] {`))
    for (const [k, v] of ramp) scope.set(k, v)
  }
  return scope
}

/* ------------------------------------------------------------------ */
/* Color evaluation (oklab mixing, linear sRGB out)                    */
/* ------------------------------------------------------------------ */

type Lab = [number, number, number]
type Rgb = [number, number, number] // linear sRGB, clamped to 0..1

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

function oklabToLinear([L, a, b]: Lab): Rgb {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    clamp01(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    clamp01(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    clamp01(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ]
}

function linearToOklab([r, g, b]: Rgb): Lab {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)

function splitTop(args: string): string[] {
  const parts: string[] = []
  let depth = 0
  let cur = ''
  for (const ch of args) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ',' && depth === 0) {
      parts.push(cur.trim())
      cur = ''
    } else cur += ch
  }
  parts.push(cur.trim())
  return parts
}

/** Evaluate a CSS color expression into an OKLab triple. */
function evalColor(expr: string, scope: Scope, seen: string[] = []): Lab {
  const value = expr.trim()

  const v = value.match(/^var\(([\s\S]*)\)$/)
  if (v) {
    const [name, fallback] = splitTop(v[1])
    if (seen.includes(name)) throw new Error(`cyclic var(): ${[...seen, name].join(' → ')}`)
    const next = scope.get(name)
    if (next !== undefined) return evalColor(next, scope, [...seen, name])
    if (fallback === undefined) throw new Error(`unresolved var: ${name}`)
    return evalColor(fallback, scope, seen)
  }

  const ok = value.match(/^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/)
  if (ok) {
    const [L, C, h] = [Number(ok[1]), Number(ok[2]), (Number(ok[3]) * Math.PI) / 180]
    return [L, C * Math.cos(h), C * Math.sin(h)]
  }

  const hex = value.match(/^#([0-9a-f]{6})$/i)
  if (hex) {
    const n = Number.parseInt(hex[1], 16)
    return linearToOklab([
      toLinear(((n >> 16) & 0xff) / 255),
      toLinear(((n >> 8) & 0xff) / 255),
      toLinear((n & 0xff) / 255),
    ])
  }

  const mix = value.match(/^color-mix\(([\s\S]*)\)$/)
  if (mix) {
    const [space, first, second] = splitTop(mix[1])
    if (space !== 'in oklab') throw new Error(`unsupported color-mix space: ${space}`)
    const pct = (part: string) => {
      const m = part.match(/^([\s\S]*?)\s+([\d.]+)%$/)
      return m ? { color: m[1], p: Number(m[2]) / 100 } : { color: part, p: null }
    }
    const a = pct(first)
    const b = pct(second)
    const pa = a.p ?? (b.p === null ? 0.5 : 1 - b.p)
    const ca = evalColor(a.color, scope, seen)
    const cb = evalColor(b.color, scope, seen)
    return [0, 1, 2].map((i) => ca[i] * pa + cb[i] * (1 - pa)) as Lab
  }

  throw new Error(`unsupported color expression: "${value}"`)
}

/* ------------------------------------------------------------------ */
/* Contrast at the two extremes                                        */
/* ------------------------------------------------------------------ */

const luminance = ([r, g, b]: Rgb) => 0.2126 * r + 0.7152 * g + 0.0722 * b
const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)

/** The grain's opacity cap, read from the CSS (`opacity: min(var(...), <cap>)`). */
const GRAIN_OPACITY_CAP = (() => {
  const m = backdropCss.match(
    /opacity:\s*min\(\s*var\(--schatten-backdrop-grain\)\s*,\s*([\d.]+)\s*\)/,
  )
  if (!m) throw new Error('grain opacity cap not found in backdrop.css')
  return Number(m[1])
})()

/** The tile's peak speck alpha, read from the SVG (`<feFuncA tableValues='A 0 A'>`). */
const SPECK_ALPHA_PEAK = (() => {
  const m = backdropCss.match(/feFuncA type='table' tableValues='([\d.]+) 0 ([\d.]+)'/)
  if (!m || m[1] !== m[2]) throw new Error('feFuncA alpha table not found in backdrop.css')
  return Number(m[1])
})()

/** The most a speck can move a pixel toward black or white (opacity × tile alpha). */
const GRAIN_CAP = GRAIN_OPACITY_CAP * SPECK_ALPHA_PEAK

/** Composite a color with a black or white speck of alpha `a` in gamma-encoded sRGB. */
function withSpeck(rgb: Rgb, speck: 0 | 1, a: number): Rgb {
  return rgb.map((c) => toLinear((1 - a) * toGamma(c) + a * speck)) as Rgb
}

interface Extremes {
  lightest: number
  darkest: number
}

function backdropExtremes(scope: Scope, overrides: Scope = new Map()): Extremes {
  const layerNames = ['base', 'c1', 'c2', 'c3', 'c4', 'c5'].map((n) => `--schatten-backdrop-${n}`)
  // Layer declarations are evaluated in the block's own scope: the tokens plus
  // the sibling derivation vars, in declaration order.
  const local: Scope = new Map(scope)
  for (const [k, v] of backdropVars) local.set(k, v)
  for (const [k, v] of overrides) local.set(k, v)
  const colors = layerNames.map((n) => oklabToLinear(evalColor(`var(${n})`, local)))

  const points: Rgb[] = []
  for (const c of colors) {
    points.push(c, withSpeck(c, 0, GRAIN_CAP), withSpeck(c, 1, GRAIN_CAP))
  }
  const lightest = Math.max(...points.map(luminance))
  const floor = [0, 1, 2].map((i) => Math.min(...points.map((p) => p[i]))) as Rgb
  return { lightest, darkest: luminance(floor) }
}

const textLuminance = (scope: Scope, token: string) =>
  luminance(oklabToLinear(evalColor(`var(${token})`, scope)))

const ACCENTS: Array<{ name: string; value?: string; second?: string }> = [
  { name: 'default' },
  // The accent band: both hues on the same rung.
  ...['400', '600'].map((rung) => ({
    name: rung,
    value: `var(--color-theme-${rung})`,
    second: `var(--color-theme-${rung})`,
  })),
  // A brand color passed alone: `-accent-2` is left unset and follows it.
  { name: 'vermillion only', value: 'var(--color-vermillion)' },
  { name: 'indigo only', value: 'var(--color-indigo)' },
]

/** The declaration of `property` in the `.st-backdrop` block. */
function backdropDeclaration(property: string): string {
  const body = blockBody(backdropCss, '.st-backdrop {')
  const m = body.match(new RegExp(`(?:^|;)\\s*${property}\\s*:\\s*([^;]+);`))
  if (!m) throw new Error(`${property} not found in .st-backdrop`)
  return oneLine(m[1])
}

/*
 * The extremes below are computed from `c1`…`c5` and the base, so what is
 * actually painted has to be those colors and nothing else.
 */
describe('.st-backdrop — painted layers', () => {
  const layers = splitTop(backdropDeclaration('background-image'))

  it('paints the base color under the mesh', () => {
    expect(backdropDeclaration('background-color')).toBe('var(--schatten-backdrop-base)')
  })

  it('stacks at most five radial gradients', () => {
    expect(layers.length).toBeGreaterThan(0)
    expect(layers.length).toBeLessThanOrEqual(5)
    for (const layer of layers) expect(layer).toMatch(/^radial-gradient\([\s\S]*\)$/)
  })

  it('uses only the checked layer colors and transparent as color stops', () => {
    for (const layer of layers) {
      const [shape, ...stops] = splitTop(layer.slice('radial-gradient('.length, -1))
      expect(shape).toMatch(/^[\d.]+% [\d.]+% at [\d.]+% [\d.]+%$/)
      expect(stops.length).toBeGreaterThan(0)
      for (const stop of stops) {
        expect(stop).toMatch(/^(var\(--schatten-backdrop-c[1-5]\)|transparent)$/)
      }
    }
  })
})

describe('.st-backdrop — layer colors', () => {
  it('derives five mesh layer colors and the base', () => {
    for (const n of ['base', 'c1', 'c2', 'c3', 'c4', 'c5']) {
      expect(backdropVars.has(`--schatten-backdrop-${n}`), `--schatten-backdrop-${n}`).toBe(true)
    }
  })

  it('reads the five public tokens with a fallback, never declaring them', () => {
    for (const name of ['base', 'accent', 'accent-2']) {
      expect(backdropVars.get(`--schatten-backdrop-${name}`)).toMatch(
        new RegExp(`^var\\(--st-backdrop-${name},`),
      )
    }
    expect(backdropCss).toMatch(/var\(--st-backdrop-grain,\s*[\d.]+\)/)
    expect(backdropCss).toMatch(/var\(--st-backdrop-grain-size,\s*[\d.]+px\)/)
  })

  it('routes the grain through a registered <number>, so an invalid value cannot be 1', () => {
    const registered = blockBody(backdropCss, '@property --schatten-backdrop-grain {')
    expect(registered).toMatch(/syntax:\s*"<number>";/)
    expect(registered).toMatch(/inherits:\s*true;/)
    const initial = registered.match(/initial-value:\s*([\d.]+);/)?.[1]
    expect(backdropVars.get('--schatten-backdrop-grain')).toBe(
      `var(--st-backdrop-grain, ${initial})`,
    )
  })

  it('caps the grain strength so the contrast band below holds', () => {
    expect(GRAIN_OPACITY_CAP).toBeGreaterThan(0)
    expect(GRAIN_OPACITY_CAP).toBeLessThanOrEqual(0.1)
    expect(GRAIN_CAP).toBeLessThanOrEqual(0.05)
  })
})

describe('.st-backdrop--deep', () => {
  const body = oneLine(blockBody(backdropCss, '.st-backdrop--deep {'))

  it('raises the four accent layers to 40% and keeps their hues', () => {
    const layers = { c1: 'accent', c2: 'accent-2', c4: 'accent', c5: 'accent-2' }
    for (const [layer, hue] of Object.entries(layers)) {
      const value = body.match(new RegExp(`--schatten-backdrop-${layer}:\\s*([^;]+);`))?.[1]
      expect(value?.replace(/\s+/g, '')).toBe(
        `color-mix(inoklab,var(--schatten-backdrop-${hue})40%,var(--schatten-backdrop-base))`,
      )
    }
  })

  // Painting anything else here would bypass the reduced-fidelity rules and the grain cap.
  it('declares nothing but those four layer colors', () => {
    const properties = [...body.matchAll(/(?:^|;)\s*([\w-]+)\s*:/g)].map((m) => m[1])
    expect(properties).toEqual(['c1', 'c2', 'c4', 'c5'].map((n) => `--schatten-backdrop-${n}`))
  })
})

describe('.st-backdrop — text contrast (AA 4.5:1) at the lightest and darkest point', () => {
  const ramps: Array<string | null> = [null, ...SPECIALS]

  for (const mode of ['light', 'dark'] as const) {
    for (const special of ramps) {
      const label = `${mode} / ${special ?? 'default ramp'}`
      for (const accent of ACCENTS) {
        it(`keeps foreground and muted text at AA — ${label} / accent ${accent.name}`, () => {
          const scope = scopeFor(mode, special)
          if (accent.value) scope.set('--st-backdrop-accent', accent.value)
          if (accent.second) scope.set('--st-backdrop-accent-2', accent.second)
          const { lightest, darkest } = backdropExtremes(scope)
          for (const token of ['--color-foreground', '--color-foreground-muted']) {
            const text = textLuminance(scope, token)
            // Text must lie outside the band, or the ends are not the minimum.
            expect(text > lightest || text < darkest, `${token} inside the band`).toBe(true)
            expect(
              contrast(text, lightest),
              `${token} on the lightest point`,
            ).toBeGreaterThanOrEqual(4.5)
            expect(contrast(text, darkest), `${token} on the darkest point`).toBeGreaterThanOrEqual(
              4.5,
            )
          }
        })
      }
    }
  }

  it('covers the default ramp and all eight seasonal Specials', () => {
    expect(SPECIALS).toHaveLength(8)
  })
})

/*
 * A deep region guarantees no text contrast, but a button can sit on it, so the
 * default focus ring has to stay visible (WCAG 1.4.11, 3:1).
 */
describe('.st-backdrop--deep — focus ring contrast (3:1)', () => {
  const body = oneLine(blockBody(backdropCss, '.st-backdrop--deep {'))
  const deepLayers: Scope = new Map(
    [...body.matchAll(/(--schatten-backdrop-c[1-5]):\s*([^;]+);/g)].map((m) => [m[1], m[2]]),
  )
  const accents = ACCENTS.filter((a) => !['400', '600'].includes(a.name))

  for (const mode of ['light', 'dark'] as const) {
    for (const special of [null, ...SPECIALS]) {
      for (const accent of accents) {
        it(`keeps --color-ring at 3:1 — ${mode} / ${special ?? 'default ramp'} / accent ${accent.name}`, () => {
          const scope = scopeFor(mode, special)
          if (accent.value) scope.set('--st-backdrop-accent', accent.value)
          const { lightest, darkest } = backdropExtremes(scope, deepLayers)
          const ring = textLuminance(scope, '--color-ring')
          expect(ring > lightest || ring < darkest, '--color-ring inside the band').toBe(true)
          expect(
            Math.min(contrast(ring, lightest), contrast(ring, darkest)),
          ).toBeGreaterThanOrEqual(3)
        })
      }
    }
  }
})

/*
 * `.st-backdrop--soft` and the soft `<Backdrop>` (#878): text in the top 40%
 * keeps AA. The static background is the flat base there. The moving layer
 * fades its colour out above `SOFT_FADE_NONE`; the most colour a pixel in the
 * top 40% can get is computed from the shader's own constants, and the five
 * colours from the CSS both of them share.
 */
const SOFT_TOP = 0.4

const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

describe('.st-backdrop--soft — text contrast in the top 40% (AA 4.5:1)', () => {
  /** Lowest point of the top 40%, measured from the bottom as the shader does. */
  const height = 1 - SOFT_TOP - SOFT_WOBBLE
  const weight = SOFT_WEIGHT * (1 - smoothstep(SOFT_FADE_FULL, SOFT_FADE_NONE, height))
  /** The shader's dither, at most this far from the colour (gamma sRGB). */
  const DITHER = 0.75 / 255

  const softLight = declarations(
    blockBody(backdropCss, '\n  .st-backdrop--soft {\n    --schatten-backdrop-k1'),
  )
  const softDark = declarations(blockBody(backdropCss, ':where(.dark) .st-backdrop--soft,'))
  const stops = declarations(blockBody(backdropCss, '\n  .st-backdrop--vivid,'))
  const base = declarations(blockBody(backdropCss, '\n  .st-backdrop {'))

  const seasons: Array<string | null> = [null, ...SPECIALS]

  it('gives system dark the same soft colours as the .dark class', () => {
    const system = declarations(
      blockBody(backdropCss, ':where(:root:not(.light)) .st-backdrop--soft {'),
    )
    expect(system.size).toBe(softDark.size)
    expect(system).toEqual(softDark)
  })

  for (const mode of ['light', 'dark'] as const) {
    for (const special of seasons) {
      it(`keeps foreground and muted text at AA — ${mode} / ${special ?? 'no season'}`, () => {
        const scope = scopeFor(mode, special)
        if (special) {
          const season = declarations(blockBody(backdropCss, `[data-theme="${special}"] {`))
          for (const [k, v] of season) scope.set(k, v)
        }
        for (const block of [base, stops, softLight, ...(mode === 'dark' ? [softDark] : [])]) {
          for (const [k, v] of block) scope.set(k, v)
        }
        const k0 = evalColor('var(--schatten-backdrop-base)', scope)
        const colours = [
          k0,
          ...[1, 2, 3, 4].map((n) => evalColor(`var(--schatten-backdrop-k${n})`, scope)),
        ]
        // The shader only mixes these five, so their pairwise mixes bound it.
        const mixes = colours.flatMap((a) =>
          colours.flatMap((b) =>
            [0, 0.25, 0.5, 0.75, 1].map((p) => a.map((v, i) => v + (b[i] - v) * p) as Lab),
          ),
        )
        for (const token of ['--color-foreground', '--color-foreground-muted']) {
          const text = textLuminance(scope, token)
          let lowest = Number.POSITIVE_INFINITY
          for (const colour of mixes) {
            const painted = oklabToLinear(k0.map((v, i) => v + (colour[i] - v) * weight) as Lab)
            for (const speck of [0, 1] as const) {
              const grained = withSpeck(painted, speck, GRAIN_CAP)
              const dithered = grained.map((c) =>
                toLinear(clamp01(toGamma(c) + (speck ? DITHER : -DITHER))),
              ) as Rgb
              lowest = Math.min(lowest, contrast(text, luminance(dithered)))
            }
          }
          expect(lowest, token).toBeGreaterThanOrEqual(4.5)
        }
      })
    }
  }

  it('paints nothing over the base in the top 40% of the static form', () => {
    const body = blockBody(backdropCss, '\n  .st-backdrop--soft {\n    --schatten-backdrop-k1')
    const image = oneLine(body.match(/background-image:\s*([^;]+);/)?.[1] ?? '')
    const layers = splitTop(image)
    expect(layers).toHaveLength(3)
    for (const layer of layers.slice(0, 2)) {
      const [, ry, , cy] = layer.match(/([\d.]+)% ([\d.]+)% at ([\d.]+)% ([\d.]+)%/)?.slice(1) ?? []
      expect(Number(cy) - Number(ry), layer).toBeGreaterThanOrEqual(SOFT_TOP * 100)
    }
    expect(layers[2]).toMatch(/^linear-gradient\( ?180deg, transparent 40%,/)
  })
})
