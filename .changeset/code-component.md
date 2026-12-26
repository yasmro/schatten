---
'@yasmro/schatten': minor
---

feat(Code): 本文中の等幅の語に、薄い背景と枠を付ける `Code` を追加した。文字の色は周りの文章に合わせ、大きさは周りの 0.9375 倍になる。

CSS API: `.st-code` クラスと `@yasmro/schatten/css/code` を追加し、`codeVariants()` を `@yasmro/schatten/variants` から公開した。`code` 要素には自動で適用しないため、既存の画面の見た目は変わらない。
