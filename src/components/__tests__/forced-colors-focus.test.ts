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

// The items and cells that mark focus or selection with a background.
// Forced colors removes backgrounds, so each needs a `Highlight` rule (#795).
// `item` is the one rule that paints it; `inherit` lists the rules that keep
// the muted children readable on that background (`forced-color-adjust: none`
// is inherited, so a child with its own colour stays grey on `Highlight`).
// `overlay` lists the rules for an element drawn over the item from outside it:
// it cannot inherit the item's colour, so it names `HighlightText` itself.
const HIGHLIGHT_ITEMS: Record<string, { item: RegExp; inherit?: RegExp[]; overlay?: RegExp[] }> = {
  'lv1/Select/Select.css': { item: /^\.st-select__item\[data-highlighted\],/ },
  'lv1/Combobox/Combobox.css': { item: /^\.st-combobox__item\[data-highlighted\]$/ },
  'lv1/MultiSelect/MultiSelect.css': { item: /^\.st-multi-select__item\[data-highlighted\]$/ },
  'lv1/DropdownMenu/DropdownMenu.css': {
    item: /^\.st-dropdown-menu__item\[data-highlighted\],/,
    inherit: [/__shortcut\b/, /__sub-trigger-chevron\b/],
  },
  'lv1/DateCalendar/DateCalendar.css': {
    item: /^\.st-date-calendar__cell\[aria-selected="true"\]:not\(\[data-range-middle\]\) \.st-date-calendar__day$/,
    overlay: [/\.st-date-calendar__content$/],
  },
}

// Stylesheets that use `Highlight` for something other than a highlighted item.
// Progress fills its bar with it; a bar is not an item, so the item rules above
// do not apply (its own forced-colors rule is pinned by Progress.vrt.spec.ts).
const HIGHLIGHT_NOT_AN_ITEM = ['lv1/Progress/Progress.css']

// Every system colour that paints a selection or a highlight.
const HIGHLIGHT_COLOR =
  /\b(?:Highlight|HighlightText|SelectedItem|SelectedItemText|Mark|MarkText)\b/

function forcedColorsRules(css: string): Rule[] {
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const rules: Rule[] = []
  for (const block of stripped.matchAll(/@media\s*\(forced-colors:\s*active\)\s*\{/g)) {
    let depth = 1
    let i = (block.index ?? 0) + block[0].length
    const start = i
    while (i < stripped.length && depth > 0) {
      if (stripped[i] === '{') depth++
      else if (stripped[i] === '}') depth--
      i++
    }
    const inner = stripped.slice(start, i - 1)
    for (const m of inner.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
      rules.push({ file: '', selector: m[1].trim().replace(/\s+/g, ' '), body: m[2] })
    }
  }
  return rules
}

describe('forced-colors highlight', () => {
  for (const [file, { item, inherit = [], overlay = [] }] of Object.entries(HIGHLIGHT_ITEMS)) {
    describe(file, () => {
      const rules = forcedColorsRules(readFileSync(join(root, file), 'utf8'))

      it('paints the highlighted item with Highlight and HighlightText', () => {
        const matches = rules.filter((r) => item.test(r.selector))
        expect(matches, 'exactly one forced-colors rule for the item').toHaveLength(1)
        const body = matches[0].body
        expect(body).toMatch(/background-color:\s*Highlight\s*(?:;|$)/)
        expect(body).toMatch(/\bcolor:\s*HighlightText\s*(?:;|$)/)
        expect(body).toMatch(/forced-color-adjust:\s*none/)
      })

      it('uses a highlight colour in no other forced-colors rule', () => {
        const others = rules
          .filter((r) => HIGHLIGHT_COLOR.test(r.body))
          .filter((r) => ![item, ...overlay].some((re) => re.test(r.selector)))
          .map((r) => r.selector)
        expect(others).toEqual([])
      })

      for (const element of overlay) {
        it(`draws ${element} over the item in HighlightText`, () => {
          const matches = rules.filter((r) => element.test(r.selector))
          expect(matches.length).toBeGreaterThan(0)
          for (const r of matches) {
            expect(r.body).toMatch(/\bcolor:\s*HighlightText\s*(?:;|$)/)
            expect(r.body).toMatch(/forced-color-adjust:\s*none/)
            expect(r.body).not.toMatch(/background/)
          }
        })
      }

      for (const child of inherit) {
        it(`keeps ${child} readable with color: inherit`, () => {
          const matches = rules.filter((r) => child.test(r.selector))
          expect(matches.length).toBeGreaterThan(0)
          for (const r of matches) expect(r.body).toMatch(/\bcolor:\s*inherit\s*(?:;|$)/)
        })
      }
    })
  }

  it('lists every stylesheet that uses a highlight colour', () => {
    const using = stylesheets()
      .filter(({ css }) => HIGHLIGHT_COLOR.test(css.replace(/\/\*[\s\S]*?\*\//g, '')))
      .map(({ file }) => file)
      .filter((file) => !HIGHLIGHT_NOT_AN_ITEM.includes(file))
      .sort()
    expect(using).toEqual(Object.keys(HIGHLIGHT_ITEMS).sort())
  })
})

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
