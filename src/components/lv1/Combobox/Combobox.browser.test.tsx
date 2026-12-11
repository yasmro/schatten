import { render } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from './Combobox'

// Computed colours and the focus ring of the open panel. jsdom loads no
// stylesheet, so this runs in a real browser (#650).

beforeAll(() => {
  // Read the settled values, not mid-transition or mid-animation ones.
  const style = document.createElement('style')
  style.textContent =
    '*, *::before, *::after { transition: none !important; animation: none !important }'
  document.head.append(style)
})

afterEach(() => {
  document.documentElement.classList.remove('dark')
})

/** The colour a token resolves to, as the browser computes it. */
function tokenColor(token: string): string {
  const probe = document.createElement('span')
  probe.style.color = `var(${token})`
  document.body.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

type Mode = 'light' | 'dark'

function renderOpen(mode: Mode) {
  if (mode === 'dark') document.documentElement.classList.add('dark')
  render(
    <Combobox defaultOpen defaultValue="apple">
      <ComboboxTrigger aria-label="Fruit">
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput placeholder="Search fruit" />
        <ComboboxList>
          <ComboboxItem value="apple">Apple</ComboboxItem>
          <ComboboxItem value="pear" disabled>
            Pear
          </ComboboxItem>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>,
  )
  const item = (name: string) =>
    [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
      (option) => option.textContent === name,
    ) as HTMLElement
  return {
    highlighted: item('Apple'),
    disabled: item('Pear'),
    search: document.querySelector('.st-combobox__search') as HTMLElement,
  }
}

function expectItemColors(mode: Mode) {
  const { highlighted, disabled } = renderOpen(mode)
  expect(highlighted.hasAttribute('data-highlighted')).toBe(true)
  expect(getComputedStyle(highlighted).backgroundColor).toBe(tokenColor('--color-surface-hover'))
  expect(getComputedStyle(disabled).color).toBe(tokenColor('--color-foreground-disabled'))
}

// Titles are written out per mode, not with describe.each: the test catalog
// lists browser tests without running them, so a `%s` template would show up
// unexpanded in the Storybook Tests tab.
describe('Combobox', () => {
  describe('open panel, light', () => {
    it('paints the highlighted item and the disabled item from their tokens', () => {
      expectItemColors('light')
    })
  })

  describe('open panel, dark', () => {
    it('paints the highlighted item and the disabled item from their tokens', () => {
      expectItemColors('dark')
    })
  })

  describe('search field focus', () => {
    it('draws an inset ring in --color-ring while the input has focus', () => {
      const { search } = renderOpen('light')
      expect(document.activeElement).toBe(search.querySelector('input'))
      const ring = tokenColor('--color-ring')
      expect(getComputedStyle(search).boxShadow).toBe(`${ring} 0px 0px 0px 2px inset`)
    })
  })
})
