import type { Meta, StoryObj } from '@storybook/react-vite'
import { CreditCard, Inbox, type LucideIcon, Settings, User, Users } from 'lucide-react'
import type { AnchorHTMLAttributes } from 'react'
import { sidebarLinkVariants } from '../../../variants/sidebar'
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
          <SidebarLink href="#profile" aria-current="page" label="Profile" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#billing" label="Billing" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#members" label="Members" />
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
          <SidebarLink href="#introduction" label="Introduction" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#installation" aria-current="page" label="Installation" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#theming" label="Theming" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#migration" label="Migrating from an earlier major version" />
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
          <SidebarLink href="#quick-start" label="Quick start" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#dark-mode" aria-current="page" label="Dark mode" />
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup label="Reference">
        <SidebarItem>
          <SidebarLink href="#tokens" label="Tokens" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#css-api" label="CSS API" />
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

/** `icon` takes a Lucide icon component, rendered before the label. */
export const WithIcons: Story = {
  name: 'With Icons',
  render: () => (
    <Sidebar aria-label="Workspace" className="w-56">
      <SidebarGroup label="Workspace">
        {iconLinks.map(({ label, href, icon }) => (
          <SidebarItem key={href}>
            <SidebarLink
              href={href}
              aria-current={label === 'Members' ? 'page' : undefined}
              icon={icon}
              label={label}
            />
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
 *
 * A count or a dot is written with the same classes as in plain HTML:
 * `.st-sidebar__trailing` as the last child, after a space, and
 * `.st-sidebar__dot` with `role="img"` and `aria-label`.
 */
export const RouterLinks: Story = {
  name: 'Router Links',
  render: () => {
    const pathname = '#invoices'
    return (
      <Sidebar aria-label="Billing" className="w-56">
        <SidebarGroup label="Billing">
          {[
            { href: '#plan', label: 'Plan', trailing: null },
            {
              href: '#invoices',
              label: 'Invoices',
              trailing: <span className="st-sidebar__trailing">3</span>,
            },
            {
              href: '#payment',
              label: 'Payment method',
              trailing: (
                <span className="st-sidebar__trailing">
                  <span className="st-sidebar__dot" role="img" aria-label="Card expires soon" />
                </span>
              ),
            },
          ].map(({ href, label, trailing }) => (
            <SidebarItem key={href}>
              <RouterLink
                href={href}
                className={sidebarLinkVariants()}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label} {trailing}
              </RouterLink>
            </SidebarItem>
          ))}
        </SidebarGroup>
      </Sidebar>
    )
  },
}

/**
 * `notificationCount` is shown on the right and read as part of the link's name. `0` shows nothing.
 * `countLabel` adds what the count means to the name ("Drafts 3 unsent"); it is not shown.
 */
export const Counts: Story = {
  name: 'Counts',
  render: () => (
    <Sidebar aria-label="Mail" className="w-56">
      <SidebarGroup label="Mail">
        <SidebarItem>
          <SidebarLink href="#inbox" label="Inbox" notificationCount={12} />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#drafts" label="Drafts" notificationCount={3} countLabel="unsent" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#archive" label="Archive" notificationCount={1024} />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#trash" label="Trash" notificationCount={0} />
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}

/**
 * `formatCount` turns the count into the text that is shown and read: a cap (`99+`) or grouped
 * digits (`1,024`). The link's name reads the same text ("Inbox 99+"); put the real number in
 * `countLabel` when it matters.
 */
export const CountFormats: Story = {
  name: 'Count formats',
  render: () => (
    <Sidebar aria-label="Formatted mail" className="w-56">
      <SidebarGroup label="Mail">
        <SidebarItem>
          <SidebarLink
            href="#capped"
            label="Inbox"
            notificationCount={240}
            formatCount={(n) => (n > 99 ? '99+' : String(n))}
            countLabel="unread, over 99"
          />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink
            href="#grouped"
            label="Archive"
            notificationCount={1024}
            formatCount={(n) => n.toLocaleString('en-US')}
          />
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}

/**
 * A dot has no text, so `hasDot` requires a `dotLabel` that says what it
 * means. The label is read as part of the link's name: "Messages Unread
 * messages".
 */
export const Dots: Story = {
  name: 'Dots',
  render: () => (
    <Sidebar aria-label="Activity" className="w-56">
      <SidebarGroup label="Activity">
        <SidebarItem>
          <SidebarLink href="#messages" label="Messages" hasDot dotLabel="Unread messages" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink
            href="#reviews"
            label="Reviews"
            hasDot
            dotLabel="New since your last visit"
          />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink href="#history" label="History" />
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}

/** A long label wraps; the count keeps its width and stays on the right. */
export const LongLabels: Story = {
  name: 'Long Labels',
  render: () => (
    <Sidebar aria-label="Projects" className="w-56">
      <SidebarGroup label="Projects">
        <SidebarItem>
          <SidebarLink
            href="#migration"
            label="Migration of the billing reports to the new pipeline"
            notificationCount={128}
          />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink
            href="#identifier"
            label="internationalization_configuration"
            notificationCount={7}
          />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink
            href="#quarterly"
            icon={Inbox}
            label="Quarterly planning notes"
            hasDot
            dotLabel="Updated"
          />
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
}

/** The current page combined with a count, a dot, and an icon. */
export const CurrentWithTrailing: Story = {
  name: 'Current With Trailing',
  render: () => (
    <div className="flex gap-10">
      <Sidebar aria-label="Current with a count" className="w-56">
        <SidebarGroup label="Count">
          <SidebarItem>
            <SidebarLink
              href="#count-inbox"
              aria-current="page"
              icon={Inbox}
              label="Inbox"
              notificationCount={12}
            />
          </SidebarItem>
          <SidebarItem>
            <SidebarLink
              href="#count-members"
              icon={Users}
              label="Members"
              notificationCount={48}
            />
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
      <Sidebar aria-label="Current with a dot" className="w-56">
        <SidebarGroup label="Dot">
          <SidebarItem>
            <SidebarLink
              href="#dot-inbox"
              aria-current="page"
              icon={Inbox}
              label="Inbox"
              hasDot
              dotLabel="Unread messages"
            />
          </SidebarItem>
          <SidebarItem>
            <SidebarLink href="#dot-members" icon={Users} label="Members" />
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  ),
}
