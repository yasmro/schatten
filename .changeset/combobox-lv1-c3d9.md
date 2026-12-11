---
'@yasmro/schatten': minor
---

Add `Combobox`: a single-select dropdown whose options are narrowed by a search field in the panel. Use it instead of `Select` when there are too many options to scan. Matching ignores case and full-width / half-width differences; pass a `filter` function to replace it, or `filter={false}` with `onSearchChange` to search on a server. Built on Radix Popover with no new runtime dependency. Inside a `Field`, the Field's label names the trigger, the panel and the listbox.

CSS API: add `.st-combobox__*` (trigger / value / icon / content / search / search-icon / input / list / group / label / item / item-indicator / separator / empty / native-input) and the `css/combobox` subpath.
