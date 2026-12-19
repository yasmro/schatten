---
'@yasmro/schatten': minor
---

Add the layout primitives `Box`, `Flex` and `Grid` (lv1), set padding, gaps, direction, alignment and columns from the `--spacing-*` scale with props or `.st-*` classes (#823, ADR-0011, which supersedes ADR-0010).

- `Box`: `padding` / `paddingX` / `paddingY`. `Flex`: `direction` (`row` / `column`), `wrap`, `inline`, `gap`, `align`, `justify`. `Grid`: `columns` (`1` / `2` / `3` / `4` / `6` / `12`), `autoFit` (`sm` / `md` / `lg` / `xl` — columns of at least 12rem / 16rem / 20rem / 28rem, reflowing without a breakpoint), `gap`, `align`. Spacing steps are `0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16`, each the `--spacing-<step>` token of the same number.
- `as` picks the element from a closed set: `div`, `span`, `section`, `article`, `aside`, `nav`, `ul`, `ol`. On `ul` / `ol`, pass `role="list"` yourself: the preflight removes `list-style`, and Safari (VoiceOver) then drops the list semantics. There is no `asChild`, no reverse direction, no `order` and no breakpoint prop; `boxVariants()` / `flexVariants()` / `gridVariants()` give the classes for your own element.
- CSS API: 75 new public classes — `.st-box` (`--p-<step>`, `--px-<step>`, `--py-<step>`), `.st-flex` (`--row` / `--column`, `--wrap`, `--inline`, `--gap-<step>`, `--align-*`, `--justify-*`), `.st-grid` (`--cols-<n>`, `--fit-<sm|md|lg|xl>`, `--gap-<step>`, `--align-*`). They sit in `@layer components`; the `utilities` layer stays empty. New per-component subpaths `@yasmro/schatten/css/box`, `/css/flex` and `/css/grid` (each about 0.3 KB brotli, budget 1.5 KB). The `css/*` aggregate rises to about 17.9 KB of its 20 KB budget; no budget was raised.
