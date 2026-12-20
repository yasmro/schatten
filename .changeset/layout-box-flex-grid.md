---
'@yasmro/schatten': minor
---

feat(Box / Flex / Grid): レイアウト用の `Box`・`Flex`・`Grid`（lv1）を追加した。余白・間隔・方向・揃え・列数を、`--spacing-*` の段（`0`〜`16` の 9 段）の props か `.st-*` クラスで指定できる。`as` は `div`・`span`・`section`・`article`・`aside`・`nav`・`ul`・`ol` から選び、`ul` / `ol` には `role="list"` を自分で渡す。

CSS API: `.st-box`・`.st-flex`・`.st-grid` と、それぞれの修飾クラスの計 75 個を追加した。サブパス `@yasmro/schatten/css/box`・`/css/flex`・`/css/grid` も追加した（各 0.3 KB 前後、予算 1.5 KB）。
