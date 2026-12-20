import { render, screen } from '@testing-library/react'
import { createRef, StrictMode } from 'react'
import { beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { resetWarnOnce } from '../../../lib/warn-once'
import { Avatar, type AvatarProps, type AvatarStatus } from './Avatar'

// Note: Radix mounts the <img> only after the image reports `loaded`, and jsdom
// never loads images / fires the load event — so in unit tests the fallback is
// always what renders. The image element and the image→fallback swap are covered
// in a real browser by Avatar.vrt.spec.ts (the interaction test), not here.

// Wrappers a consumer would write against the public types. They live at module
// level so that `pnpm typecheck` checks them (and biome allows them).
function Wrapper(props: AvatarProps) {
  return <Avatar {...props} />
}
function OmitWrapper(props: Omit<AvatarProps, 'size'>) {
  return <Avatar {...props} size="sm" />
}
interface ExtendedAvatarProps extends AvatarProps {
  extra?: number
}
function ExtWrapper({ extra: _extra, ...props }: ExtendedAvatarProps) {
  return <Avatar {...props} />
}

describe('Avatar', () => {
  // Warnings are deduped per cause across the module; each test starts fresh.
  beforeEach(() => resetWarnOnce())

  it('renders the fallback initials', () => {
    render(<Avatar fallback="JD" />)
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('applies the default size class (md) to the root', () => {
    const { container } = render(<Avatar fallback="JD" />)
    expect(container.firstChild).toHaveClass('st-avatar', 'st-avatar--md')
  })

  it('applies a distinct class for each size', () => {
    const { container: sm } = render(<Avatar fallback="JD" size="sm" />)
    expect(sm.firstChild).toHaveClass('st-avatar--sm')

    const { container: lg } = render(<Avatar fallback="JD" size="lg" />)
    expect(lg.firstChild).toHaveClass('st-avatar--lg')
  })

  it('forwards className to the root element', () => {
    const { container } = render(<Avatar fallback="JD" className="custom-class" />)
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('forwards ref to the root element', () => {
    const ref = createRef<HTMLSpanElement>()
    render(<Avatar fallback="JD" ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLSpanElement)
  })

  it('forwards data-* and other HTML attributes (testid pass-through)', () => {
    // component-testid-guideline.md — every lv1 forwards `...props` to its root.
    render(<Avatar fallback="JD" data-testid="my-avatar" />)
    expect(screen.getByTestId('my-avatar')).toBeInTheDocument()
  })

  it('forwards aria-label to the root for a fallback-only accessible name', () => {
    render(<Avatar fallback="JD" aria-label="John Doe" data-testid="named" />)
    expect(screen.getByTestId('named')).toHaveAttribute('aria-label', 'John Doe')
  })

  describe('alt accessibility warning', () => {
    it('warns when src is provided without alt', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<Avatar src="/u.jpg" fallback="JD" />)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('without `alt`'))
      warn.mockRestore()
    })

    it('does not warn when alt is provided', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<Avatar src="/u.jpg" alt="Jane Doe" fallback="JD" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })

    it('does not warn for an explicit empty alt (decorative)', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<Avatar src="/u.jpg" alt="" fallback="JD" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })

    it('does not warn when there is no image (fallback only)', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<Avatar fallback="JD" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })
  })

  describe('class API', () => {
    it('emits the root + fallback sub-element classes', () => {
      const { container } = render(<Avatar fallback="JD" size="lg" />)
      const root = container.firstChild as HTMLElement
      expect(root).toHaveClass('st-avatar', 'st-avatar--lg')
      expect(root.querySelector('.st-avatar__fallback')).not.toBeNull()
    })
  })

  describe('status dot', () => {
    it('renders no dot when status is omitted', () => {
      const { container } = render(<Avatar fallback="JD" />)
      expect(container.querySelector('.st-avatar__status')).toBeNull()
    })

    it('renders a dot named by statusLabel', () => {
      render(<Avatar fallback="JD" status="online" statusLabel="Online" />)
      expect(screen.getByRole('img', { name: 'Online' })).toHaveClass('st-avatar__status')
    })

    it('puts each status in data-status', () => {
      const values = (['online', 'away', 'busy', 'offline'] as const).map((status) => {
        const { container, unmount } = render(
          <Avatar fallback="JD" status={status} statusLabel={status} />,
        )
        const value = container.querySelector('.st-avatar__status')?.getAttribute('data-status')
        unmount()
        return value
      })
      expect(values).toEqual(['online', 'away', 'busy', 'offline'])
    })

    it('draws the dot as a direct child of the root, and ref stays on the root', () => {
      const ref = createRef<HTMLSpanElement>()
      const { container } = render(
        <Avatar fallback="JD" status="busy" statusLabel="Busy" ref={ref} />,
      )
      expect(ref.current).toBe(container.firstChild)
      expect(
        Array.from((container.firstChild as HTMLElement).children).some((c) =>
          c.classList.contains('st-avatar__status'),
        ),
      ).toBe(true)
    })

    it('does not put data-testid on the dot', () => {
      render(<Avatar fallback="JD" status="online" statusLabel="Online" data-testid="a" />)
      expect(screen.getByRole('img', { name: 'Online' })).not.toHaveAttribute('data-testid')
    })

    it('warns and hides the dot from assistive technology when statusLabel is empty', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { container } = render(<Avatar fallback="JD" status="online" statusLabel="" />)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('statusLabel'))
      const dot = container.querySelector('.st-avatar__status')
      expect(dot).toHaveAttribute('aria-hidden', 'true')
      expect(dot).not.toHaveAttribute('role')
      warn.mockRestore()
    })

    it('does not warn when statusLabel is given', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<Avatar fallback="JD" status="away" statusLabel="Away" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })

    it('warns and hides the dot from assistive technology when statusLabel is missing', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { container } = render(<Avatar fallback="JD" status="online" />)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('statusLabel'))
      const dot = container.querySelector('.st-avatar__status')
      expect(dot).toHaveAttribute('aria-hidden', 'true')
      expect(dot).not.toHaveAttribute('role')
      expect(dot).not.toHaveAttribute('aria-label')
      warn.mockRestore()
    })

    it('warns and hides the dot when statusLabel is only whitespace', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { container } = render(<Avatar fallback="JD" status="busy" statusLabel="   " />)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('statusLabel'))
      expect(container.querySelector('.st-avatar__status')).toHaveAttribute('aria-hidden', 'true')
      warn.mockRestore()
    })

    it('does not warn without a status, even when statusLabel is missing', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<Avatar fallback="JD" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })
  })

  describe('warning dedupe', () => {
    it('warns once for many avatars that lack statusLabel', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(
        <>
          {Array.from({ length: 20 }, (_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static list in a test
            <Avatar key={i} fallback="JD" status="online" />
          ))}
        </>,
      )
      expect(warn).toHaveBeenCalledTimes(1)
      warn.mockRestore()
    })

    it('warns once under StrictMode, which renders and runs effects twice', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(
        <StrictMode>
          <Avatar fallback="JD" status="online" />
        </StrictMode>,
      )
      expect(warn).toHaveBeenCalledTimes(1)
      warn.mockRestore()
    })

    it('does not warn again on a re-render', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { rerender } = render(<Avatar fallback="JD" status="online" />)
      rerender(<Avatar fallback="JD" status="online" size="lg" />)
      expect(warn).toHaveBeenCalledTimes(1)
      warn.mockRestore()
    })

    it('warns once about a missing alt across many avatars, re-renders and StrictMode', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { rerender } = render(
        <StrictMode>
          <Avatar src="/a.jpg" fallback="A" />
          <Avatar src="/b.jpg" fallback="B" />
        </StrictMode>,
      )
      rerender(
        <StrictMode>
          <Avatar src="/a.jpg" fallback="A" size="lg" />
          <Avatar src="/b.jpg" fallback="B" />
        </StrictMode>,
      )
      expect(warn).toHaveBeenCalledTimes(1)
      warn.mockRestore()
    })

    it('still warns about alt and statusLabel separately (different causes)', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<Avatar src="/a.jpg" fallback="A" status="online" />)
      expect(warn).toHaveBeenCalledTimes(2)
      warn.mockRestore()
    })
  })

  // AvatarProps stays an `interface` and status / statusLabel stay optional, so
  // every type a consumer already built on it keeps compiling (api-stability.md:
  // a minor must be additive). `pnpm typecheck` is what runs these.
  describe('AvatarProps compatibility (types)', () => {
    it('can be extended with `interface X extends AvatarProps`', () => {
      interface MyAvatarProps extends AvatarProps {
        extra?: number
      }
      expectTypeOf<MyAvatarProps>().toMatchTypeOf<AvatarProps>()
      expectTypeOf<MyAvatarProps['status']>().toEqualTypeOf<AvatarStatus | undefined>()
    })

    it('can be narrowed with Omit and Pick', () => {
      type WithoutSize = Omit<AvatarProps, 'size'>
      type OnlyStatus = Pick<AvatarProps, 'status' | 'statusLabel'>
      expectTypeOf<WithoutSize>().not.toHaveProperty('size')
      expectTypeOf<OnlyStatus>().toEqualTypeOf<{
        status?: AvatarStatus | undefined
        statusLabel?: string | undefined
      }>()
    })

    it('can be spread into <Avatar> from a wrapper, an Omit and an extended type', () => {
      render(
        <>
          <Wrapper fallback="A" status="online" statusLabel="Online" />
          <OmitWrapper fallback="B" />
          <ExtWrapper fallback="C" />
        </>,
      )
      expect(screen.getByRole('img', { name: 'Online' })).toBeInTheDocument()
    })

    it('does not make statusLabel a type error (the check is a dev-time warning)', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const props: AvatarProps = { fallback: 'JD', status: 'online' }
      render(<Avatar {...props} />)
      warn.mockRestore()
    })

    it('still rejects a status value outside the four', () => {
      // @ts-expect-error not a status
      const bad: AvatarProps = { status: 'bogus' }
      expect(bad).toBeDefined()
    })
  })
})
