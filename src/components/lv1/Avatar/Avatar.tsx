import * as AvatarPrimitive from '@radix-ui/react-avatar'
import { type ComponentPropsWithoutRef, forwardRef, useEffect } from 'react'
import { cn } from '../../../lib/utils'
import { type AvatarVariants, avatarVariants } from '../../../variants/avatar'
import './Avatar.css'

/** Presence shown by the dot on an {@link Avatar}. */
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline'

// Public props are native <span> props (the element Radix Avatar.Root renders)
// plus Schatten's own flat API — Radix types never appear in the public
// signature (api-stability.md §Radix type boundary).
interface AvatarBaseProps
  extends Omit<ComponentPropsWithoutRef<'span'>, 'children'>,
    AvatarVariants {
  /**
   * Image URL. When omitted — or when the image fails to load — the `fallback`
   * initials are shown instead.
   */
  src?: string
  /**
   * Alt text for the image, and the avatar's accessible name while the image is
   * shown. Pass the person's name for a meaningful avatar, or `""` when the
   * avatar is decorative (a visible name sits next to it).
   */
  alt?: string
  /**
   * Initials shown when there is no image, or while/after the image fails to
   * load — e.g. `"JD"`. A short string only; for an icon fallback, compose your
   * own element around `Avatar` (icon support can be added additively later).
   */
  fallback?: string
  /**
   * Size of the avatar.
   * - `sm` — 32px
   * - `md` — 40px
   * - `lg` — 48px
   * @default 'md'
   */
  size?: AvatarVariants['size']
  /**
   * Delay in milliseconds before the fallback is shown, to avoid a flash of
   * initials while a fast-loading image is still in flight. Forwarded to Radix
   * `Avatar.Fallback`.
   */
  delayMs?: number
}

type AvatarStatusProps =
  | {
      /**
       * Presence dot on the bottom-inline-end corner. Omit it for no dot. Requires
       * `statusLabel`.
       * - `online` — filled dot
       * - `away` — filled dot with a notch cut out
       * - `busy` — filled dot with a bar across it
       * - `offline` — hollow ring
       *
       * Colour is not the only signal: each value has its own shape.
       */
      status?: undefined
      /**
       * What the dot means, e.g. `"Online"`. A dot carries no text, so this is the
       * only thing assistive technology gets. Schatten embeds no wording; pass it
       * in your language. Must not be empty.
       */
      statusLabel?: string
    }
  | {
      status: AvatarStatus
      statusLabel: string
    }

/**
 * Props for {@link Avatar} — native `<span>` attributes (without `children`) plus
 * Schatten's flat API. `status` and `statusLabel` come together: the type allows
 * both or neither (`status` alone is a type error), like `SidebarLink`'s
 * `hasDot` / `dotLabel`.
 */
export type AvatarProps = AvatarBaseProps & AvatarStatusProps

/**
 * A user's profile image, falling back to initials when the image is absent or
 * fails to load — for profile headers, comment authors, and member lists.
 *
 * `Avatar` is a **flat** wrapper over the three-part `@radix-ui/react-avatar`
 * primitive (Root / Image / Fallback): you pass `src` / `alt` / `fallback` as
 * props and Schatten composes the parts internally, keeping Radix's
 * image→fallback load-status wiring intact. This is the sanctioned
 * flat-over-multi-part-Radix exception — see component-architecture §2.
 *
 * **Shape is a fixed circle** in v1 (`--radius-full`); a square variant can be
 * added additively later.
 *
 * **Accessibility.** Avatar carries no role of its own — the `<img alt>` supplies
 * the accessible name while the image is shown. When only the `fallback`
 * initials are visible (no/failed image), the initials are not a reliable name;
 * for a standalone meaningful avatar, pass `aria-label` (the full name) or place
 * a visible label next to it.
 *
 * **Status dot.** `status` + `statusLabel` draw a presence dot whose label is read
 * as `role="img"`. The dot is not a live region: to announce a change of presence,
 * put the avatar inside a `role="status"` element that stays mounted.
 */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, src, alt, fallback, delayMs, status, statusLabel, ...props }, ref) => {
    // An image with no alt has no accessible name (axe `image-alt`). The
    // component's own a11y VRT can't catch it because every story passes alt,
    // so warn the developer at dev time. `alt=""` (explicit decorative) is
    // intentional and does NOT warn — only an omitted `alt` does.
    if (process.env.NODE_ENV !== 'production' && src != null && alt === undefined) {
      console.warn(
        'Avatar: `src` was provided without `alt`. Pass `alt` (e.g. the person’s name) so the image has an accessible name, or `alt=""` if the avatar is purely decorative.',
      )
    }

    // The type requires `statusLabel`, but cannot rule out '' (an empty
    // translation, for example).
    const isStatusUnnamed = status !== undefined && !statusLabel?.trim()
    useEffect(() => {
      if (process.env.NODE_ENV !== 'production' && isStatusUnnamed) {
        console.warn(
          'Avatar: `statusLabel` is empty. A dot carries no text, so assistive technology gets nothing. ' +
            'Pass what the dot means, e.g. `statusLabel="Online"`.',
        )
      }
    }, [isStatusUnnamed])

    return (
      <AvatarPrimitive.Root
        ref={ref}
        className={cn(avatarVariants({ size }), className)}
        {...props}
      >
        {src != null && <AvatarPrimitive.Image src={src} alt={alt} className="st-avatar__image" />}
        <AvatarPrimitive.Fallback className="st-avatar__fallback" delayMs={delayMs}>
          {fallback}
        </AvatarPrimitive.Fallback>
        {status !== undefined && (
          <span
            className="st-avatar__status"
            data-status={status}
            {...(isStatusUnnamed
              ? { 'aria-hidden': true }
              : { role: 'img', 'aria-label': statusLabel })}
          />
        )}
      </AvatarPrimitive.Root>
    )
  },
)

Avatar.displayName = 'Avatar'
