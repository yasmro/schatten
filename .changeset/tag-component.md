---
'@yasmro/schatten': minor
---

feat(Tag): 付け外しできるタグ `Tag`（lv1）を追加した。`onRemove` を渡したときだけ削除ボタンが付き、名前は「Remove」とタグの文字をつないだものになる。`removeLabel` で名前の全体を置き換えられ、`size`・`icon`・`disabled` を受け取る。

CSS API: `.st-tag`、`.st-tag--sm` / `--md` / `--lg`、`.st-tag__label`、`.st-tag__remove` を追加した。`.size-limit.json` に `css/tag`（1.5 KB 以内）を足した。
