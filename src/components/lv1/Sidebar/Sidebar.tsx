import {
  type AnchorHTMLAttributes,
  forwardRef,
  type HTMLAttributes,
  type LiHTMLAttributes,
  type ReactNode,
  useId,
} from 'react'
import { cn } from '../../../lib/utils'
import { sidebarLinkVariants } from '../../../variants/sidebar'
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
 *       <SidebarLink href="/profile" aria-current="page">Profile</SidebarLink>
 *     </SidebarItem>
 *     <SidebarItem>
 *       <SidebarLink href="/billing">Billing</SidebarLink>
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
 * Props for {@link SidebarGroup} — native `<div>` attributes plus `label`.
 */
export interface SidebarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Visible label of the group. It also becomes the accessible name of the
   * group's list, through `aria-labelledby`. Omit it for a list that needs no
   * label.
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
 * `className`, `ref` and other attributes go to the outer `<div>`, which holds
 * the label and the list.
 */
export const SidebarGroup = forwardRef<HTMLDivElement, SidebarGroupProps>(
  ({ label, className, children, ...props }, ref) => {
    const labelId = useId()
    // Values React renders as nothing must not leave an empty label behind,
    // or the list would point at a node with no text.
    const hasLabel =
      label !== undefined && label !== null && label !== '' && typeof label !== 'boolean'
    return (
      <div ref={ref} className={cn('st-sidebar__group', className)} {...props}>
        {hasLabel && (
          <div id={labelId} className="st-sidebar__group-label">
            {label}
          </div>
        )}
        <ul className="st-sidebar__list" aria-labelledby={hasLabel ? labelId : undefined}>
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

/**
 * Props for {@link SidebarLink} — native `<a>` attributes. Pass
 * `aria-current="page"` on the link to the current page.
 */
export type SidebarLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>

/**
 * A link inside a {@link SidebarItem}. Renders a native `<a>`; an icon can go
 * in `children` next to the text.
 *
 * For a router link, do not wrap this component — put
 * `sidebarLinkVariants()` from `@yasmro/schatten/variants` on your own link
 * element and set `aria-current="page"` on it:
 *
 * ```tsx
 * <SidebarItem>
 *   <NextLink href="/billing" className={sidebarLinkVariants()}>Billing</NextLink>
 * </SidebarItem>
 * ```
 */
export const SidebarLink = forwardRef<HTMLAnchorElement, SidebarLinkProps>(
  ({ className, ...props }, ref) => (
    <a ref={ref} className={cn(sidebarLinkVariants(), className)} {...props} />
  ),
)
SidebarLink.displayName = 'SidebarLink'
