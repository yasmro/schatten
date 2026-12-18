import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus } from 'lucide-react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '../../lv1/Breadcrumb'
import { Button } from '../../lv1/Button'
import { PageHeader } from './PageHeader'

const meta: Meta<typeof PageHeader> = {
  title: 'Components/lv2/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    title: {
      description: 'Heading text, rendered as a heading through `Text`.',
      control: 'text',
      table: { type: { summary: 'ReactNode' } },
    },
    description: {
      description: 'Supporting copy below the title. Inline content only.',
      control: 'text',
      table: { type: { summary: 'ReactNode' } },
    },
    actions: {
      description: 'Page-level actions — one `Button`, or several wrapped in a fragment.',
      control: false,
      table: { type: { summary: 'ReactNode' } },
    },
    breadcrumb: {
      description: 'Navigation above the title — pass a `Breadcrumb`.',
      control: false,
      table: { type: { summary: 'ReactNode' } },
    },
    headingLevel: {
      description: 'Heading level of the title. The consumer decides the page outline.',
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
      table: {
        type: { summary: '1 | 2 | 3 | 4 | 5 | 6' },
        defaultValue: { summary: '1' },
      },
    },
    size: {
      description: 'Overall scale — title size, description size and spacing.',
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      table: {
        type: { summary: '"sm" | "md" | "lg"' },
        defaultValue: { summary: 'md' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof PageHeader>

const actions = (
  <>
    <Button variant="secondary">Export</Button>
    <Button variant="primary" icon={Plus}>
      Add member
    </Button>
  </>
)

const breadcrumb = (
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Settings</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem>
        <BreadcrumbPage>Members</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
)

/** Interactive single instance — adjust the props in the Controls panel. */
export const Playground: Story = {
  args: {
    title: 'Members',
    description: 'Manage the people who can access this workspace.',
    actions,
    size: 'md',
  },
  render: (args) => (
    <div className="w-[720px]">
      <PageHeader {...args} />
    </div>
  ),
}

/** `sm` for a panel, `md` for a page, `lg` for a top-level section page. */
export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <div className="flex w-[720px] flex-col gap-8">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <PageHeader
          key={size}
          size={size}
          title="Members"
          description="Manage the people who can access this workspace."
          actions={actions}
        />
      ))}
    </div>
  ),
}

/** Every part but `title` is optional. */
export const Compositions: Story = {
  name: 'Compositions',
  render: () => (
    <div className="flex w-[720px] flex-col gap-8">
      <PageHeader title="Members" />
      <PageHeader title="Members" description="Manage the people who can access this workspace." />
      <PageHeader title="Members" actions={actions} />
      <PageHeader
        breadcrumb={breadcrumb}
        title="Members"
        description="Manage the people who can access this workspace."
        actions={actions}
      />
      <PageHeader title="Billing" headingLevel={2} description="Shown as an h2 inside a page." />
    </div>
  ),
}

/**
 * At a viewport of 40rem (640px) or narrower, the actions move under the title.
 * The media query follows the viewport, not this box, so the VRT spec loads this
 * story at 375px.
 */
export const Narrow: Story = {
  name: 'Narrow',
  render: () => (
    <div className="w-full max-w-[640px]">
      <PageHeader
        breadcrumb={breadcrumb}
        title="Members"
        description="Manage the people who can access this workspace."
        actions={actions}
      />
    </div>
  ),
}
