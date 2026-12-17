import { type ComponentPropsWithoutRef, forwardRef } from 'react'
import { cn } from '../../../lib/utils'
import { breadcrumbLinkVariants, breadcrumbVariants } from '../../../variants/breadcrumb'
import './Breadcrumb.css'

export type BreadcrumbProps = ComponentPropsWithoutRef<'nav'>

/**
 * The trail of links from the top of a hierarchy down to the current page.
 *
 * Breadcrumb is a **compound primitive** over native elements (no Radix):
 * `Breadcrumb` is the `<nav>`, {@link BreadcrumbList} the `<ol>`,
 * {@link BreadcrumbItem} each `<li>`, {@link BreadcrumbLink} an ancestor's
 * `<a>`, and {@link BreadcrumbPage} the current page. It has no `variant`,
 * `appearance` or `size`.
 *
 * ```tsx
 * <Breadcrumb>
 *   <BreadcrumbList>
 *     <BreadcrumbItem>
 *       <BreadcrumbLink href="/">Home</BreadcrumbLink>
 *     </BreadcrumbItem>
 *     <BreadcrumbItem>
 *       <BreadcrumbPage>Settings</BreadcrumbPage>
 *     </BreadcrumbItem>
 *   </BreadcrumbList>
 * </Breadcrumb>
 * ```
 *
 * **Separators are drawn by CSS** between adjacent items. Do not write them in
 * the markup: they have no element and no text, so assistive technology does
 * not read them.
 *
 * **Accessibility.** The `<nav>` is named `"Breadcrumb"` by default. Pass
 * `aria-label` to name it in the page's language, or `aria-labelledby` to name
 * it from visible text.
 */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, 'aria-label': ariaLabel, ...props }, ref) => (
    <nav
      ref={ref}
      // An explicit `aria-labelledby` replaces the default name.
      aria-label={ariaLabel ?? (props['aria-labelledby'] ? undefined : 'Breadcrumb')}
      className={cn(breadcrumbVariants(), className)}
      {...props}
    />
  ),
)
Breadcrumb.displayName = 'Breadcrumb'

export type BreadcrumbListProps = ComponentPropsWithoutRef<'ol'>

/** The ordered list of levels inside a {@link Breadcrumb}. Renders an `<ol>`. */
export const BreadcrumbList = forwardRef<HTMLOListElement, BreadcrumbListProps>(
  ({ className, ...props }, ref) => (
    <ol ref={ref} className={cn('st-breadcrumb__list', className)} {...props} />
  ),
)
BreadcrumbList.displayName = 'BreadcrumbList'

export type BreadcrumbItemProps = ComponentPropsWithoutRef<'li'>

/**
 * One level of the trail, inside a {@link BreadcrumbList}. Renders an `<li>`.
 * Every item after the first draws the separator in front of itself.
 */
export const BreadcrumbItem = forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn('st-breadcrumb__item', className)} {...props} />
  ),
)
BreadcrumbItem.displayName = 'BreadcrumbItem'

export type BreadcrumbLinkProps = ComponentPropsWithoutRef<'a'>

/**
 * A link to an ancestor page. Renders a native `<a>`.
 *
 * For a router link, put your own element in the {@link BreadcrumbItem} and
 * style it with `breadcrumbLinkVariants()` from `@yasmro/schatten/variants`:
 * `<NextLink href="/docs" className={breadcrumbLinkVariants()}>Docs</NextLink>`.
 */
export const BreadcrumbLink = forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  ({ className, ...props }, ref) => (
    <a ref={ref} className={cn(breadcrumbLinkVariants(), className)} {...props} />
  ),
)
BreadcrumbLink.displayName = 'BreadcrumbLink'

export type BreadcrumbPageProps = ComponentPropsWithoutRef<'span'>

/**
 * The current page — the last level of the trail. Renders a `<span>` with
 * `aria-current="page"`; it is not a link and not focusable.
 *
 * If the current page should stay a link, use
 * `<BreadcrumbLink href="…" aria-current="page">` instead: it gets the same
 * current-page styling.
 */
export const BreadcrumbPage = forwardRef<HTMLSpanElement, BreadcrumbPageProps>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      aria-current="page"
      className={cn('st-breadcrumb__page', className)}
      {...props}
    />
  ),
)
BreadcrumbPage.displayName = 'BreadcrumbPage'
