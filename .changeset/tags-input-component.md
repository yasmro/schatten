---
'@yasmro/schatten': minor
---

feat(TagsInput): 自由入力でタグを増やす `TagsInput`（lv1）を追加した。Enter か区切り文字（既定は `,`）で入力中の文字が枠線のない薄い塗りの `Tag` になり、値は `string[]` で受け取る。貼り付けた文字の分割、`maxTags`・`allowDuplicates`・`validate`、`name` ごとの送信、`labels` による読み上げの文言の置き換えに対応する。

CSS API: `.st-tags-input`、`.st-tags-input--sm` / `--md` / `--lg`、`.st-tags-input__list` / `__item` / `__input` / `__status` / `__native-input` を追加した。`.size-limit.json` に `css/tagsinput`（1.5 KB 以内）を足した。
