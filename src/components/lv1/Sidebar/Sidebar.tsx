import type { LucideIcon } from 'lucide-react'
import {
  type AnchorHTMLAttributes,
  forwardRef,
  type HTMLAttributes,
  type LiHTMLAttributes,
  type ReactNode,
  useEffect,
  useId,
} from 'react'
import { cn } from '../../../lib/utils'
import { sidebarLinkVariants } from '../../../variants/sidebar'
import { Icon } from '../Icon'
import './Sidebar.css'

/**
 * Props for {@link Sidebar} — native `<nav>` attributes.
 */
export type SidebarProps = HTMLAttributes<HTMLElement>

/**
 * A vertical list of links for moving between pages, with an optional split
 * into labelled groups.
 *
 * Sidebar is a **compound primitive** (no Radix) that mirrors the native
 * structure: {@link Sidebar} is the `<nav>`, {@link SidebarGroup} is one
 * `<ul>` with its label, {@link SidebarItem} is an `<li>`, and
 * {@link SidebarLink} is the `<a>`.
 *
 * ```tsx
 * <Sidebar aria-label="Docs">
 *   <SidebarGroup label="Settings">
 *     <SidebarItem>
 *       <SidebarLink href="/profile" aria-current="page" label="Profile" />
 *     </SidebarItem>
 *     <SidebarItem>
 *       <SidebarLink href="/billing" label="Billing" />
 *     </SidebarItem>
 *   </SidebarGroup>
 * </Sidebar>
 * ```
 *
 * **Accessibility.** The root is a `navigation` landmark. Name it with
 * `aria-label` or `aria-labelledby` — Sidebar embeds no wording, and a page
 * usually has more than one `<nav>`. Mark the link to the current page with
 * `aria-current="page"`; the same attribute draws the current-page style.
 *
 * **Layout is the consumer's.** Sidebar sets no width, height or position.
 * Place it in your own column (or drawer) and size that.
 */
export const Sidebar = forwardRef<HTMLElement, SidebarProps>(({ className, ...props }, ref) => (
  <nav ref={ref} className={cn('st-sidebar', className)} {...props} />
))
Sidebar.displayName = 'Sidebar'

/**
 * Props for {@link SidebarGroup} — native `<div>` attributes (without `role`)
 * plus `label`.
 */
export interface SidebarGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role'> {
  /**
   * Visible label of the group. It also becomes the accessible name of the
   * group's list, through `aria-labelledby`. Omit it for a list that needs no
   * label, and name it with `aria-label` or `aria-labelledby` instead.
   *
   * It is not rendered as a heading element, so it does not change the page's
   * heading outline.
   */
  label?: ReactNode
}

/**
 * One list of links inside a {@link Sidebar}, optionally labelled. Children
 * are {@link SidebarItem}s: the group renders the `<ul>` around them.
 *
 * `aria-label` and `aria-labelledby` go to the `<ul>` and name the list, so a
 * group without a visible label can still be named:
 * `<SidebarGroup aria-label="Settings">`. When given, they replace the name
 * from `label`; a blank value counts as not given. An `aria-labelledby` whose
 * id is not rendered still counts as given: there is no fallback to `label`,
 * so the list ends up without a name.
 *
 * `aria-describedby`, `aria-description` and `aria-details` go to the `<ul>`
 * too, so the description belongs to the same element as the name.
 *
 * `className`, `ref` and other attributes go to the outer `<div>`, which holds
 * the label and the list. `role` is not accepted: the group's semantics are
 * the list's. On the `<div>` it would add a second, unnamed level, and on the
 * `<ul>` it would replace the `list` role.
 */
export const SidebarGroup = forwardRef<HTMLDivElement, SidebarGroupProps>(
  (
    {
      label,
      className,
      children,
      // Taken off the `<div>`: it has no role, so a name or a description on
      // it never reaches the list.
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'aria-description': ariaDescription,
      'aria-details': ariaDetails,
      // Excluded from the type; dropped here for untyped callers.
      role: _role,
      ...props
    }: SidebarGroupProps & { role?: unknown },
    ref,
  ) => {
    const labelId = useId()
    // Values React renders as nothing must not leave an empty label behind,
    // or the list would point at a node with no text.
    const hasLabel =
      label !== undefined && label !== null && label !== '' && typeof label !== 'boolean'
    const listLabel = ariaLabel?.trim() ? ariaLabel : undefined
    let listLabelledBy = ariaLabelledBy?.trim() ? ariaLabelledBy : undefined
    // An explicit name replaces the visible label. `aria-labelledby` outranks
    // `aria-label`, so the label's id must not be set next to `aria-label`.
    if (!listLabel && !listLabelledBy && hasLabel) listLabelledBy = labelId
    return (
      <div ref={ref} className={cn('st-sidebar__group', className)} {...props}>
        {hasLabel && (
          <div id={labelId} className="st-sidebar__group-label">
            {label}
          </div>
        )}
        <ul
          className="st-sidebar__list"
          aria-label={listLabel}
          aria-labelledby={listLabelledBy}
          aria-describedby={ariaDescribedBy?.trim() ? ariaDescribedBy : undefined}
          aria-description={ariaDescription?.trim() ? ariaDescription : undefined}
          aria-details={ariaDetails?.trim() ? ariaDetails : undefined}
        >
          {children}
        </ul>
      </div>
    )
  },
)
SidebarGroup.displayName = 'SidebarGroup'

/**
 * Props for {@link SidebarItem} — native `<li>` attributes.
 */
export type SidebarItemProps = LiHTMLAttributes<HTMLLIElement>

/**
 * One entry of a {@link SidebarGroup} — an `<li>` that holds a
 * {@link SidebarLink}, or your router's link component.
 */
export const SidebarItem = forwardRef<HTMLLIElement, SidebarItemProps>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn('st-sidebar__item', className)} {...props} />
  ),
)
SidebarItem.displayName = 'SidebarItem'

interface SidebarLinkBaseProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /**
   * Text of the link, and its accessible name. Must not be empty: an empty
   * string leaves the link with no name, and warns outside production unless
   * `aria-label` or `aria-labelledby` names it.
   */
  label: string
  /**
   * Leading Lucide icon component, rendered `aria-hidden` before the label.
   * Pass the component, not a name: `icon={Inbox}`.
   */
  icon?: LucideIcon
}

type SidebarLinkIndicatorProps =
  | {
      /**
       * Count shown on the right of the link and read as part of its name
       * ("Inbox 12"). Nothing is shown for `0`. Cannot be combined with `hasDot`.
       */
      notificationCount?: number
      /**
       * Turns the count into the text shown and read, e.g. `99+` or `1,024`.
       * It is called with a `notificationCount` other than `0`, and what it
       * returns is both the visible text and the part of the link's name, so
       * the two cannot differ: "Inbox 99+". The name reads the capped text, not
       * the real number, because a voice-control user says what they see
       * (WCAG 2.5.3 Label in Name). Put the real number in `countLabel` when
       * it matters: `countLabel="unread, over 99"`.
       *
       * Locale is the caller's: Sidebar embeds no wording and no locale, so it
       * does not group digits on its own. A blank result shows no count, and then
       * `countLabel` is not shown either. A result that is not a string is treated
       * as blank, and warns outside production.
       * An exception thrown by the function is not caught: it propagates and
       * stops rendering, so keep the function total.
       * @default String(count)
       * @example
       * formatCount={(n) => (n > 99 ? '99+' : n.toLocaleString('en-US'))}
       */
      formatCount?: (count: number) => string
      /**
       * What the count means, e.g. `"unread"`. It is read after the number, as
       * part of the link's name ("Inbox 12 unread"), and is not shown. Used only
       * with a `notificationCount` other than `0`. A blank value is ignored and
       * warns outside production, and so does a `countLabel` given without
       * `notificationCount`. The type does not forbid that combination: narrowing
       * it would change the public type.
       */
      countLabel?: string
      /**
       * Show a dot on the right of the link. Requires `dotLabel`, and cannot be
       * combined with `notificationCount`.
       * @default false
       */
      hasDot?: false
      /**
       * What the dot means, e.g. `"Unread messages"`. A dot carries no text, so
       * this is the only thing assistive technology gets; it is read as part of
       * the link's name. Must not be empty.
       */
      dotLabel?: string
    }
  | {
      notificationCount?: never
      formatCount?: never
      countLabel?: never
      hasDot: boolean
      dotLabel: string
    }

/**
 * Props for {@link SidebarLink} — native `<a>` attributes (without `children`)
 * plus `label`, `icon`, and at most one indicator: `notificationCount`
 * (with an optional `countLabel`), or `hasDot` with `dotLabel`. Pass
 * `aria-current="page"` on the link to the current page.
 */
export type SidebarLinkProps = SidebarLinkBaseProps & SidebarLinkIndicatorProps

/**
 * A link inside a {@link SidebarItem}. Renders a native `<a>` with an optional
 * icon on the left, and an optional count or dot on the right.
 *
 * ```tsx
 * <SidebarLink href="/inbox" icon={Inbox} label="Inbox" notificationCount={12} />
 * <SidebarLink href="/inbox" label="Inbox" notificationCount={12} countLabel="unread" />
 * <SidebarLink href="/inbox" label="Inbox" notificationCount={240} formatCount={(n) => (n > 99 ? '99+' : String(n))} />
 * <SidebarLink href="/news" icon={Bell} label="News" hasDot dotLabel="New articles" />
 * ```
 *
 * For a router link, do not wrap this component — put
 * `sidebarLinkVariants()` from `@yasmro/schatten/variants` on your own link
 * element, set `aria-current="page"` on it, and write a count or a dot with
 * the CSS classes. Keep the space before `.st-sidebar__trailing`: without it
 * the name is "Inbox12" wherever the stylesheet is not loaded.
 *
 * ```tsx
 * <NextLink href="/inbox" className={sidebarLinkVariants()}>
 *   Inbox{' '}
 *   <span className="st-sidebar__trailing">12</span>
 * </NextLink>
 * <NextLink href="/inbox" className={sidebarLinkVariants()}>
 *   Inbox{' '}
 *   <span className="st-sidebar__trailing">
 *     12 <span className="st-sidebar__count-label">unread</span>
 *   </span>
 * </NextLink>
 * <NextLink href="/news" className={sidebarLinkVariants()}>
 *   News{' '}
 *   <span className="st-sidebar__trailing">
 *     <span className="st-sidebar__dot" role="img" aria-label="New articles" />
 *   </span>
 * </NextLink>
 * ```
 */
export const SidebarLink = forwardRef<HTMLAnchorElement, SidebarLinkProps>(
  (
    {
      label,
      icon,
      notificationCount,
      formatCount,
      countLabel,
      hasDot,
      dotLabel,
      className,
      ...props
    },
    ref,
  ) => {
    // The type requires `dotLabel`, but cannot rule out '' (an empty
    // translation, for example).
    const isDotUnnamed = !!hasDot && !dotLabel?.trim()
    useEffect(() => {
      if (process.env.NODE_ENV !== 'production' && isDotUnnamed) {
        console.warn(
          'SidebarLink: `dotLabel` is empty. A dot carries no text, so assistive technology gets nothing. ' +
            'Pass what the dot means, e.g. `dotLabel="Unread messages"`.',
        )
      }
    }, [isDotUnnamed])

    const formatted: unknown = notificationCount
      ? formatCount
        ? formatCount(notificationCount)
        : String(notificationCount)
      : undefined

    // `countLabel=""` (an empty translation, for example) adds nothing to the name.
    const isCountLabelBlank = !!notificationCount && countLabel !== undefined && !countLabel.trim()
    useEffect(() => {
      if (process.env.NODE_ENV !== 'production' && isCountLabelBlank) {
        console.warn(
          'SidebarLink: `countLabel` is empty, so the count has no meaning for assistive technology. ' +
            'Pass what the count means, e.g. `countLabel="unread"`, or omit it.',
        )
      }
    }, [isCountLabelBlank])

    // The type cannot rule this out without narrowing the props (a change to the
    // public type, so a `major`). `0` is allowed: a count that reaches 0 hides.
    const isCountLabelOrphan =
      notificationCount === undefined && countLabel !== undefined && !!countLabel.trim()
    useEffect(() => {
      if (process.env.NODE_ENV !== 'production' && isCountLabelOrphan) {
        console.warn(
          'SidebarLink: `countLabel` is ignored while `notificationCount` is undefined. ' +
            'Pass `notificationCount` (`0` is fine), or remove `countLabel`.',
        )
      }
    }, [isCountLabelOrphan])

    const isFormatInvalid = !!notificationCount && typeof formatted !== 'string'
    useEffect(() => {
      if (process.env.NODE_ENV !== 'production' && isFormatInvalid) {
        console.warn(
          'SidebarLink: `formatCount` did not return a string, so no count is shown. ' +
            'Return the text to show, e.g. `String(count)`.',
        )
      }
    }, [isFormatInvalid])

    const isLinkUnnamed =
      !label.trim() && !props['aria-label']?.trim() && !props['aria-labelledby']?.trim()
    useEffect(() => {
      if (process.env.NODE_ENV !== 'production' && isLinkUnnamed) {
        console.warn(
          'SidebarLink: `label` is empty, so the link has no accessible name. ' +
            'Pass the text of the link, e.g. `label="Inbox"`.',
        )
      }
    }, [isLinkUnnamed])

    let indicator: ReactNode = null
    if (hasDot) {
      indicator = isDotUnnamed ? (
        // `role="img"` with an empty name would be an axe violation.
        <span className="st-sidebar__dot" aria-hidden="true" />
      ) : (
        <span className="st-sidebar__dot" role="img" aria-label={dotLabel} />
      )
    } else if (notificationCount) {
      // A non-string (a formatter that forgot to return) must not stop rendering.
      const countText = typeof formatted === 'string' ? formatted : ''
      // A formatter that returns '' hides the count, like `0` does.
      if (countText.trim()) {
        indicator = countLabel?.trim() ? (
          <>
            {countText} <span className="st-sidebar__count-label">{countLabel}</span>
          </>
        ) : (
          countText
        )
      }
    }

    return (
      <a ref={ref} className={cn(sidebarLinkVariants(), className)} {...props}>
        {icon && <Icon icon={icon} size="sm" />}
        {label}
        {indicator !== null && (
          <>
            {/* Separates the two in the accessible name even without CSS;
                a flex container does not render it. */}{' '}
            <span className="st-sidebar__trailing">{indicator}</span>
          </>
        )}
      </a>
    )
  },
)
SidebarLink.displayName = 'SidebarLink'
