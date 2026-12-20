import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarGroup, type AvatarGroupItem } from './AvatarGroup'

// A deterministic inline image (no network), the same one the Avatar stories use.
const IMAGE_SRC =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='96'%20height='96'%3E%3Crect%20width='96'%20height='96'%20fill='%234f46e5'/%3E%3Ccircle%20cx='48'%20cy='38'%20r='17'%20fill='%23c7d2fe'/%3E%3Crect%20x='20'%20y='60'%20width='56'%20height='34'%20rx='17'%20fill='%23c7d2fe'/%3E%3C/svg%3E"

const NAMES: AvatarGroupItem[] = [
  { name: 'Alice Adams', fallback: 'AA', src: IMAGE_SRC },
  { name: 'Bob Brown', fallback: 'BB' },
  { name: 'Carol Clark', fallback: 'CC', src: IMAGE_SRC },
  { name: 'Dan Davis', fallback: 'DD' },
  { name: 'Eve Evans', fallback: 'EE', src: IMAGE_SRC },
  { name: 'Finn Fox', fallback: 'FF' },
  { name: 'Gina Green', fallback: 'GG' },
]

function members(count: number): AvatarGroupItem[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `m${i}`,
    name: `Member ${i + 1}`,
    fallback: `M${(i + 1) % 100}`,
  }))
}

const meta: Meta<typeof AvatarGroup> = {
  title: 'Components/lv2/AvatarGroup',
  component: AvatarGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    items: {
      description: 'The members, in display order. An empty array renders nothing.',
      table: { type: { summary: 'AvatarGroupItem[]' } },
    },
    max: {
      description: 'The most avatars to show. The "+N" chip is not counted.',
      control: 'number',
      table: { type: { summary: 'number' } },
    },
    size: {
      description: 'Size of every avatar in the group.',
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      table: {
        type: { summary: '"sm" | "md" | "lg"' },
        defaultValue: { summary: 'md' },
      },
    },
    overflowLabel: {
      description: 'Accessible name of the "+N" chip.',
      table: { type: { summary: '(count: number) => string' } },
    },
    formatCount: {
      description: 'Text of the "+N" chip.',
      table: { type: { summary: '(count: number) => string' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof AvatarGroup>

/** Interactive single instance — adjust the props in the Controls panel. */
export const Playground: Story = {
  args: {
    items: NAMES,
    max: 4,
    size: 'md',
    'aria-label': 'Project members',
  },
}

/** All three sizes, with and without images, in one frame. */
export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col items-start gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <AvatarGroup
          key={size}
          size={size}
          items={NAMES.slice(0, 4)}
          aria-label={`${size} group`}
        />
      ))}
    </div>
  ),
}

/** Beyond `max` the rest fold into "+N". From 100 up the default shows `99+`. */
export const Overflow: Story = {
  name: 'Overflow',
  render: () => (
    <div className="flex flex-col items-start gap-6">
      <AvatarGroup items={members(5)} max={3} aria-label="Two folded" />
      <AvatarGroup items={members(15)} max={3} aria-label="Twelve folded" />
      <AvatarGroup items={members(103)} max={3} aria-label="A hundred folded" />
      <AvatarGroup items={members(3)} aria-label="No max" />
    </div>
  ),
}

/** The overlap follows the writing direction. */
export const Rtl: Story = {
  name: 'RTL',
  render: () => (
    <div dir="rtl" className="flex flex-col items-start gap-6">
      <AvatarGroup items={NAMES} max={4} aria-label="Members" />
    </div>
  ),
}
