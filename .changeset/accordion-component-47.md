---
'@yasmro/schatten': minor
---

Add the lv1 `Accordion` (`Accordion` / `AccordionItem` / `AccordionTrigger` / `AccordionContent`), a compound over `@radix-ui/react-accordion` (added as a dependency). `type="single"` (with optional `collapsible`) and `type="multiple"` are both supported. `AccordionTrigger` renders its heading through `headingLevel` (`1`–`6`, default `3`).

CSS API: adds `.st-accordion__item` / `.st-accordion__header` / `.st-accordion__trigger` / `.st-accordion__chevron` / `.st-accordion__content` / `.st-accordion__content-inner`, with open / closed state on `[data-state]`, and the `@yasmro/schatten/css/accordion` subpath.
