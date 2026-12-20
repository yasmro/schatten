---
'@yasmro/schatten': minor
---

feat(Progress): native の `<progress>` を土台にした `Progress`（lv1）を追加した。`value`（省略か `null` で indeterminate）、`max`（既定 `100`）、`size`（`sm` / `md` / `lg`）を受け取り、名前は `aria-label`・`aria-labelledby`・`<label htmlFor>` のどれかで付けるようにした。角は丸めず、バーは薄い尾から先端の `--color-solid` へ濃くなるようにした。

CSS API: `.st-progress` と `.st-progress--sm` / `--md` / `--lg` を追加した。
