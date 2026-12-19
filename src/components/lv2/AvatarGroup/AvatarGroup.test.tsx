import { cleanup, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AvatarGroup, type AvatarGroupItem } from './AvatarGroup'

afterEach(cleanup)

function people(count: number): AvatarGroupItem[] {
  return Array.from({ length: count }, (_, i) => ({
    name: `Person ${i + 1}`,
    fallback: `P${i + 1}`,
  }))
}

function spyWarn() {
  return vi.spyOn(console, 'warn').mockImplementation(() => {})
}

describe('AvatarGroup', () => {
  it('names each member by `name`', () => {
    render(<AvatarGroup items={people(3)} aria-label="Team" />)
    expect(screen.getAllByRole('img').map((el) => el.getAttribute('aria-label'))).toEqual([
      'Person 1',
      'Person 2',
      'Person 3',
    ])
  })

  it('renders nothing for an empty list', () => {
    const { container } = render(<AvatarGroup items={[]} aria-label="Team" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('forwards ref to the root element', () => {
    const ref = createRef<HTMLDivElement>()
    render(<AvatarGroup ref={ref} items={people(1)} aria-label="Team" data-testid="root" />)
    expect(ref.current).toBe(screen.getByTestId('root'))
  })

  it('forwards className and data-testid to the root', () => {
    render(
      <AvatarGroup items={people(1)} aria-label="Team" className="custom" data-testid="root" />,
    )
    expect(screen.getByTestId('root')).toHaveClass(
      'st-avatar-group',
      'st-avatar-group--md',
      'custom',
    )
  })

  describe('accessible name of the group', () => {
    it('is the group role named by aria-label', () => {
      render(<AvatarGroup items={people(2)} aria-label="Project members" />)
      expect(screen.getByRole('group', { name: 'Project members' })).toBeInTheDocument()
    })

    it('is the group role named by aria-labelledby', () => {
      render(
        <>
          <h2 id="heading">Reviewers</h2>
          <AvatarGroup items={people(2)} aria-labelledby="heading" />
        </>,
      )
      expect(screen.getByRole('group', { name: 'Reviewers' })).toBeInTheDocument()
    })

    it('warns outside production when no name is given', () => {
      const warn = spyWarn()
      render(<AvatarGroup items={people(2)} />)
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('`aria-label` or `aria-labelledby`'),
      )
      warn.mockRestore()
    })

    it('does not warn when a name is given', () => {
      const warn = spyWarn()
      render(<AvatarGroup items={people(2)} aria-label="Team" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })
  })

  describe('max', () => {
    it('folds the rest into a "+N" chip named by overflowLabel', () => {
      render(<AvatarGroup items={people(5)} max={3} aria-label="Team" />)
      expect(screen.getAllByRole('img')).toHaveLength(4)
      expect(screen.getByRole('img', { name: '2 more' })).toHaveTextContent('+2')
    })

    it('shows no chip when the list fits', () => {
      render(<AvatarGroup items={people(3)} max={3} aria-label="Team" />)
      expect(screen.getAllByRole('img')).toHaveLength(3)
      expect(screen.queryByText(/^\+/)).not.toBeInTheDocument()
    })

    it('shows no chip without max', () => {
      render(<AvatarGroup items={people(30)} aria-label="Team" />)
      expect(screen.getAllByRole('img')).toHaveLength(30)
    })

    it('shows "+1" when exactly one member is over', () => {
      render(<AvatarGroup items={people(4)} max={3} aria-label="Team" />)
      expect(screen.getByRole('img', { name: '1 more' })).toHaveTextContent('+1')
    })

    it.each([0, -1, 2.5, Number.NaN])('ignores max=%s with a warning and shows everyone', (max) => {
      const warn = spyWarn()
      render(<AvatarGroup items={people(4)} max={max} aria-label="Team" />)
      expect(screen.getAllByRole('img')).toHaveLength(4)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('`max` must be a whole number'))
      warn.mockRestore()
    })
  })

  describe('chip text', () => {
    it('shows 99+ from 100 members up', () => {
      render(<AvatarGroup items={people(103)} max={3} aria-label="Team" />)
      expect(screen.getByRole('img', { name: '100 more' })).toHaveTextContent('99+')
    })

    it('shows +99 for 99 folded members', () => {
      render(<AvatarGroup items={people(102)} max={3} aria-label="Team" />)
      expect(screen.getByRole('img', { name: '99 more' })).toHaveTextContent('+99')
    })

    it('lets overflowLabel and formatCount be replaced', () => {
      render(
        <AvatarGroup
          items={people(5)}
          max={2}
          aria-label="Team"
          overflowLabel={(n) => `他 ${n} 人`}
          formatCount={(n) => `${n}+`}
        />,
      )
      expect(screen.getByRole('img', { name: '他 3 人' })).toHaveTextContent('3+')
    })
  })

  describe('size', () => {
    it.each(['sm', 'md', 'lg'] as const)('gives the root and every avatar the %s size', (size) => {
      render(
        <AvatarGroup items={people(5)} max={2} size={size} aria-label="Team" data-testid="root" />,
      )
      expect(screen.getByTestId('root')).toHaveClass(`st-avatar-group--${size}`)
      const avatars = screen.getAllByRole('img')
      expect(avatars).toHaveLength(3)
      for (const avatar of avatars) expect(avatar).toHaveClass(`st-avatar--${size}`)
    })
  })

  describe('keys', () => {
    it('renders without a React warning when id is omitted or given', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(
        <AvatarGroup
          items={[{ id: 'a', name: 'A' }, { name: 'B' }, { name: 'C' }]}
          aria-label="Team"
        />,
      )
      expect(error).not.toHaveBeenCalled()
      error.mockRestore()
    })
  })

  describe('keys (id mixed with position)', () => {
    it('does not collide when one id equals the position of an item without id', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(
        <AvatarGroup
          items={[{ name: 'A' }, { name: 'B' }, { id: '1', name: 'C' }]}
          aria-label="T"
        />,
      )
      expect(error).not.toHaveBeenCalled()
      error.mockRestore()
    })
  })

  it('does not trigger the Avatar alt warning for members with an image', () => {
    const warn = spyWarn()
    render(
      <AvatarGroup
        items={[{ name: 'Alice', src: 'data:image/gif;base64,R0lGOD' }]}
        aria-label="T"
      />,
    )
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })

  it('puts no focusable element in the group', () => {
    render(<AvatarGroup items={people(5)} max={2} aria-label="Team" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
