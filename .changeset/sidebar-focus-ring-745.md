---
'@yasmro/schatten': patch
---

CSS API: `.st-sidebar__link` のフォーカスリングを、リンクの内側に描くようにした。これまでは、`overflow-y: auto` などでスクロールする枠に Sidebar を置くと、リングの上・左・右が切れていた。
