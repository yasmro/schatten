import { render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { TagsInput } from './TagsInput'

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

function field(props: Parameters<typeof TagsInput>[0] = {}) {
  const { container } = render(<TagsInput aria-label="Keywords" {...props} />)
  return container.firstChild as HTMLElement
}

describe('TagsInput', () => {
  describe('border colour', () => {
    it('uses the strong border at rest', () => {
      expect(getComputedStyle(field()).borderTopColor).toBe(tokenColor('--color-border-strong'))
    })

    it('uses the error border with isError', () => {
      expect(getComputedStyle(field({ isError: true })).borderTopColor).toBe(
        tokenColor('--color-error'),
      )
    })

    it('uses the disabled border when disabled', () => {
      expect(getComputedStyle(field({ disabled: true })).borderTopColor).toBe(
        tokenColor('--color-border-disabled'),
      )
    })

    it('uses the read-only surface when read-only', () => {
      expect(getComputedStyle(field({ readOnly: true })).backgroundColor).toBe(
        tokenColor('--color-surface-readonly'),
      )
    })

    it('uses the disabled border in dark mode too', () => {
      document.documentElement.classList.add('dark')
      expect(getComputedStyle(field({ disabled: true })).borderTopColor).toBe(
        tokenColor('--color-border-disabled'),
      )
    })
  })

  describe('tags in the field', () => {
    const tagStyle = (root: HTMLElement) =>
      getComputedStyle(root.querySelector('.st-tag') as HTMLElement)

    it('have a faint fill and no visible border', () => {
      const style = tagStyle(field({ defaultValue: ['a'] }))
      expect(style.borderTopColor).toBe('rgba(0, 0, 0, 0)')
      expect(style.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    })

    it('keep the fill and no border when disabled, in dark mode too', () => {
      document.documentElement.classList.add('dark')
      const style = tagStyle(field({ defaultValue: ['a'], disabled: true }))
      expect(style.borderTopColor).toBe('rgba(0, 0, 0, 0)')
      expect(style.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    })
  })

  describe('tags on the error surface', () => {
    function fill() {
      const root = field({ defaultValue: ['a'], isError: true })
      return getComputedStyle(root.querySelector('.st-tag') as HTMLElement).backgroundColor
    }

    it('take a shade of the ink in light mode', () => {
      expect(fill()).toContain('0.08')
    })

    it('take a shade of the ink in dark mode', () => {
      document.documentElement.classList.add('dark')
      expect(fill()).toContain('0.08')
    })
  })

  describe('spacing around the tags', () => {
    /** Space above and before the first tag, inside the border. */
    function gaps(size: 'sm' | 'md' | 'lg') {
      const root = field({ size, defaultValue: ['a'] })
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

    it('keeps a read-only tag distinct from the read-only surface', () => {
      const root = field({ defaultValue: ['a'], readOnly: true })
      const tag = root.querySelector('.st-tag') as HTMLElement
      expect(getComputedStyle(tag).backgroundColor).toBe(tokenColor('--color-surface-hover'))
    })
  })

  describe('text of the tags in the field', () => {
    function measure(size: 'sm' | 'md' | 'lg') {
      const root = field({ size, defaultValue: ['a'] })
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
    it('puts the input on the same line as the tags while they fit', () => {
      const root = field({ defaultValue: ['a', 'b'] })
      const input = root.querySelector('input') as HTMLInputElement
      const lastTag = root.querySelectorAll('.st-tag')[1] as HTMLElement
      expect(input.getBoundingClientRect().top).toBeLessThan(lastTag.getBoundingClientRect().bottom)
    })

    it('wraps the tags and grows the field instead of overflowing', () => {
      const many = Array.from({ length: 60 }, (_, i) => `tag-${i}`)
      const root = field({ defaultValue: many })
      expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth)
      expect(root.getBoundingClientRect().height).toBeGreaterThan(80)
    })

    it('keeps the list a list although its box is display: contents', () => {
      const root = field({ defaultValue: ['a'] })
      const list = root.querySelector('ul') as HTMLElement
      expect(getComputedStyle(list).display).toBe('contents')
      expect(list.getAttribute('role')).toBe('list')
    })
  })

  describe('refused words', () => {
    function setup() {
      const onReject = vi.fn()
      const { container } = render(
        <>
          <textarea aria-label="Source" />
          <TagsInput aria-label="Keywords" defaultValue={['react', 'vue']} onReject={onReject} />
        </>,
      )
      const source = container.querySelector('textarea') as HTMLTextAreaElement
      const input = container.querySelector('input') as HTMLInputElement
      const tags = () => [...container.querySelectorAll('.st-tag')].map((tag) => tag.textContent)
      return { source, input, tags, onReject }
    }

    it('stay in the input after a real paste, joined by the delimiter', async () => {
      const { source, input, tags, onReject } = setup()
      await userEvent.type(source, 'react,vue,solid')
      await userEvent.tripleClick(source)
      await userEvent.copy()
      await userEvent.click(input)
      await userEvent.paste()
      await expect.poll(() => input.value).toBe('react,vue')
      expect(tags()).toEqual(['react', 'vue', 'solid'])
      expect(onReject).toHaveBeenCalledTimes(2)
    })

    it('are not reported on every key after a typed delimiter', async () => {
      const { input, tags, onReject } = setup()
      await userEvent.type(input, 'react,solid')
      expect(input.value).toBe('react,solid')
      expect(tags()).toEqual(['react', 'vue'])
      expect(onReject).toHaveBeenCalledTimes(1)
    })

    it('can be edited in the middle without the caret moving', async () => {
      const { input, onReject } = setup()
      await userEvent.type(input, 'react,solid')
      input.setSelectionRange(2, 2)
      await userEvent.keyboard('XY')
      expect(input.value).toBe('reXYact,solid')
      expect(input.selectionStart).toBe(4)
      expect(onReject).toHaveBeenCalledTimes(1)
    })
  })
})
