import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Inbox } from 'lucide-react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { sidebarLinkVariants } from '../../../variants/sidebar'
import { Sidebar, SidebarGroup, SidebarItem, SidebarLink } from './Sidebar'

function BasicSidebar(props: { label?: string; current?: string }) {
  const links = ['Profile', 'Billing']
  return (
    <Sidebar aria-label="Account">
      <SidebarGroup label={props.label}>
        {links.map((text) => (
          <SidebarItem key={text}>
            <SidebarLink
              href={`/${text.toLowerCase()}`}
              aria-current={props.current === text ? 'page' : undefined}
              label={text}
            />
          </SidebarItem>
        ))}
      </SidebarGroup>
    </Sidebar>
  )
}

describe('Sidebar', () => {
  describe('root', () => {
    it('is a navigation landmark named by aria-label', () => {
      render(<Sidebar aria-label="Docs" />)
      expect(screen.getByRole('navigation', { name: 'Docs' })).toBeInTheDocument()
    })

    it('forwards className, children and data-testid', () => {
      render(
        <Sidebar className="custom" data-testid="el">
          content
        </Sidebar>,
      )
      const el = screen.getByTestId('el')
      expect(el.tagName).toBe('NAV')
      expect(el).toHaveClass('st-sidebar', 'custom')
      expect(el).toHaveTextContent('content')
    })

    it('forwards ref to the nav element', () => {
      const ref = createRef<HTMLElement>()
      render(<Sidebar ref={ref} data-testid="el" />)
      expect(ref.current).toBe(screen.getByTestId('el'))
    })
  })

  describe('SidebarGroup', () => {
    it('names the list with its label', () => {
      render(<BasicSidebar label="Settings" />)
      const list = screen.getByRole('list', { name: 'Settings' })
      expect(list).toHaveClass('st-sidebar__list')
      expect(screen.getByText('Settings')).toHaveClass('st-sidebar__group-label')
    })

    it('renders an unnamed list and no label element without a label', () => {
      const { container } = render(<BasicSidebar />)
      expect(screen.getByRole('list')).not.toHaveAttribute('aria-labelledby')
      expect(container.querySelector('.st-sidebar__group-label')).toBeNull()
    })

    it('treats an empty string as no label', () => {
      const { container } = render(<BasicSidebar label="" />)
      expect(screen.getByRole('list')).not.toHaveAttribute('aria-labelledby')
      expect(container.querySelector('.st-sidebar__group-label')).toBeNull()
    })

    it('treats a boolean as no label', () => {
      const { container } = render(<SidebarGroup label={true} />)
      expect(screen.getByRole('list')).not.toHaveAttribute('aria-labelledby')
      expect(container.querySelector('.st-sidebar__group-label')).toBeNull()
    })

    it('gives each group its own label id', () => {
      render(
        <Sidebar aria-label="Docs">
          <SidebarGroup label="Guides" />
          <SidebarGroup label="Reference" />
        </Sidebar>,
      )
      expect(screen.getByRole('list', { name: 'Guides' })).not.toBe(
        screen.getByRole('list', { name: 'Reference' }),
      )
    })

    it('does not add a heading to the page outline', () => {
      render(<BasicSidebar label="Settings" />)
      expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    })

    it('forwards className and data-testid to the outer div', () => {
      render(<SidebarGroup className="custom" data-testid="el" label="Settings" />)
      const el = screen.getByTestId('el')
      expect(el.tagName).toBe('DIV')
      expect(el).toHaveClass('st-sidebar__group', 'custom')
    })

    it('forwards ref to the outer div', () => {
      const ref = createRef<HTMLDivElement>()
      render(<SidebarGroup ref={ref} data-testid="el" />)
      expect(ref.current).toBe(screen.getByTestId('el'))
    })
  })

  describe('name of the group list', () => {
    it('names the list with aria-label when there is no label', () => {
      render(<SidebarGroup aria-label="Settings" />)
      expect(screen.getByRole('list', { name: 'Settings' })).toBeInTheDocument()
    })

    it('names the list with aria-labelledby when there is no label', () => {
      render(
        <>
          <span id="outside">Account</span>
          <SidebarGroup aria-labelledby="outside" />
        </>,
      )
      expect(screen.getByRole('list', { name: 'Account' })).toBeInTheDocument()
    })

    it('does not leave the naming attributes on the outer div', () => {
      render(<SidebarGroup data-testid="el" aria-label="Settings" aria-labelledby="outside" />)
      expect(screen.getByTestId('el')).not.toHaveAttribute('aria-label')
      expect(screen.getByTestId('el')).not.toHaveAttribute('aria-labelledby')
    })

    it('prefers aria-label over the visible label', () => {
      render(<SidebarGroup label="Guides" aria-label="Product guides" />)
      expect(screen.getByRole('list', { name: 'Product guides' })).not.toHaveAttribute(
        'aria-labelledby',
      )
    })

    it('prefers aria-labelledby over the visible label', () => {
      render(
        <>
          <span id="outside">Account</span>
          <SidebarGroup label="Guides" aria-labelledby="outside" />
        </>,
      )
      expect(screen.getByRole('list', { name: 'Account' })).toBeInTheDocument()
    })

    it('falls back to the visible label when the naming attributes are blank', () => {
      // An empty id list, e.g. built from ids that are not rendered.
      const noIds = [].join(' ')
      render(<SidebarGroup label="Guides" aria-label="  " aria-labelledby={noIds} />)
      const list = screen.getByRole('list', { name: 'Guides' })
      expect(list).not.toHaveAttribute('aria-label')
    })
  })

  describe('description of the group list', () => {
    it('describes the list with aria-describedby', () => {
      render(
        <>
          <p id="hint">Visible to admins only</p>
          <SidebarGroup label="Settings" aria-describedby="hint" />
        </>,
      )
      expect(screen.getByRole('list', { name: 'Settings' })).toHaveAccessibleDescription(
        'Visible to admins only',
      )
    })

    it('keeps aria-describedby off the outer div', () => {
      render(<SidebarGroup data-testid="el" aria-describedby="hint" />)
      expect(screen.getByTestId('el')).not.toHaveAttribute('aria-describedby')
    })

    it('ignores a blank aria-describedby', () => {
      render(<SidebarGroup aria-describedby="  " />)
      expect(screen.getByRole('list')).not.toHaveAttribute('aria-describedby')
    })

    it('puts aria-description on the list', () => {
      render(<SidebarGroup data-testid="el" aria-description="Admins only" />)
      expect(screen.getByRole('list')).toHaveAttribute('aria-description', 'Admins only')
      expect(screen.getByTestId('el')).not.toHaveAttribute('aria-description')
    })

    it('puts aria-details on the list', () => {
      render(<SidebarGroup data-testid="el" aria-details="more" />)
      expect(screen.getByRole('list')).toHaveAttribute('aria-details', 'more')
      expect(screen.getByTestId('el')).not.toHaveAttribute('aria-details')
    })

    it('ignores a blank aria-description and aria-details', () => {
      render(<SidebarGroup aria-description="  " aria-details="  " />)
      const list = screen.getByRole('list')
      expect(list).not.toHaveAttribute('aria-description')
      expect(list).not.toHaveAttribute('aria-details')
    })
  })

  describe('role of the group', () => {
    it('does not accept role', () => {
      render(
        // @ts-expect-error role is excluded from SidebarGroupProps
        <SidebarGroup data-testid="el" role="group" aria-label="Billing" />,
      )
      expect(screen.getByTestId('el')).not.toHaveAttribute('role')
      expect(screen.queryByRole('group')).not.toBeInTheDocument()
      expect(screen.getByRole('list', { name: 'Billing' })).not.toHaveAttribute('role')
    })
  })

  describe('SidebarItem', () => {
    it('renders an li with its class, className and data-testid', () => {
      render(
        <SidebarGroup>
          <SidebarItem className="custom" data-testid="el">
            content
          </SidebarItem>
        </SidebarGroup>,
      )
      const el = screen.getByRole('listitem')
      expect(el).toBe(screen.getByTestId('el'))
      expect(el).toHaveClass('st-sidebar__item', 'custom')
      expect(el).toHaveTextContent('content')
    })

    it('forwards ref to the li', () => {
      const ref = createRef<HTMLLIElement>()
      render(<SidebarItem ref={ref} data-testid="el" />)
      expect(ref.current).toBe(screen.getByTestId('el'))
    })
  })

  describe('SidebarLink', () => {
    it('is a link with its text as the accessible name', () => {
      render(<BasicSidebar />)
      expect(screen.getByRole('link', { name: 'Billing' })).toHaveAttribute('href', '/billing')
    })

    it('forwards className and data-testid', () => {
      render(<SidebarLink href="/a" className="custom" data-testid="el" label="A" />)
      expect(screen.getByTestId('el')).toHaveClass('st-sidebar__link', 'custom')
    })

    it('forwards ref to the anchor', () => {
      const ref = createRef<HTMLAnchorElement>()
      render(<SidebarLink ref={ref} href="/a" label="A" data-testid="el" />)
      expect(ref.current).toBe(screen.getByTestId('el'))
    })

    it('forwards onClick', async () => {
      const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault())
      render(<SidebarLink href="/a" onClick={onClick} label="A" />)
      await userEvent.setup().click(screen.getByRole('link', { name: 'A' }))
      expect(onClick).toHaveBeenCalledTimes(1)
    })
  })

  describe('current page', () => {
    it('exposes aria-current="page" on the current link only', () => {
      render(<BasicSidebar current="Billing" />)
      expect(screen.getByRole('link', { current: 'page' })).toHaveAccessibleName('Billing')
      expect(screen.getByRole('link', { name: 'Profile' })).not.toHaveAttribute('aria-current')
    })
  })

  describe('countLabel without notificationCount', () => {
    it('warns when countLabel is given and notificationCount is not', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarLink href="/inbox" label="Inbox" countLabel="unread" />)
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining(
          'SidebarLink: `countLabel` is ignored while `notificationCount` is undefined',
        ),
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Inbox')
      warn.mockRestore()
    })

    it('does not warn when notificationCount is 0, since a count that reaches 0 hides', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarLink href="/inbox" label="Inbox" notificationCount={0} countLabel="unread" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })

    it('does not warn in production', () => {
      vi.stubEnv('NODE_ENV', 'production')
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarLink href="/inbox" label="Inbox" countLabel="unread" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
      vi.unstubAllEnvs()
    })

    it('does not warn when notificationCount is given', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarLink href="/inbox" label="Inbox" notificationCount={3} countLabel="unread" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })
  })

  describe('label', () => {
    it('warns when the label is empty and nothing else names the link', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarLink href="/inbox" icon={Inbox} label="" />)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('SidebarLink: `label` is empty'))
      warn.mockRestore()
    })

    it('does not warn when aria-label names the link', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarLink href="/inbox" icon={Inbox} label="" aria-label="Inbox" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })
  })

  describe('icon', () => {
    it('renders the icon hidden from assistive technology, before the label', () => {
      render(<SidebarLink href="/inbox" icon={Inbox} label="Inbox" />)
      const link = screen.getByRole('link', { name: 'Inbox' })
      expect(link.firstElementChild).toHaveClass('st-icon')
      expect(link.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('notificationCount', () => {
    it('shows the count in the trailing slot, as the last child of the link', () => {
      render(<SidebarLink href="/inbox" label="Inbox" notificationCount={12} />)
      const last = screen.getByRole('link').lastElementChild
      expect(last).toHaveClass('st-sidebar__trailing')
      expect(last).toHaveTextContent('12')
    })

    it('is part of the link name, with a space and without any stylesheet', () => {
      render(<SidebarLink href="/inbox" label="Inbox" notificationCount={12} />)
      expect(screen.getByRole('link', { name: 'Inbox 12' })).toBeInTheDocument()
    })

    it('shows nothing for 0', () => {
      const { container } = render(
        <SidebarLink href="/inbox" label="Inbox" notificationCount={0} />,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Inbox')
      expect(container.querySelector('.st-sidebar__trailing')).toBeNull()
    })

    it('cannot be combined with hasDot', () => {
      const combined = (
        // @ts-expect-error — a link takes a count or a dot, not both
        <SidebarLink href="/a" label="A" notificationCount={3} hasDot dotLabel="New" />
      )
      expect(combined).toBeTruthy()
    })
  })

  describe('formatCount', () => {
    const cap = (n: number) => (n > 99 ? '99+' : String(n))

    it('shows the returned text, and the same text is in the link name', () => {
      render(<SidebarLink href="/inbox" label="Inbox" notificationCount={240} formatCount={cap} />)
      expect(screen.getByRole('link', { name: 'Inbox 99+' })).toBeInTheDocument()
      expect(screen.getByRole('link').lastElementChild).toHaveTextContent('99+')
    })

    it('groups digits when the caller does', () => {
      render(
        <SidebarLink
          href="/inbox"
          label="Inbox"
          notificationCount={1024}
          formatCount={(n) => n.toLocaleString('en-US')}
        />,
      )
      expect(screen.getByRole('link', { name: 'Inbox 1,024' })).toBeInTheDocument()
    })

    it('leaves a count under the cap as it is', () => {
      render(<SidebarLink href="/inbox" label="Inbox" notificationCount={12} formatCount={cap} />)
      expect(screen.getByRole('link', { name: 'Inbox 12' })).toBeInTheDocument()
    })

    it('puts countLabel after the formatted text in the name', () => {
      render(
        <SidebarLink
          href="/inbox"
          label="Inbox"
          notificationCount={240}
          formatCount={cap}
          countLabel="unread, over 99"
        />,
      )
      expect(screen.getByRole('link', { name: 'Inbox 99+ unread, over 99' })).toBeInTheDocument()
    })

    it('is not called for 0, which shows nothing', () => {
      const formatCount = vi.fn(cap)
      const { container } = render(
        <SidebarLink href="/inbox" label="Inbox" notificationCount={0} formatCount={formatCount} />,
      )
      expect(formatCount).not.toHaveBeenCalled()
      expect(container.querySelector('.st-sidebar__trailing')).toBeNull()
    })

    it('shows no count when it returns a blank string', () => {
      const { container } = render(
        <SidebarLink href="/inbox" label="Inbox" notificationCount={5} formatCount={() => ' '} />,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Inbox')
      expect(container.querySelector('.st-sidebar__trailing')).toBeNull()
    })

    it('shows no count and warns when it returns a non-string', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { container } = render(
        <SidebarLink
          href="/inbox"
          label="Inbox"
          notificationCount={5}
          // @ts-expect-error — a formatter that forgot to return
          formatCount={() => undefined}
        />,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Inbox')
      expect(container.querySelector('.st-sidebar__trailing')).toBeNull()
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('SidebarLink: `formatCount` did not return a string'),
      )
      warn.mockRestore()
    })

    it('does not show countLabel when the count is blank', () => {
      const { container } = render(
        <SidebarLink
          href="/inbox"
          label="Inbox"
          notificationCount={5}
          formatCount={() => ''}
          countLabel="unread"
        />,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Inbox')
      expect(container.querySelector('.st-sidebar__count-label')).toBeNull()
    })

    it('cannot be combined with a dot', () => {
      render(
        // @ts-expect-error — a formatter belongs to a count, not a dot
        <SidebarLink href="/a" label="A" hasDot dotLabel="New" formatCount={cap} />,
      )
    })
  })

  describe('countLabel', () => {
    it('adds the meaning after the number in the link name', () => {
      render(<SidebarLink href="/inbox" label="Inbox" notificationCount={12} countLabel="unread" />)
      expect(screen.getByRole('link', { name: 'Inbox 12 unread' })).toBeInTheDocument()
    })

    it('puts the meaning in a .st-sidebar__count-label inside the trailing slot', () => {
      const { container } = render(
        <SidebarLink href="/inbox" label="Inbox" notificationCount={12} countLabel="unread" />,
      )
      const label = container.querySelector('.st-sidebar__trailing > .st-sidebar__count-label')
      expect(label).toHaveTextContent('unread')
    })

    it('is ignored when the count is 0', () => {
      const { container } = render(
        <SidebarLink href="/inbox" label="Inbox" notificationCount={0} countLabel="unread" />,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Inbox')
      expect(container.querySelector('.st-sidebar__count-label')).toBeNull()
    })

    it('warns when blank, and does not warn when it has text', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarLink href="/a" label="A" notificationCount={3} countLabel="" />)
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('SidebarLink: `countLabel` is empty'),
      )
      warn.mockClear()
      render(<SidebarLink href="/b" label="B" notificationCount={3} countLabel="unread" />)
      render(<SidebarLink href="/c" label="C" notificationCount={0} countLabel="" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })

    it('is ignored when blank', () => {
      const { container } = render(
        <SidebarLink href="/inbox" label="Inbox" notificationCount={3} countLabel="  " />,
      )
      expect(screen.getByRole('link')).toHaveAccessibleName('Inbox 3')
      expect(container.querySelector('.st-sidebar__count-label')).toBeNull()
    })

    it('cannot be combined with hasDot', () => {
      render(
        // @ts-expect-error — a countLabel belongs to a count, not a dot
        <SidebarLink href="/a" label="A" hasDot dotLabel="New" countLabel="unread" />,
      )
    })
  })

  describe('hasDot', () => {
    it('shows an image named by dotLabel', () => {
      render(<SidebarLink href="/news" label="News" hasDot dotLabel="New articles" />)
      expect(screen.getByRole('img', { name: 'New articles' })).toHaveClass('st-sidebar__dot')
    })

    it('adds dotLabel to the name of the link', () => {
      render(<SidebarLink href="/news" label="News" hasDot dotLabel="New articles" />)
      expect(screen.getByRole('link', { name: 'News New articles' })).toBeInTheDocument()
    })

    it('shows nothing when hasDot is false', () => {
      const { container } = render(
        <SidebarLink href="/news" label="News" hasDot={false} dotLabel="New articles" />,
      )
      expect(container.querySelector('.st-sidebar__trailing')).toBeNull()
    })

    it('requires dotLabel', () => {
      // @ts-expect-error — a dot without dotLabel would mean nothing to a screen reader
      const unnamed = <SidebarLink href="/a" label="A" hasDot />
      expect(unnamed).toBeTruthy()
    })

    it('warns and hides the dot from assistive technology when dotLabel is empty', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const { container } = render(<SidebarLink href="/a" label="A" hasDot dotLabel="" />)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('SidebarLink: `dotLabel` is empty'))
      expect(screen.queryByRole('img')).not.toBeInTheDocument()
      expect(container.querySelector('.st-sidebar__dot')).toHaveAttribute('aria-hidden', 'true')
      warn.mockRestore()
    })

    it('does not warn when dotLabel has text', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarLink href="/a" label="A" hasDot dotLabel="New" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })
  })

  describe('router links', () => {
    it('exposes the link class for a consumer-owned element', () => {
      expect(sidebarLinkVariants()).toBe('st-sidebar__link')
    })
  })
})
