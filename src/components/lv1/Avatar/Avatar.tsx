import * as AvatarPrimitive from '@radix-ui/react-avatar'
import { type ComponentPropsWithoutRef, forwardRef } from 'react'
import { cn } from '../../../lib/utils'
import { warnOnce } from '../../../lib/warn-once'
import { type AvatarVariants, avatarVariants } from '../../../variants/avatar'
import './Avatar.css'

/** Presence shown by the dot on an {@link Avatar}. */
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline'

// Public props are native <span> props (the element Radix Avatar.Root renders)
// plus Schatten's own flat API — Radix types never appear in the public
// signature (api-stability.md §Radix type boundary).
export interface AvatarProps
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

  /**
   * Presence dot on the bottom-inline-end corner. Omit it for no dot. Pass
   * `statusLabel` with it.
   * - `online` — filled dot
   * - `away` — filled dot with a notch cut out
   * - `busy` — filled dot with a bar across it
   * - `offline` — hollow ring
   *
   * Colour is not the only signal: each value has its own shape.
   */
  status?: AvatarStatus
  /**
   * What the dot means, e.g. `"Online"`. A dot carries no text, so this is the
   * only thing assistive technology gets. Schatten embeds no wording; pass it in
   * your language.
   *
   * Required with `status`, but **not enforced by the type**: it is plain
   * optional so that `AvatarProps` stays an `interface` and `extends`, `Omit`,
   * `Pick` and `<Avatar {...props} />` keep working. A missing or blank label
   * instead warns outside production and hides the dot from assistive
   * technology. Enforcing it in the type later (a union on `status`) would break
   * those uses, so it would be a major change.
   */
  statusLabel?: string
}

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
    // Both warnings are raised while rendering and deduped per cause (warnOnce),
    // so many avatars, re-renders and StrictMode's double render print one line.
    //
    // An image with no alt has no accessible name (axe `image-alt`). The
    // component's own a11y VRT can't catch it because every story passes alt,
    // so warn the developer at dev time. `alt=""` (explicit decorative) is
    // intentional and does NOT warn — only an omitted `alt` does.
    if (src != null && alt === undefined) {
      warnOnce(
        'Avatar:alt',
        'Avatar: `src` was provided without `alt`. Pass `alt` (e.g. the person’s name) so the image has an accessible name, or `alt=""` if the avatar is purely decorative.',
      )
    }

    // The type does not require `statusLabel` (see its TSDoc), so a missing or
    // blank one is caught here at dev time and the dot is hidden from AT.
    const isStatusUnnamed = status !== undefined && !statusLabel?.trim()
    if (isStatusUnnamed) {
      warnOnce(
        'Avatar:statusLabel',
        'Avatar: `statusLabel` is missing or empty. A dot carries no text, so assistive technology gets nothing. ' +
          'Pass what the dot means, e.g. `statusLabel="Online"`.',
      )
    }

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
