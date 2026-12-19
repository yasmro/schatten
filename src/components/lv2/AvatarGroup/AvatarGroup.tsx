import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../../lib/utils'
import { type AvatarGroupVariants, avatarGroupVariants } from '../../../variants/avatar-group'
import { Avatar } from '../../lv1/Avatar'
import './AvatarGroup.css'

export interface AvatarGroupItem {
  /** Stable id, so the same member keeps the same element when the list is reordered. Falls back to the position. */
  id?: string
  /**
   * The person's name. It becomes the accessible name of the avatar. Members with the
   * same name are listed as they are, so a screen reader reads the name twice.
   */
  name: string
  /** Image URL. When omitted, or when it fails to load, `fallback` is shown. */
  src?: string
  /** Initials shown without an image. They are not made from `name` automatically. */
  fallback?: string
}

export interface AvatarGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
    AvatarGroupVariants {
  /** The members, in display order. An empty array renders nothing. */
  items: AvatarGroupItem[]
  /**
   * The most avatars to show. The "+N" chip is not counted. Omit it to show everyone.
   * The row does not wrap, so on a narrow screen pass `max`: 12 `lg` avatars are 444px wide.
   * A value that is not a whole number of 1 or more warns outside production and is ignored.
   */
  max?: number
  /**
   * Size of every avatar in the group, the "+N" chip included.
   * - `sm` — 32px
   * - `md` — 40px
   * - `lg` — 48px
   * @default 'md'
   */
  size?: AvatarGroupVariants['size']
  /**
   * Accessible name of the "+N" chip, from the number of members it stands for.
   * @default (n) => `${n} more`
   */
  overflowLabel?: (count: number) => string
  /**
   * Text of the "+N" chip. The default shows `99+` from 100 up, because `+1,024`
   * does not fit the circle at `sm`. The exact number is still in `overflowLabel`.
   * @default (n) => (n > 99 ? '99+' : `+${n}`)
   */
  formatCount?: (count: number) => string
}

const defaultOverflowLabel = (count: number) => `${count} more`
const defaultFormatCount = (count: number) => (count > 99 ? '99+' : `+${count}`)

/**
 * A row of overlapping `Avatar`s with a "+N" chip for the members beyond `max`.
 *
 * Give the group a name with `aria-label` or `aria-labelledby` ("Project
 * members"): the root is `role="group"`. Each avatar is an image named by the
 * member's `name`; the chip is named by `overflowLabel`. The names of the
 * folded members are not read out, only their count. Nothing in it takes focus,
 * so a screen that needs a link or a Tooltip per member should not use it.
 *
 * The 2px ring between avatars is a `box-shadow` outside the box, so it also shows
 * around the first avatar: inside a parent with `overflow: hidden`, leave a margin.
 *
 * lv2 — React only. Without React, compose the `.st-avatar` classes directly.
 */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  (
    {
      items,
      max,
      size,
      overflowLabel = defaultOverflowLabel,
      formatCount = defaultFormatCount,
      className,
      ...props
    },
    ref,
  ) => {
    if (process.env.NODE_ENV !== 'production') {
      if (max !== undefined && !(Number.isInteger(max) && max >= 1)) {
        console.warn(
          `AvatarGroup: \`max\` must be a whole number of 1 or more, got ${String(max)}. It is ignored and every member is shown.`,
        )
      }
      if (items.length > 0 && !props['aria-label'] && !props['aria-labelledby']) {
        console.warn(
          'AvatarGroup: pass `aria-label` or `aria-labelledby` so the group has an accessible name.',
        )
      }
    }

    if (items.length === 0) return null

    const limit = max !== undefined && Number.isInteger(max) && max >= 1 ? max : items.length
    const shown = items.slice(0, limit)
    const hidden = items.length - shown.length

    return (
      // biome-ignore lint/a11y/useSemanticElements: a <fieldset> is a form-control group; this is a plain list of images
      <div
        ref={ref}
        role="group"
        className={cn(avatarGroupVariants({ size }), className)}
        {...props}
      >
        {shown.map((item, index) => (
          <Avatar
            key={item.id ?? `index-${index}`}
            size={size}
            src={item.src}
            alt=""
            fallback={item.fallback}
            role="img"
            aria-label={item.name}
          />
        ))}
        {hidden > 0 ? (
          <Avatar
            size={size}
            fallback={formatCount(hidden)}
            role="img"
            aria-label={overflowLabel(hidden)}
          />
        ) : null}
      </div>
    )
  },
)

AvatarGroup.displayName = 'AvatarGroup'
