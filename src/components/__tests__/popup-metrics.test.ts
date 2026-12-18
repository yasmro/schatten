import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * #805 — Select, Combobox and DropdownMenu open the same kind of panel, so their
 * item height and indicator size stay equal. Each stylesheet ships on its own
 * (`@yasmro/schatten/css/<slug>`), so the values are written in each file and
 * this test is what keeps them in step.
 */
const read = (name: string) =>
  readFileSync(resolve(__dirname, `../lv1/${name}/${name}.css`), 'utf8')

/** Declarations of the first rule whose selector list contains `selector`. */
function declarations(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = new RegExp(`(?:^|[,}\\s])${escaped}\\s*(?:,[^{]*)?\\{([^}]*)\\}`, 'm').exec(css)
  if (!match) throw new Error(`rule not found: ${selector}`)
  return match[1] ?? ''
}

const value = (block: string, property: string) =>
  new RegExp(`(?:^|[;\\s])${property}\\s*:\\s*([^;]+);`).exec(block)?.[1]?.trim()

const select = read('Select')
const combobox = read('Combobox')
const dropdown = read('DropdownMenu')

describe('popup metrics', () => {
  describe('item', () => {
    it('has the same vertical padding in all three', () => {
      const selectItem = declarations(select, '.st-select__item')
      const comboboxItem = declarations(combobox, '.st-combobox__item')
      const dropdownItem = declarations(dropdown, '.st-dropdown-menu__item')
      expect(value(selectItem, 'padding-top')).toBe('0.625rem')
      expect(value(selectItem, 'padding-bottom')).toBe('0.625rem')
      expect(comboboxItem).toMatch(/padding:\s*0\.625rem\s/)
      expect(dropdownItem).toMatch(/padding:\s*0\.625rem\s+0\.5rem;/)
    })
  })

  describe('item indicator', () => {
    it('sizes the check as a descendant, past the span Radix inserts', () => {
      // `> svg` never matched Select's ItemIndicator, so the check stayed 24px.
      expect(select).toMatch(/\.st-select__item-indicator svg\s*\{[^}]*width:\s*1rem/)
      expect(combobox).toMatch(/\.st-combobox__item-indicator svg\s*\{[^}]*width:\s*1rem/)
      expect(dropdown).toMatch(
        /\.st-dropdown-menu__checkbox-item \.st-dropdown-menu__item-indicator svg\s*\{[^}]*width:\s*1rem/,
      )
      expect(select).not.toContain('__item-indicator > svg')
      expect(combobox).not.toContain('__item-indicator > svg')
      expect(dropdown).not.toContain('__item-indicator > svg')
    })

    it('puts the slot at the same place in all three', () => {
      for (const block of [
        declarations(select, '.st-select__item-indicator'),
        declarations(combobox, '.st-combobox__item-indicator'),
        declarations(dropdown, '.st-dropdown-menu__item-indicator'),
      ]) {
        expect(value(block, 'left')).toBe('0.5rem')
        expect(value(block, 'width')).toBe('1rem')
        expect(value(block, 'height')).toBe('1rem')
      }
    })
  })
})
