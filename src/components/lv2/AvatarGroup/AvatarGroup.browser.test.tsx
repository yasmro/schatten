import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { AvatarGroup } from './AvatarGroup'

// jsdom loads no stylesheet, so the overlap, the stacking and the ring are
// checked in a real browser (#650).

const items = [
  { name: 'Alice', fallback: 'A' },
  { name: 'Bob', fallback: 'B' },
  { name: 'Carol', fallback: 'C' },
]

// Quarter of the avatar diameter, in px (16px root font size).
const OVERLAP = { sm: 8, md: 10, lg: 12 } as const

afterEach(() => {
  document.documentElement.classList.remove('dark')
  document.documentElement.removeAttribute('dir')
})

function tokenColor(token: string): string {
  const probe = document.createElement('span')
  probe.style.color = `var(${token})`
  document.body.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

function avatars() {
  return screen.getAllByRole('img')
}

describe('AvatarGroup', () => {
  describe('overlap', () => {
    function checkOverlap(size: 'sm' | 'md' | 'lg') {
      render(<AvatarGroup items={items} size={size} aria-label="Team" />)
      const [first, second] = avatars().map((el) => el.getBoundingClientRect())
      expect(Math.round(first.right - second.left)).toBe(OVERLAP[size])
    }

    it('pulls the second avatar in by a quarter of its size at sm', () => checkOverlap('sm'))
    it('pulls the second avatar in by a quarter of its size at md', () => checkOverlap('md'))
    it('pulls the second avatar in by a quarter of its size at lg', () => checkOverlap('lg'))

    it('does not pull the first avatar', () => {
      render(<AvatarGroup items={items} aria-label="Team" />)
      expect(getComputedStyle(avatars()[0]).marginInlineStart).toBe('0px')
    })
  })

  describe('stacking', () => {
    it('puts the later avatar on top where two overlap', () => {
      render(<AvatarGroup items={items} size="md" aria-label="Team" />)
      const [first, second] = avatars()
      const a = first.getBoundingClientRect()
      const b = second.getBoundingClientRect()
      const x = (a.right + b.left) / 2
      const y = (a.top + a.bottom) / 2
      const top = document.elementFromPoint(x, y)
      expect(second.contains(top)).toBe(true)
    })
  })

  describe('ring between avatars', () => {
    function ringColor(mode: 'light' | 'dark') {
      if (mode === 'dark') document.documentElement.classList.add('dark')
      render(<AvatarGroup items={items} aria-label="Team" />)
      return getComputedStyle(avatars()[1]).boxShadow
    }

    it('is the background colour in light mode', () => {
      expect(ringColor('light')).toContain(tokenColor('--color-background'))
    })

    it('is the background colour in dark mode', () => {
      expect(ringColor('dark')).toContain(tokenColor('--color-background'))
    })
  })

  describe('direction', () => {
    it('overlaps toward the other side in rtl', () => {
      document.documentElement.setAttribute('dir', 'rtl')
      render(<AvatarGroup items={items} size="md" aria-label="Team" />)
      const [first, second] = avatars().map((el) => el.getBoundingClientRect())
      expect(Math.round(second.right - first.left)).toBe(OVERLAP.md)
    })
  })
})
