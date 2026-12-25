---
'@yasmro/schatten': patch
---

CSS API: `CellGroup` の `variant="unframed"` で、グループの上下の端の余白を 0 にした。区画と区画の間の余白は変わらず、見出しの直下に置くと内容が上下の端にそろう。以前の余白が必要な場合は、グループを包む要素に `--spacing-4` の余白を付ける。
