---
'@yasmro/schatten': minor
---

feat(theme): 季節テーマを、ページの一部の要素にも当てられるようにしました。`<div data-theme="season--autumn-early">` と書くと、その中のコンポーネントの色が季節の色に変わります。`<html>` に当てたときの表示は変わりません。ライト・ダーク・システムのダーク（`.dark` なし）のどれでも動きます。要素が入れ子のときは、いちばん近い `data-theme` が優先されます。ThemeProvider は変わらず、`<html>` の `data-theme` だけを扱います。

CSS API: `themes.css`（`@yasmro/schatten/themes/seasonal`）の季節ごとのセレクタを `:root[data-theme="…"]` から `:root[data-theme="…"], [data-theme="…"]` に広げました。あわせて、同じファイルの末尾で `--color-solid*` を `[data-theme]` の要素で宣言し直します（宣言する段は `semantic.css` と同じです）。`.st-*` クラスと公開 CSS 変数の名前は増減しません。
