---
'@yasmro/schatten': patch
---

CSS API: `.st-tabs__trigger` の hover の背景色の高さを、フォーカスリングの外側の高さにそろえた。背景色は `.st-tabs__trigger::before` で描くようにした。`.st-tabs__trigger` の `background-color` に当たる hover の色を前提にした上書きをしている場合は、`::before` に当てる。
