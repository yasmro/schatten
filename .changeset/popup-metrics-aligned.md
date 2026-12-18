---
'@yasmro/schatten': patch
---

fix(Select / Combobox / DropdownMenu): 3 つのポップアップの寸法をそろえました。(1) Select と DropdownMenu のチェック（checkbox・radio の項目）が 24px で表示されていたのを、Combobox と同じ 16px にしました。Radix の `ItemIndicator` が間に `<span>` を挟むため、`> svg` の指定が当たっていませんでした。DropdownMenu の radio は、24px の白抜きの円から、本来の 8px の点になります。(2) DropdownMenu の項目の上下 padding を 0.5rem から 0.625rem にし、項目の高さを 37px から 41px にしました。Select・Combobox と同じです。(3) `DropdownMenuContent` の `sideOffset` の既定値を 8 から 4 にしました。Select・Combobox とトリガーとの間隔（4px）が同じになります。以前の間隔にするには `sideOffset={8}` を渡してください。(4) Select のパネルを、トリガーと同じ幅にしました（これまでは枠線の分だけ 2px 広くなっていました）。

CSS API: 公開するクラス名・属性・変数の増減はありません。`.st-select__item-indicator` と `.st-combobox__item-indicator`、`.st-dropdown-menu__item-indicator` の中の SVG の大きさの指定を、子セレクター（`> svg`）から子孫セレクターに変えました。
