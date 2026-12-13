---
'@yasmro/schatten': patch
---

Fix the per-component route (`core/tokens` + `themes/default` + `css/<component>`) defining no font stacks. `themes/default/fonts.css` shipped a Tailwind `@theme` block, which browsers ignore, so `--font-sans` / `--font-serif` / `--font-mono` were never set on that route and components that read them (`Text`, `DateCalendar`, `Toast`) fell back to the inherited font. The file is now plain CSS in `@layer theme`, with the same brand stacks `schatten.css` declares; an unlayered `:root` override still wins. `schatten.css` is unchanged.
