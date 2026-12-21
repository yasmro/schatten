import type { Meta, StoryObj } from '@storybook/react-vite'
import { Check } from 'lucide-react'
import { Tag } from './Tag'

/**
 * Parity stories — React `<Tag>` and a hand-written vanilla `<span>` with the
 * matching `.st-tag` class chain must render pixel-identical. Backs the VRT in
 * `Tag.parity.vrt.spec.ts`.
 *
 * The vanilla side writes the remove button and its accessible name by hand
 * (`aria-label` + `aria-labelledby`), which is what the React layer does for you.
 */
const meta: Meta<typeof Tag> = {
  title: 'Components/lv1/Tag',
  component: Tag,
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Tag>

// Inline Lucide SVG bodies — raw markup so the vanilla half has no React / Lucide
// dependency. Pinned to lucide-react@1.x; re-verify the paths on a bump.
const CheckVanilla = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const XVanilla = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
)

const SIZES = ['sm', 'md', 'lg'] as const

export const Parity: Story = {
  name: 'React vs Vanilla HTML',
  render: () => (
    <div className="grid grid-cols-2 gap-12">
      <div className="space-y-3">
        <p className="text-xs mb-2 text-foreground-muted">React</p>
        {SIZES.map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            <Tag size={size}>{size}</Tag>
            <Tag size={size} icon={Check} onRemove={() => {}}>
              {size}
            </Tag>
            <Tag size={size} disabled onRemove={() => {}}>
              {size}
            </Tag>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <p className="text-xs mb-2 text-foreground-muted">Vanilla HTML</p>
        {SIZES.map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            <span className={`st-tag st-tag--${size}`}>
              <span className="st-tag__label">{size}</span>
            </span>
            <span className={`st-tag st-tag--${size}`}>
              <CheckVanilla />
              <span id={`parity-ok-${size}`} className="st-tag__label">
                {size}
              </span>
              <button
                type="button"
                id={`parity-ok-${size}-remove`}
                className="st-tag__remove"
                aria-label="Remove"
                aria-labelledby={`parity-ok-${size}-remove parity-ok-${size}`}
              >
                <XVanilla />
              </button>
            </span>
            <span className={`st-tag st-tag--${size}`} data-disabled="true">
              <span id={`parity-off-${size}`} className="st-tag__label">
                {size}
              </span>
              <button
                type="button"
                id={`parity-off-${size}-remove`}
                className="st-tag__remove"
                aria-label="Remove"
                aria-labelledby={`parity-off-${size}-remove parity-off-${size}`}
                disabled
              >
                <XVanilla />
              </button>
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
}
