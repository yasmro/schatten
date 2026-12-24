import type { Meta, StoryObj } from '@storybook/react-vite'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '../Badge'
import { Button } from '../Button'
import { Card, CardContent } from '../Card'
import { Tag } from './Tag'

/**
 * Tag — a small label for a value the user can add and remove. With `onRemove`
 * it ends in a remove (×) button. It has no tone.
 *
 * ### Tag or Badge
 *
 * - **`Badge`** marks a **state** the system reports: "Active", "Failed", "3 new".
 *   The user does not edit it. It has a tone (`success` / `error` / …).
 * - **`Tag`** is a **value the user added and can remove**: a filter, a recipient,
 *   a keyword. It has no tone and may carry a remove button.
 *
 * If the user can take it away, use `Tag`. If it says something about the state of
 * a thing, use `Badge`. See "Versus Badge" below for the two side by side.
 *
 * Do not put a remove button on a `Badge`. Do not give a `Tag` a state colour
 * (`success` / `error`): show the state with a `Badge` next to it.
 *
 * ### Tag or Button
 *
 * A `Tag` has square corners like a `Button`, so it is told apart by its look: no fill (a
 * Secondary `Button` is white), a smaller size and type, and a × at the end. A `Tag` is not an
 * action. Use `Button` for an action; the only thing a `Tag` does is remove itself.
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

/**
 * A neutral subtle `Badge` and a `Tag` at each size. They share the type. The Badge is a
 * pill with a fill; the Tag has square corners and only a border, and only the Tag can carry
 * a remove button. The row labels say which to reach for.
 */
export const VersusBadge: Story = {
  name: 'Versus Badge',
  render: () => (
    <div className="flex flex-col gap-4">
      {SIZES.map((size) => (
        <div key={size} className="flex items-center gap-4">
          <span className="w-8 text-xs text-foreground-muted">{size}</span>
          <Badge size={size}>Active</Badge>
          <Tag size={size}>Design</Tag>
          <Tag size={size} onRemove={() => {}}>
            Design
          </Tag>
        </div>
      ))}
      <div className="flex items-center gap-4 text-xs text-foreground-muted">
        <span className="w-8" />
        <span>Badge: a state</span>
        <span>Tag: a value</span>
        <span>Tag: a value the user can remove</span>
      </div>
    </div>
  ),
}

/**
 * A `Tag` has no fill, so it takes the colour of the surface under it. The same row on the
 * page, on a filled `Card` and on a plain `Card`, next to a Secondary `Button` and a
 * `Badge`: the label and the border keep their contrast on each, and the Tag is not the
 * white of the Button.
 */
export const OnSurfaces: Story = {
  name: 'On Surfaces',
  render: () => {
    const row = (
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary">Secondary</Button>
        <Badge>Active</Badge>
        <Tag>Design</Tag>
        <Tag onRemove={() => {}}>Apple</Tag>
        <Tag disabled onRemove={() => {}}>
          Pear
        </Tag>
      </div>
    )
    return (
      <div className="flex flex-col gap-4">
        <div>{row}</div>
        <Card variant="filled">
          <CardContent className="pt-6">{row}</CardContent>
        </Card>
        <Card variant="plain">
          <CardContent className="pt-6">{row}</CardContent>
        </Card>
      </div>
    )
  },
}
