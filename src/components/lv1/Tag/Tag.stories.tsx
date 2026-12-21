import type { Meta, StoryObj } from '@storybook/react-vite'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { Tag } from './Tag'

/**
 * Tag — a small label for a value the user can add and remove. With `onRemove`
 * it ends in a remove (×) button. It has no tone: for a status marker use `Badge`.
 */
const meta: Meta<typeof Tag> = {
  title: 'Components/lv1/Tag',
  component: Tag,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      description: 'Size of the tag.',
      control: 'select',
      options: ['sm', 'md', 'lg'],
      table: {
        type: { summary: '"sm" | "md" | "lg"' },
        defaultValue: { summary: 'md' },
      },
    },
    icon: {
      description: 'Lucide icon component rendered before the label.',
      control: false,
      table: { type: { summary: 'LucideIcon' } },
    },
    onRemove: {
      description:
        'Called when the remove button is clicked. The button renders only when this is given.',
      control: false,
      table: { type: { summary: '(event: MouseEvent<HTMLButtonElement>) => void' } },
    },
    removeLabel: {
      description:
        'Accessible name of the remove button. Replaces the whole name; default is "Remove" + the label.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    disabled: {
      description: 'Dims the tag and disables the remove button.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      description: 'Label of the tag.',
      control: 'text',
      table: { type: { summary: 'ReactNode' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof Tag>

const SIZES = ['sm', 'md', 'lg'] as const

/** Interactive single instance — always the first export (storybook-guideline.md). */
export const Playground: Story = {
  name: 'Playground',
  args: {
    size: 'md',
    children: 'Apple',
    onRemove: () => {},
  },
}

/** All sizes, display-only and removable. */
export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4">
        {SIZES.map((size) => (
          <Tag key={size} size={size}>
            {size}
          </Tag>
        ))}
      </div>
      <div className="flex items-center gap-4">
        {SIZES.map((size) => (
          <Tag key={size} size={size} onRemove={() => {}}>
            {size}
          </Tag>
        ))}
      </div>
    </div>
  ),
}

/** Removable tags with and without a leading icon, and a translated remove name. */
export const Removable: Story = {
  name: 'Removable',
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Tag onRemove={() => {}}>Apple</Tag>
      <Tag icon={Check} onRemove={() => {}}>
        Done
      </Tag>
      <Tag onRemove={() => {}} removeLabel="りんごを削除">
        りんご
      </Tag>
    </div>
  ),
}

/** Disabled tags: the remove button is natively disabled. Without `onRemove` the tag only dims. */
export const Disabled: Story = {
  name: 'Disabled',
  render: () => (
    <div className="flex flex-col gap-3">
      {SIZES.map((size) => (
        <div key={size} className="flex items-center gap-4">
          <Tag size={size} disabled>
            {size}
          </Tag>
          <Tag size={size} disabled onRemove={() => {}}>
            {size}
          </Tag>
        </div>
      ))}
    </div>
  ),
}

/**
 * The focus ring of the remove button at each size. The VRT presses Tab to move
 * focus to each button in turn (a small ring is lost under the 1% threshold in
 * a larger frame, so this frame holds only the three tags).
 */
export const FocusRing: Story = {
  name: 'Focus Ring',
  render: () => (
    <div className="flex items-center gap-6 p-2">
      {SIZES.map((size) => (
        <Tag key={size} size={size} onRemove={() => {}}>
          {size}
        </Tag>
      ))}
    </div>
  ),
}

function RemovableList() {
  const [tags, setTags] = useState(['Design', 'Frontend', 'Accessibility', 'Tokens', 'Motion'])
  return (
    <ul className="m-0 flex max-w-xs list-none flex-wrap gap-2 p-0">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag size="sm" onRemove={() => setTags((current) => current.filter((t) => t !== tag))}>
            {tag}
          </Tag>
        </li>
      ))}
    </ul>
  )
}

/**
 * A wrapping list of removable tags. The 24px hit area of one remove button
 * must not reach the next tag's: the gap is the smallest we recommend (8px).
 */
export const InList: Story = {
  name: 'In List',
  render: () => <RemovableList />,
}
