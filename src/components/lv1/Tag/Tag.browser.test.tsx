import { render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Tag } from './Tag'

// jsdom loads no stylesheet, so computed colours and the size of the hit area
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

function renderRemovable(props: { size?: 'sm' | 'md' | 'lg'; disabled?: boolean } = {}) {
  const { container } = render(
    <Tag onRemove={() => {}} {...props}>
      Apple
    </Tag>,
  )
  const root = container.firstChild as HTMLElement
  const button = root.querySelector('.st-tag__remove') as HTMLButtonElement
  const icon = button.querySelector('svg') as SVGElement
  return { root, button, icon }
}

describe('Tag', () => {
  describe('disabled remove button', () => {
    it('draws the × in the disabled foreground in light mode', () => {
      const { icon } = renderRemovable({ disabled: true })
      expect(getComputedStyle(icon).color).toBe(tokenColor('--color-foreground-disabled'))
    })

    it('draws the × in the disabled foreground in dark mode', () => {
      document.documentElement.classList.add('dark')
      const { icon } = renderRemovable({ disabled: true })
      expect(getComputedStyle(icon).color).toBe(tokenColor('--color-foreground-disabled'))
    })

    it('draws the × in the normal foreground when enabled', () => {
      const { icon } = renderRemovable()
      expect(getComputedStyle(icon).color).toBe(tokenColor('--color-foreground'))
    })
  })

  describe('remove button hit area', () => {
    /** The box of the `::before` hit area, measured through a probe on the button. */
    function hitArea(button: HTMLElement) {
      const before = getComputedStyle(button, '::before')
      const rect = button.getBoundingClientRect()
      const width = Number.parseFloat(before.width)
      const height = Number.parseFloat(before.height)
      return { width, height, button: rect }
    }

    it('is at least 24 × 24px on sm, although the button is drawn smaller', () => {
      const { button } = renderRemovable({ size: 'sm' })
      const area = hitArea(button)
      expect(area.button.width).toBeLessThan(24)
      expect(area.width).toBeGreaterThanOrEqual(24)
      expect(area.height).toBeGreaterThanOrEqual(24)
    })

    it('is at least 24 × 24px on md', () => {
      const area = hitArea(renderRemovable({ size: 'md' }).button)
      expect(area.width).toBeGreaterThanOrEqual(24)
      expect(area.height).toBeGreaterThanOrEqual(24)
    })

    it('is at least 24 × 24px on lg', () => {
      const area = hitArea(renderRemovable({ size: 'lg' }).button)
      expect(area.width).toBeGreaterThanOrEqual(24)
      expect(area.height).toBeGreaterThanOrEqual(24)
    })

    it('is centred on the drawn button', () => {
      const { button } = renderRemovable({ size: 'sm' })
      const before = getComputedStyle(button, '::before')
      expect(before.position).toBe('absolute')
      expect(before.top).toBe(`${button.getBoundingClientRect().height / 2}px`)
    })

    it('does not make the sm tag taller than a Badge (20px)', () => {
      const { root } = renderRemovable({ size: 'sm' })
      expect(root.getBoundingClientRect().height).toBe(20)
    })
  })
})
