import { render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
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

/** WCAG contrast of the last layer against the ones painted under it. */
function contrast(layers: string[]): number {
  const context = document.createElement('canvas').getContext('2d') as CanvasRenderingContext2D
  const paint = (color: string) => {
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data
    const [lr, lg, lb] = [r, g, b].map((channel) => {
      const c = channel / 255
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
  }
  const ink = layers[layers.length - 1]
  const under = layers.slice(0, -1).map(paint).at(-1) as number
  const over = paint(ink)
  return (Math.max(under, over) + 0.05) / (Math.min(under, over) + 0.05)
}

/** The ✕ of the first tag against the page, the field and the tag fill. */
function removeContrast(root: HTMLElement, page: string): number {
  const style = (selector: string) => getComputedStyle(root.querySelector(selector) as HTMLElement)
  return contrast([
    tokenColor(page),
    getComputedStyle(root).backgroundColor,
    style('.st-tag').backgroundColor,
    style('.st-tag__remove').color,
  ])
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

  describe('tags on the error surface', () => {
    function fillContrast() {
      const root = field({ isError: true }, { defaultValue: ['Apple'] })
      const page = tokenColor('--color-background')
      const surface = getComputedStyle(root).backgroundColor
      const fill = getComputedStyle(root.querySelector('.st-tag') as HTMLElement).backgroundColor
      return contrast([page, surface, fill])
    }

    it('stand out from the surface in light mode', () => {
      expect(fillContrast()).toBeGreaterThanOrEqual(1.12)
    })

    it('stand out from the surface in dark mode', () => {
      document.documentElement.classList.add('dark')
      expect(fillContrast()).toBeGreaterThanOrEqual(1.12)
    })
  })

  describe('position of the placeholder', () => {
    /** From the outer edge of the field to where the text starts. */
    function startGap(size: 'sm' | 'md' | 'lg') {
      const root = field({ size })
      const input = root.querySelector('input') as HTMLInputElement
      const padding = Number.parseFloat(getComputedStyle(input).paddingInlineStart)
      return input.getBoundingClientRect().left + padding - root.getBoundingClientRect().left
    }

    it('is that of Combobox and Select in sm', () => {
      expect(startGap('sm')).toBe(13)
    })

    it('is that of Combobox and Select in md', () => {
      expect(startGap('md')).toBe(17)
    })

    it('is that of Combobox and Select in lg', () => {
      expect(startGap('lg')).toBe(21)
    })
  })

  describe('remove button in the field', () => {
    const removeColor = (root: HTMLElement) =>
      getComputedStyle(root.querySelector('.st-tag__remove') as HTMLElement).color

    async function expectReadable() {
      for (const isError of [false, true]) {
        const root = field({ isError }, { defaultValue: ['Apple'] })
        expect(removeColor(root)).toBe(tokenColor('--color-foreground-muted'))
        for (const page of ['--color-background', '--color-surface']) {
          // 1.4.11 asks 3:1 of the icon; muted ink is a small-text tier, so hold 4.5.
          expect(removeContrast(root, page)).toBeGreaterThanOrEqual(4.5)
        }
      }
    }

    it('is quieter than the label and still readable in light mode', async () => {
      await expectReadable()
    })

    it('is quieter than the label and still readable in dark mode', async () => {
      document.documentElement.classList.add('dark')
      await expectReadable()
    })

    it('takes the full ink on hover', async () => {
      const root = field({}, { defaultValue: ['Apple'] })
      await userEvent.hover(root.querySelector('.st-tag__remove') as HTMLElement)
      expect(removeColor(root)).toBe(tokenColor('--color-foreground'))
    })

    it('takes the full ink on keyboard focus', async () => {
      const root = field({}, { defaultValue: ['Apple'] })
      const button = root.querySelector('.st-tag__remove') as HTMLButtonElement
      button.tabIndex = 0
      await userEvent.tab()
      expect(document.activeElement).toBe(button)
      expect(removeColor(root)).toBe(tokenColor('--color-foreground'))
    })
  })

  describe('spacing around the tags', () => {
    /** Space above and before the first tag, inside the border. */
    function gaps(size: 'sm' | 'md' | 'lg') {
      const root = field({ size }, { defaultValue: ['a'] })
      const box = root.getBoundingClientRect()
      const tag = (root.querySelector('.st-tag') as HTMLElement).getBoundingClientRect()
      return { top: tag.top - box.top - 1, start: tag.left - box.left - 1, height: box.height }
    }

    it('is even above and before the tag in sm', () => {
      expect(gaps('sm')).toEqual({ top: 5, start: 5, height: 32 })
    })

    it('is even above and before the tag in md', () => {
      expect(gaps('md')).toEqual({ top: 6, start: 6, height: 40 })
    })

    it('is even above and before the tag in lg', () => {
      expect(gaps('lg')).toEqual({ top: 8, start: 8, height: 48 })
    })
  })

  describe('height with the clear button', () => {
    const height = (size: 'sm' | 'md' | 'lg') =>
      field({ size, clearable: true }, { defaultValue: ['a'] }).getBoundingClientRect().height

    it('stays 32px in sm', () => {
      expect(height('sm')).toBe(32)
    })

    it('stays 40px in md', () => {
      expect(height('md')).toBe(40)
    })

    it('stays 48px in lg', () => {
      expect(height('lg')).toBe(48)
    })

    it('keeps a 24px target in sm', () => {
      const root = field({ size: 'sm', clearable: true }, { defaultValue: ['a'] })
      const clear = root.querySelector('.st-multi-select__clear') as HTMLElement
      expect(clear.getBoundingClientRect().height).toBe(24)
    })
  })

  describe('position of the chevron', () => {
    /** From the icon to the outer edge of the field: end padding plus the 1px border. */
    function endGap(size: 'sm' | 'md' | 'lg') {
      const root = field({ size, clearable: true }, { defaultValue: ['a'] })
      const icon = root.querySelector('.st-multi-select__icon') as SVGElement
      return root.getBoundingClientRect().right - icon.getBoundingClientRect().right
    }

    it('is that of Combobox and Select in sm', () => {
      expect(endGap('sm')).toBe(13)
    })

    it('is that of Combobox and Select in md', () => {
      expect(endGap('md')).toBe(17)
    })

    it('is that of Combobox and Select in lg', () => {
      expect(endGap('lg')).toBe(21)
    })
  })

  describe('text of the tags in the field', () => {
    function measure(size: 'sm' | 'md' | 'lg') {
      const root = field({ size }, { defaultValue: ['a'] })
      const tag = root.querySelector('.st-tag') as HTMLElement
      const input = root.querySelector('input') as HTMLInputElement
      const [tagStyle, inputStyle] = [getComputedStyle(tag), getComputedStyle(input)]
      expect(tagStyle.fontSize).toBe(inputStyle.fontSize)
      expect(tagStyle.fontWeight).toBe(inputStyle.fontWeight)
      return tag.getBoundingClientRect().height
    }

    it('matches the input in sm and stays 20px tall', () => {
      expect(measure('sm')).toBe(20)
    })

    it('matches the input in md and stays 26px tall', () => {
      expect(measure('md')).toBe(26)
    })

    it('matches the input in lg and stays 30px tall', () => {
      expect(measure('lg')).toBe(30)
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
