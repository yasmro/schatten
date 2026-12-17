---
'@yasmro/schatten': minor
---

Add `Sidebar` component: a list of links for moving between pages, with labelled groups and a current-page style driven by `aria-current="page"` (`Sidebar` / `SidebarGroup` / `SidebarItem` / `SidebarLink`, `SidebarLink` takes `label`, `icon`, and a `notificationCount` or a `hasDot` with `dotLabel` for a count or a dot on the right, plus `sidebarLinkVariants()` for router links). `aria-label` / `aria-labelledby` on `SidebarGroup` name the group's `<ul>`, `aria-describedby` / `aria-description` / `aria-details` go to the same `<ul>`, and `SidebarGroup` does not accept `role`.

CSS API: adds `.st-sidebar`, `.st-sidebar__group`, `.st-sidebar__group-label`, `.st-sidebar__list`, `.st-sidebar__item`, `.st-sidebar__link`, `.st-sidebar__trailing`, `.st-sidebar__dot`, and a `dist/css/sidebar.css` subpath with a 1.5 KB size budget.
