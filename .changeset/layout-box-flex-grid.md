---
'@yasmro/schatten': minor
---

feat(Box / Flex / Grid): レイアウト用の `Box`・`Flex`・`Grid`（lv1）を追加した。受け取る props は次のとおりで、間隔は `--spacing-*` の段（`0` / `1` / `2` / `3` / `4` / `6` / `8` / `12` / `16`）で指定する。`as` を `ul` / `ol` にするときは、preflight が `list-style` を外し Safari（VoiceOver）で一覧の意味が消えるため、`role="list"` を自分で渡す。

- `Box`: `padding` / `paddingX` / `paddingY` / `as`
- `Flex`: `direction`（`row` / `column`）/ `wrap` / `inline` / `gap` / `align` / `justify` / `as`
- `Grid`: `columns`（`1` / `2` / `3` / `4` / `6` / `12`）/ `autoFit`（`sm` / `md` / `lg` / `xl`）/ `gap` / `align` / `as`
- `as`: `div` / `span` / `section` / `article` / `aside` / `nav` / `ul` / `ol`

CSS API: `.st-box`・`.st-flex`・`.st-grid` と、それぞれの修飾クラスの計 75 個を追加した。サブパス `@yasmro/schatten/css/box`・`/css/flex`・`/css/grid` も追加した（各 0.3 KB 前後、予算 1.5 KB）。`asChild`・逆方向・`order`・ブレークポイント用の prop は無く、自分の要素には `boxVariants()`・`flexVariants()`・`gridVariants()` でクラスを付ける。
