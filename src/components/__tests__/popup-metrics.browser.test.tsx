import { cleanup, render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  Combobox,
  ComboboxContent,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from '../lv1/Combobox/Combobox'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../lv1/DropdownMenu/DropdownMenu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../lv1/Select/Select'

// #805 — Select, Combobox and DropdownMenu open the same kind of panel, so a
// selected item has the same height and the same check size in all three.
// popup-metrics.test.ts compares the CSS text; this one measures the rendered
// boxes, which is what caught Radix's ItemIndicator <span> stopping a `> svg`
// rule from matching (the check stayed at lucide's 24px).

/** Box of the first element matching `selector` in the whole document (portals). */
function box(selector: string) {
  const el = document.querySelector(selector)
  if (!el) throw new Error(`not found: ${selector}`)
  const { width, height } = el.getBoundingClientRect()
  return { width, height }
}

async function mount(ui: React.ReactElement) {
  render(ui)
  // Panels mount in a portal and Radix measures after the first frame.
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

async function renderSelect() {
  await mount(
    <Select defaultOpen defaultValue="apple">
      <SelectTrigger aria-label="Fruit">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
      </SelectContent>
    </Select>,
  )
  return {
    item: box('.st-select__item[data-state="checked"]'),
    check: box('.st-select__item-indicator svg'),
  }
}

async function renderCombobox() {
  await mount(
    <Combobox defaultOpen defaultValue="apple">
      <ComboboxTrigger aria-label="Fruit">
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxList>
          <ComboboxItem value="apple">Apple</ComboboxItem>
          <ComboboxItem value="banana">Banana</ComboboxItem>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>,
  )
  return {
    item: box('.st-combobox__item[aria-selected="true"]'),
    check: box('.st-combobox__item-indicator svg'),
  }
}

async function renderDropdown() {
  await mount(
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger>Options</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem checked>Apple</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={false}>Banana</DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  )
  return {
    item: box('.st-dropdown-menu__checkbox-item'),
    check: box('.st-dropdown-menu__item-indicator svg'),
  }
}

describe('popup metrics', () => {
  it('draws the check at 16px in Select', async () => {
    const { check } = await renderSelect()
    expect(check).toEqual({ width: 16, height: 16 })
  })

  it('draws the check at 16px in Combobox', async () => {
    const { check } = await renderCombobox()
    expect(check).toEqual({ width: 16, height: 16 })
  })

  it('draws the check at 16px in DropdownMenu', async () => {
    const { check } = await renderDropdown()
    expect(check).toEqual({ width: 16, height: 16 })
  })

  it("makes the item as tall as Select's in Combobox", async () => {
    const select = await renderSelect()
    cleanup()
    const combobox = await renderCombobox()
    expect(combobox.item.height).toBe(select.item.height)
  })

  it("makes the item as tall as Select's in DropdownMenu", async () => {
    const select = await renderSelect()
    cleanup()
    const dropdown = await renderDropdown()
    expect(dropdown.item.height).toBe(select.item.height)
  })
})
