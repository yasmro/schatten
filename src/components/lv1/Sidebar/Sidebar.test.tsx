import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { sidebarLinkVariants } from '../../../variants/sidebar'
import {
  Sidebar,
  SidebarDot,
  SidebarGroup,
  SidebarItem,
  SidebarLink,
  SidebarTrailing,
} from './Sidebar'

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
            >
              {text}
            </SidebarLink>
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
      render(
        <SidebarLink href="/a" className="custom" data-testid="el">
          A
        </SidebarLink>,
      )
      expect(screen.getByTestId('el')).toHaveClass('st-sidebar__link', 'custom')
    })

    it('forwards ref to the anchor', () => {
      const ref = createRef<HTMLAnchorElement>()
      render(<SidebarLink ref={ref} href="/a" data-testid="el" />)
      expect(ref.current).toBe(screen.getByTestId('el'))
    })

    it('forwards onClick', async () => {
      const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault())
      render(
        <SidebarLink href="/a" onClick={onClick}>
          A
        </SidebarLink>,
      )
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

  describe('SidebarTrailing', () => {
    it('renders as the last child of the link, with className and data-testid', () => {
      render(
        <SidebarLink href="/inbox">
          Inbox
          <SidebarTrailing className="custom" data-testid="el">
            12
          </SidebarTrailing>
        </SidebarLink>,
      )
      const el = screen.getByTestId('el')
      expect(el).toHaveClass('st-sidebar__trailing', 'custom')
      expect(screen.getByRole('link').lastElementChild).toBe(el)
    })

    it('forwards ref to the span', () => {
      const ref = createRef<HTMLSpanElement>()
      render(<SidebarTrailing ref={ref} data-testid="el" />)
      expect(ref.current).toBe(screen.getByTestId('el'))
    })
  })

  describe('SidebarDot', () => {
    it('is an image named by its label', () => {
      render(<SidebarDot label="Unread messages" />)
      expect(screen.getByRole('img', { name: 'Unread messages' })).toHaveClass('st-sidebar__dot')
    })

    it('adds its label to the accessible name of the link', () => {
      render(
        <SidebarLink href="/inbox">
          Inbox{' '}
          <SidebarTrailing>
            <SidebarDot label="Unread messages" />
          </SidebarTrailing>
        </SidebarLink>,
      )
      expect(screen.getByRole('link', { name: 'Inbox Unread messages' })).toBeInTheDocument()
    })

    it('warns when the label is empty', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarDot label="" />)
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('SidebarDot: `label` is empty'))
      warn.mockRestore()
    })

    it('does not warn when the label has text', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<SidebarDot label="New" />)
      expect(warn).not.toHaveBeenCalled()
      warn.mockRestore()
    })

    it('forwards className and data-testid', () => {
      render(<SidebarDot label="New" className="custom" data-testid="el" />)
      expect(screen.getByTestId('el')).toHaveClass('st-sidebar__dot', 'custom')
    })

    it('forwards ref to the span', () => {
      const ref = createRef<HTMLSpanElement>()
      render(<SidebarDot ref={ref} label="New" data-testid="el" />)
      expect(ref.current).toBe(screen.getByTestId('el'))
    })
  })

  describe('router links', () => {
    it('exposes the link class for a consumer-owned element', () => {
      expect(sidebarLinkVariants()).toBe('st-sidebar__link')
    })
  })
})
