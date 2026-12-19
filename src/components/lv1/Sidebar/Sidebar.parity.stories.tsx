import type { Meta, StoryObj } from '@storybook/react-vite'
import { Sidebar, SidebarGroup, SidebarItem, SidebarLink } from './Sidebar'

/**
 * Parity story — the React `<Sidebar>` compound and a hand-written vanilla
 * `<nav>` carrying the matching `.st-sidebar*` class chain must render
 * pixel-identical. Backs the VRT in `Sidebar.parity.vrt.spec.ts`.
 */
const meta: Meta<typeof Sidebar> = {
  title: 'Components/lv1/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Sidebar>

export const Parity: Story = {
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div>
        <p className="mb-2 text-xs text-foreground-muted">React</p>
        <Sidebar aria-label="React sample" className="w-56">
          <SidebarGroup label="Settings">
            <SidebarItem>
              <SidebarLink href="#profile" aria-current="page" label="Profile" />
            </SidebarItem>
            <SidebarItem>
              <SidebarLink href="#billing" label="Billing" notificationCount={12} />
            </SidebarItem>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarItem>
              <SidebarLink href="#help" label="Help" hasDot dotLabel="New articles" />
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      </div>
      <div>
        <p className="mb-2 text-xs text-foreground-muted">Vanilla HTML</p>
        <nav aria-label="Vanilla sample" className="st-sidebar w-56">
          <div className="st-sidebar__group">
            <div className="st-sidebar__group-label" id="sidebar-parity-settings">
              Settings
            </div>
            <ul className="st-sidebar__list" aria-labelledby="sidebar-parity-settings">
              <li className="st-sidebar__item">
                <a className="st-sidebar__link" href="#profile" aria-current="page">
                  Profile
                </a>
              </li>
              <li className="st-sidebar__item">
                <a className="st-sidebar__link" href="#billing">
                  Billing{' '}
                  <span className="st-sidebar__trailing">
                    12 <span className="st-sidebar__count-label">unpaid</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
          <div className="st-sidebar__group">
            <ul className="st-sidebar__list">
              <li className="st-sidebar__item">
                <a className="st-sidebar__link" href="#help">
                  Help{' '}
                  <span className="st-sidebar__trailing">
                    <span className="st-sidebar__dot" role="img" aria-label="New articles" />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  ),
}
