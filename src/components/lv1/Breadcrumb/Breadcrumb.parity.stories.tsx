import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from './Breadcrumb'

/**
 * Parity stories — verifies that the React `<Breadcrumb>` and hand-written
 * vanilla HTML with the same `.st-breadcrumb__*` classes produce
 * pixel-identical output. Backs the VRT in `Breadcrumb.parity.vrt.spec.ts`.
 */
const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/lv1/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Breadcrumb>

export const Parity: Story = {
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div className="w-72">
        <p className="text-xs mb-2 text-foreground-muted">React</p>
        <Breadcrumb aria-label="Breadcrumb (React)">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#home">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>Settings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="w-72">
        <p className="text-xs mb-2 text-foreground-muted">Vanilla HTML</p>
        <nav className="st-breadcrumb" aria-label="Breadcrumb (vanilla)">
          <ol className="st-breadcrumb__list">
            <li className="st-breadcrumb__item">
              <a className="st-breadcrumb__link" href="#home">
                Home
              </a>
            </li>
            <li className="st-breadcrumb__item">
              <a className="st-breadcrumb__link" href="#projects">
                Projects
              </a>
            </li>
            <li className="st-breadcrumb__item">
              <span className="st-breadcrumb__page" aria-current="page">
                Settings
              </span>
            </li>
          </ol>
        </nav>
      </div>
    </div>
  ),
}
