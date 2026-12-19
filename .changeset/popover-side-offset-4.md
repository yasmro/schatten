---
'@yasmro/schatten': patch
---

fix(Popover): `PopoverContent` の `sideOffset` の既定値を 8 から 4 にしました。Select・Combobox・DropdownMenu とトリガーとの間隔（4px）がそろい、`Popover` を使う `DatePicker` と `DateRangePicker` のパネルもトリガーに 4px 近づきます。公開 prop の既定値の変更ですが、公開面の追加・削除・改名はないので patch としました。以前の間隔にするには `sideOffset={8}` を渡してください（`DatePicker` と `DateRangePicker` は `sideOffset` を受け取らないため、間隔は 4px に固定されます）。

CSS API: 公開するクラス名・属性・変数の増減はありません。
