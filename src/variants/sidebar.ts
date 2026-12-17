import { cva } from 'class-variance-authority'

/**
 * Class string for a `SidebarLink` — class-name concatenation only.
 *
 * Sidebar has no variant axis. This function exists for router links: the
 * consumer renders their own `Link` element (Next.js, React Router, …) and
 * puts the sidebar look on it, instead of Sidebar exposing `asChild`
 * (component-architecture §3).
 *
 * ```tsx
 * <NextLink
 *   href="/settings"
 *   className={sidebarLinkVariants()}
 *   aria-current={pathname === '/settings' ? 'page' : undefined}
 * >
 *   Settings
 * </NextLink>
 * ```
 *
 * The visual rules live in `src/components/lv1/Sidebar/Sidebar.css`.
 */
export const sidebarLinkVariants = cva('st-sidebar__link')
