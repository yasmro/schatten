import { render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { MultiSelect, MultiSelectTrigger, type MultiSelectTriggerProps } from './MultiSelect'

// jsdom loads no stylesheet, so computed colours and the layout of wrapping tags
// are only visible in a real browser (#650).

/** The colour a token resolves to, as the browser computes it. */
function tokenColor(token: string): string {
  const probe = document.createElement('span')
  probe.style.color = `var(${token})`
  document.body.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

afterEach(() => {
  document.documentElement.classList.remove('dark')
})

function field(
  props: MultiSelectTriggerProps = {},
  root: { defaultValue?: string[]; disabled?: boolean } = {},
) {
  const { container } = render(
    <div style={{ width: '20rem' }}>
      <MultiSelect {...root}>
        <MultiSelectTrigger aria-label="Fruits" {...props} />
      </MultiSelect>
    </div>,
  )
  return container.querySelector('.st-multi-select__trigger') as HTMLElement
}

describe('MultiSelect', () => {
  describe('border colour', () => {
    it('uses the strong border at rest', () => {
      expect(getComputedStyle(field()).borderTopColor).toBe(tokenColor('--color-border-strong'))
    })

    it('uses the error border with isError', () => {
      expect(getComputedStyle(field({ isError: true })).borderTopColor).toBe(
        tokenColor('--color-error'),
      )
    })

    it('uses the disabled border when disabled, in dark mode too', () => {
      document.documentElement.classList.add('dark')
      expect(getComputedStyle(field({}, { disabled: true })).borderTopColor).toBe(
        tokenColor('--color-border-disabled'),
      )
    })

    it('keeps the resting surface for the read-only input of a select-only field', () => {
      expect(getComputedStyle(field()).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    })
  })

  describe('tags in the field', () => {
    const tagStyle = (root: HTMLElement) =>
      getComputedStyle(root.querySelector('.st-tag') as HTMLElement)

    it('have a faint fill and no visible border', () => {
      const style = tagStyle(field({}, { defaultValue: ['Apple'] }))
      expect(style.borderTopColor).toBe('rgba(0, 0, 0, 0)')
      expect(style.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    })

    it('keep the fill and no border when disabled, in dark mode too', () => {
      document.documentElement.classList.add('dark')
      const style = tagStyle(field({}, { defaultValue: ['Apple'], disabled: true }))
      expect(style.borderTopColor).toBe('rgba(0, 0, 0, 0)')
      expect(style.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    })
  })

  describe('layout', () => {
    it('wraps the tags and grows the field instead of overflowing', () => {
      const many = Array.from({ length: 40 }, (_, i) => `value-${i}`)
      const root = field({ clearable: true }, { defaultValue: many })
      expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth)
      expect(root.getBoundingClientRect().height).toBeGreaterThan(80)
    })

    it('does not give a select-only input a line of its own', () => {
      const root = field({ size: 'lg', clearable: true }, { defaultValue: ['Apple', 'Cherry'] })
      const input = root.querySelector('input') as HTMLInputElement
      const tag = root.querySelector('.st-tag') as HTMLElement
      expect(input.getBoundingClientRect().top).toBeLessThan(tag.getBoundingClientRect().bottom)
    })

    it('keeps the chevron inside the field', () => {
      const root = field({ clearable: true }, { defaultValue: ['a', 'b'] })
      const icon = root.querySelector('.st-multi-select__icon') as SVGElement
      expect(icon.getBoundingClientRect().right).toBeLessThanOrEqual(
        root.getBoundingClientRect().right,
      )
    })

    it('has the heights of Input while nothing is selected', () => {
      expect(field({ size: 'md' }).getBoundingClientRect().height).toBe(40)
    })
  })
})
