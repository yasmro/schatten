---
'@yasmro/schatten': patch
---

CSS API: fix(a11y): forced-colors（Windows のハイコントラスト）で、フォーカスしたコンポーネントの枠が見えるようにしました。フォーカスの枠を `box-shadow` だけで描いていたため、forced-colors では何も表示されませんでした。`:focus-visible` で `outline: none` にしていたコンポーネント（Button / Badge / Checkbox / Radio / Switch / Input / Textarea / Select / Combobox / Accordion / Tabs / Dialog / Callout / Toast）は、`outline: 2px solid transparent` に変えました。DatePicker・DateRangePicker と Combobox の検索欄にも同じ枠を足し、Select・DropdownMenu・Combobox で選択中の項目は、forced-colors で `Highlight` の色にしました。通常の表示は変わりません。クラス名と属性の追加・削除はありません。
