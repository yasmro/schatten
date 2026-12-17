import type { Meta, StoryObj } from '@storybook/react-vite'
import { CreditCard, type LucideIcon, Settings, User, Users } from 'lucide-react'
import type { AnchorHTMLAttributes } from 'react'
import { sidebarLinkVariants } from '../../../variants/sidebar'
import { Icon } from '../Icon'
import { Sidebar, SidebarGroup, SidebarItem, SidebarLink } from './Sidebar'

const meta: Meta<typeof Sidebar> = {
  title: 'Components/lv1/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    'aria-label': {
      description: 'Accessible name of the navigation landmark.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Sidebar>

export const Playground: Story = {
  args: { 'aria-label': 'Account' },
  render: (args) => (
    <Sidebar {...args} className="w-56">
      <SidebarGroup label="Settings">
        <SidebarItem>
          <SidebarLink href="#profile" aria-current="page">
            Profile
          </SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#billing">Billing</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#members">Members</SidebarLink>
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}

/** A single unlabelled list. The link to the current page carries `aria-current="page"`. */
export const Links: Story = {
  name: 'Links',
  render: () => (
    <Sidebar aria-label="Docs" className="w-56">
      <SidebarGroup>
        <SidebarItem>
          <SidebarLink href="#introduction">Introduction</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#installation" aria-current="page">
            Installation
          </SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#theming">Theming</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#migration">Migrating from an earlier major version</SidebarLink>
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}

/** Links split into groups. Each `label` is also the accessible name of its list. */
export const Groups: Story = {
  name: 'Groups',
  render: () => (
    <Sidebar aria-label="Documentation" className="w-56">
      <SidebarGroup label="Guides">
        <SidebarItem>
          <SidebarLink href="#quick-start">Quick start</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#dark-mode" aria-current="page">
            Dark mode
          </SidebarLink>
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup label="Reference">
        <SidebarItem>
          <SidebarLink href="#tokens">Tokens</SidebarLink>
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#css-api">CSS API</SidebarLink>
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}

const iconLinks: { label: string; href: string; icon: LucideIcon }[] = [
  { label: 'Profile', href: '#profile', icon: User },
  { label: 'Members', href: '#members', icon: Users },
  { label: 'Billing', href: '#billing', icon: CreditCard },
  { label: 'Preferences', href: '#preferences', icon: Settings },
]

/** An icon goes in the link's children, before the text. */
export const WithIcons: Story = {
  name: 'With Icons',
  render: () => (
    <Sidebar aria-label="Workspace" className="w-56">
      <SidebarGroup label="Workspace">
        {iconLinks.map(({ label, href, icon }) => (
          <SidebarItem key={href}>
            <SidebarLink href={href} aria-current={label === 'Members' ? 'page' : undefined}>
              <Icon icon={icon} size="sm" />
              {label}
            </SidebarLink>
          </SidebarItem>
        ))}
      </SidebarGroup>
    </Sidebar>
  ),
}

// Stands in for `next/link` or React Router's `Link`: a component that renders
// its own anchor and accepts `className` and `aria-current`.
const RouterLink = (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />

/**
 * With a router, render its link inside `SidebarItem` and put
 * `sidebarLinkVariants()` on it. React Router's `NavLink` sets
 * `aria-current="page"` itself; with Next.js, compare against `usePathname()`.
 */
export const RouterLinks: Story = {
  name: 'Router Links',
  render: () => {
    const pathname = '#invoices'
    return (
      <Sidebar aria-label="Billing" className="w-56">
        <SidebarGroup label="Billing">
          {[
            ['#plan', 'Plan'],
            ['#invoices', 'Invoices'],
            ['#payment', 'Payment method'],
          ].map(([href, label]) => (
            <SidebarItem key={href}>
              <RouterLink
                href={href}
                className={sidebarLinkVariants()}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </RouterLink>
            </SidebarItem>
          ))}
        </SidebarGroup>
      </Sidebar>
    )
  },
}
