---
'@yasmro/schatten': minor
---

feat(Box / Flex / Grid): レイアウト用の `Box`・`Flex`・`Grid`（lv1）を追加した。`Box` は `padding` / `paddingX` / `paddingY`、`Flex` は `direction`（`row` / `column`）・`wrap`・`inline`・`gap`・`align`・`justify`、`Grid` は `columns`（`1` / `2` / `3` / `4` / `6` / `12`）・`autoFit`（`sm` / `md` / `lg` / `xl`）・`gap`・`align` を受け取り、間隔は `--spacing-*` の段（`0` / `1` / `2` / `3` / `4` / `6` / `8` / `12` / `16`）で指定する。`as` は `div`・`span`・`section`・`article`・`aside`・`nav`・`ul`・`ol` から選ぶ。`ul` / `ol` には、preflight が `list-style` を外し、Safari（VoiceOver）で一覧の意味が消えるため、`role="list"` を自分で渡す。

CSS API: `.st-box`・`.st-flex`・`.st-grid` と、それぞれの修飾クラスの計 75 個を追加した。サブパス `@yasmro/schatten/css/box`・`/css/flex`・`/css/grid` も追加した（各 0.3 KB 前後、予算 1.5 KB）。`asChild`・逆方向・`order`・ブレークポイント用の prop は無く、自分の要素には `boxVariants()`・`flexVariants()`・`gridVariants()` でクラスを付ける。
