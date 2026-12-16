---
'@yasmro/schatten': patch
---

既定の背景色の色相を、和紙（`alabaster`）の 70 に揃えた。`paper-*` 6 色の定義を hex から OKLCH に変え、明度は保っている。ライトの `--color-background` は `#f5f3f0` から `#f6f3f0` に、ダークの `--color-background` は `#1e1e1c` から `#1f1e1c` に変わる（sRGB での値）。`--color-ring-offset` も同じ値に変わる。`--color-surface` と `--color-surface-hover` の sRGB での値は変わらない。

CSS API: 変数の名前の追加・削除はない。
