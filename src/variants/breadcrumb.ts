import { cva } from 'class-variance-authority'

/**
 * Class-name helpers for `Breadcrumb`. Neither has a variant axis: Breadcrumb
 * ships one visual style.
 *
 * `breadcrumbLinkVariants()` is the styling hook for a consumer's own link
 * element — a framework `<Link>` inside a `BreadcrumbItem` — the `*Variants()`
 * pattern preferred over `asChild` for new lv1s (component-architecture §3).
 *
 * The visual rules live in `src/components/lv1/Breadcrumb/Breadcrumb.css`.
 */
export const breadcrumbVariants = cva('st-breadcrumb')

export const breadcrumbLinkVariants = cva('st-breadcrumb__link')
