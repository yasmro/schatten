import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties } from 'react'
import { Avatar, type AvatarStatus } from './Avatar'

// A deterministic inline image (no network) so VRT screenshots are stable —
// a flat indigo SVG with a simple "person" glyph. Chromium loads this data URI
// in `<img src>` directly.
const IMAGE_SRC =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='96'%20height='96'%3E%3Crect%20width='96'%20height='96'%20fill='%234f46e5'/%3E%3Ccircle%20cx='48'%20cy='38'%20r='17'%20fill='%23c7d2fe'/%3E%3Crect%20x='20'%20y='60'%20width='56'%20height='34'%20rx='17'%20fill='%23c7d2fe'/%3E%3C/svg%3E"

const meta: Meta<typeof Avatar> = {
  title: 'Components/lv1/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    src: {
      description: 'Image URL. Falls back to the `fallback` initials when absent or failed.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    alt: {
      description: 'Alt text / accessible name shown while the image is visible.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    fallback: {
      description: 'Initials shown when there is no image or it fails to load (string only).',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    size: {
      description: 'Size of the avatar.',
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      table: {
        type: { summary: '"sm" | "md" | "lg"' },
        defaultValue: { summary: 'md' },
      },
    },
    status: {
      description:
        'Presence dot on the bottom-inline-end corner. Pass `statusLabel` with it. Each value has its own shape, so colour is not the only signal.',
      control: 'inline-radio',
      options: [undefined, 'online', 'away', 'busy', 'offline'],
      table: { type: { summary: '"online" | "away" | "busy" | "offline"' } },
    },
    statusLabel: {
      description:
        'What the dot means, e.g. "Online". The only thing assistive technology gets from the dot. Pass it with `status`, in your language. The type does not enforce it: a missing or blank label warns in development and hides the dot from assistive technology.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    delayMs: {
      description:
        'Delay (ms) before showing the fallback, to avoid an initials flash on fast loads.',
      control: 'number',
      table: { type: { summary: 'number' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof Avatar>

export const Playground: Story = {
  name: 'Playground',
  args: {
    src: IMAGE_SRC,
    alt: 'John Doe',
    fallback: 'JD',
    size: 'md',
  },
}

export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar src={IMAGE_SRC} alt="John Doe" fallback="JD" size="sm" />
      <Avatar src={IMAGE_SRC} alt="John Doe" fallback="JD" size="md" />
      <Avatar src={IMAGE_SRC} alt="John Doe" fallback="JD" size="lg" />
    </div>
  ),
}

export const WithImage: Story = {
  name: 'With Image',
  render: () => <Avatar src={IMAGE_SRC} alt="Alice Anderson" fallback="AA" size="lg" />,
}

export const Fallback: Story = {
  name: 'Fallback (initials)',
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar fallback="JD" size="sm" />
      <Avatar fallback="AB" size="md" />
      <Avatar fallback="CD" size="lg" />
    </div>
  ),
}

export const WithBrokenImage: Story = {
  name: 'With Broken Image',
  // A 404 src exercises the image→fallback swap; the VRT interaction test
  // (Avatar.vrt.spec.ts) asserts the initials surface and the <img> drops.
  render: () => (
    <Avatar src="/this-avatar-image-does-not-exist.png" alt="Broken" fallback="JD" size="lg" />
  ),
}

const STATUSES: { status: AvatarStatus; label: string }[] = [
  { status: 'online', label: 'Online' },
  { status: 'away', label: 'Away' },
  { status: 'busy', label: 'Busy' },
  { status: 'offline', label: 'Offline' },
]

export const WithStatus: Story = {
  name: 'With Status',
  // Four states × three sizes in one frame: the dot is 8–12px, small enough to
  // hide under VRT's 1% threshold if it were its own story (vrt-spec-guideline).
  // The last row puts the same avatars on a Card-coloured surface with the ring
  // set to match.
  render: () => (
    <div className="flex flex-col gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="flex items-center gap-6">
          {STATUSES.map(({ status, label }) => (
            <Avatar
              key={status}
              src={IMAGE_SRC}
              alt={`${label} user`}
              fallback="JD"
              size={size}
              status={status}
              statusLabel={label}
            />
          ))}
          {STATUSES.map(({ status, label }) => (
            <Avatar
              key={`f-${status}`}
              fallback="JD"
              size={size}
              status={status}
              statusLabel={`${label} (initials)`}
            />
          ))}
        </div>
      ))}
      <div
        className="flex items-center gap-6 rounded-lg p-4"
        style={
          {
            background: 'var(--color-surface)',
            '--schatten-avatar-status-ring': 'var(--color-surface)',
          } as CSSProperties
        }
      >
        {STATUSES.map(({ status, label }) => (
          <Avatar
            key={status}
            fallback="JD"
            size="md"
            status={status}
            statusLabel={`${label} on a surface`}
          />
        ))}
      </div>
    </div>
  ),
}
