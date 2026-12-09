---
'@yasmro/schatten': minor
---

CSS API: the value of `--shadow-popover` is now `none`, so the popover tier — `Popover`, `Select`, `DropdownMenu`, `Tooltip` and the `DatePicker` / `DateRangePicker` panel — no longer draws a shadow. A border and a surface step separate these panels from the page (brand concept §3.4). The token name is unchanged: set `--shadow-popover` on `:root` to bring a shadow back. The per-component CSS falls back to `none`, not to the old shadow.
