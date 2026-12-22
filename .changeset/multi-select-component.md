---
'@yasmro/schatten': minor
---

feat(MultiSelect): 一覧から複数の値を選んで枠線のない薄い塗りの `Tag` で並べる `MultiSelect`（lv1）を追加した。値は `string[]` で、`searchable`・`clearable`・`max`、`name` ごとの送信、`labels` による読み上げの文言の置き換えに対応する。

CSS API: `.st-multi-select__trigger`（`--sm` / `--md` / `--lg`）と、`__control` / `__tags` / `__input` / `__content` / `__item` などの `.st-multi-select__*` を追加した。`css/multiselect` を単体で読み込むときは、タグのために `css/tag` も読み込む。
