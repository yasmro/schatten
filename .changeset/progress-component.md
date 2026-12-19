---
'@yasmro/schatten': minor
---

Add Progress component (lv1) — a progress bar on the native `<progress>` element, with `value` (omit or `null` for indeterminate), `max` (default `100`) and `size` (`sm` / `md` / `lg`, 4 / 8 / 12px) (#39).

- The browser supplies the `progressbar` role and the value. Name it with `aria-label`, `aria-labelledby` or `<label htmlFor>`: axe does not report a nameless native `<progress>`, so it warns in development when none of `aria-label`, `aria-labelledby` and `id` is given. Use `aria-valuetext` to announce steps ("3 of 5 steps") instead of a percentage.
- There is no state colour (success / error) and no value text; add a `<label>` or `Text` beside it. A value outside `0`–`max` is clamped and a non-finite one shows indeterminate (both warn in development). Under `prefers-reduced-motion: reduce` the indeterminate bar pulses in place instead of sliding; under `forced-colors: active` the track gets a border and the bar uses `Highlight`. No new dependency.
- CSS API: new `.st-progress` and `.st-progress--sm` / `--md` / `--lg`, and the new subpath `@yasmro/schatten/css/progress` (about 0.5 KB brotli, budget 1.5 KB). Indeterminate is the HTML state `:indeterminate` (a `<progress>` with no `value`), not a class. `progressVariants()` gives the classes for your own element. `lv1 (all)` is now 63.3 KB of its 64 KB budget and `css/*` 18.3 KB of 20 KB; no budget was raised.
