import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Forced colors paints no `box-shadow`, so a focus ring drawn only with a
 * shadow disappears. A focusable block keeps an `outline` in the rule that
 * draws the ring (`transparent`: the browser repaints it in a system color).
 * jsdom loads no stylesheet and the screenshots run without forced colors, so
 * only a static scan of the CSS can see this (#748).
 */

const root = join(__dirname, '..')

function stylesheets(): { file: string; css: string }[] {
  const out: { file: string; css: string }[] = []
  for (const level of ['lv1', 'lv2']) {
    for (const dir of readdirSync(join(root, level))) {
      let names: string[] = []
      try {
        names = readdirSync(join(root, level, dir)).filter((n) => n.endsWith('.css'))
      } catch {
        continue
      }
      for (const n of names) {
        out.push({
          file: `${level}/${dir}/${n}`,
          css: readFileSync(join(root, level, dir, n), 'utf8'),
        })
      }
    }
  }
  return out
}

interface Rule {
  file: string
  selector: string
  body: string
}

function focusRules(): Rule[] {
  const rules: Rule[] = []
  for (const { file, css } of stylesheets()) {
    const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '')
    for (const m of stripped.matchAll(/([^{}]*:focus-visible[^{}]*)\{([^{}]*)\}/g)) {
      rules.push({ file, selector: m[1].trim().replace(/\s+/g, ' '), body: m[2] })
    }
  }
  return rules
}

// Rules that do not draw a ring of their own:
// - a panel Radix focuses by script is a landing spot, not a control;
// - an error ring only recolours the shadow of the rule above it;
// - the link Button keeps the outline of `.st-btn:focus-visible`.
const NO_RING_OF_THEIR_OWN = [/st-popover__content/, /aria-invalid/, /st-btn--link/]

describe('forced-colors focus', () => {
  const rules = focusRules()

  it('finds the focus rules it is meant to check', () => {
    expect(rules.length).toBeGreaterThan(20)
  })

  it('never removes the outline on :focus-visible', () => {
    const offenders = rules
      .filter((r) => !/st-popover__content/.test(r.selector))
      .filter((r) => /\boutline(?:-style)?:\s*(?:none|0)\s*[;}]?/.test(r.body))
      .map((r) => `${r.file}: ${r.selector}`)
    expect(offenders).toEqual([])
  })

  it('declares an outline in every rule that draws a box-shadow ring', () => {
    const offenders = rules
      .filter((r) => /box-shadow:/.test(r.body))
      .filter((r) => !NO_RING_OF_THEIR_OWN.some((re) => re.test(r.selector)))
      .filter((r) => !/\boutline:\s*\d/.test(r.body))
      .map((r) => `${r.file}: ${r.selector}`)
    expect(offenders).toEqual([])
  })
})
