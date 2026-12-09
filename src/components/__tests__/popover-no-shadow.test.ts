import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * #626 — the popover tier draws no shadow. Each panel keeps the declaration so a
 * consumer can override `--shadow-popover`, and falls back to `none` (not to the
 * old `--shadow-md` stack) when the token is absent from a per-component CSS.
 */
const PANELS = ['Popover', 'Select', 'DropdownMenu', 'Tooltip'] as const

describe('popover tier has no shadow (#626)', () => {
  for (const name of PANELS) {
    it(`${name}.css falls back to none`, () => {
      const css = readFileSync(resolve(__dirname, `../lv1/${name}/${name}.css`), 'utf8')
      expect(css).toContain('box-shadow: var(--shadow-popover, none);')
      expect(css).not.toMatch(/--shadow-popover,\s*0 /)
    })
  }
})
