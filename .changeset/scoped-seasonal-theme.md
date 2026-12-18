---
'@yasmro/schatten': minor
---

feat(theme): 季節テーマを、ページの一部の要素にも当てられるようにしました。`<div data-theme="season--autumn-early">` と書くと、その中のコンポーネントの色が季節の色に変わります。`<html>` に当てたときの表示は変わりません。ライト・ダーク・システムのダーク（`.dark` なし）のどれでも動きます。要素が入れ子のときは、いちばん近い `data-theme` が優先されます。ThemeProvider は変わらず、`<html>` の `data-theme` だけを扱います。

CSS API: `themes.css`（`@yasmro/schatten/themes/seasonal`）の季節ごとのセレクタを `:root[data-theme="…"]` から `:root[data-theme="…"], [data-theme="…"]` に広げました。あわせて、同じファイルの末尾で `--color-solid*` を `[data-theme]` の要素で宣言し直します（宣言する段は `semantic.css` と同じです）。`.st-*` クラスと公開 CSS 変数の名前は増減しません。

注意: `<html data-theme>` を使っていて、かつ `--color-solid*` を自分の CSS で上書きしている場合は、上書きが負けることがあります。ダーク用の宣言し直しは `.dark[data-theme]`（詳細度 (0,2,0)）と、システムのダーク用の `:root:not(.light)[data-theme]`（(0,3,0)）です。`.dark { --color-solid: … }`（(0,1,0)）のような上書きより強いので、詳細度を上げるか、Schatten の CSS を cascade layer に入れてください。`--color-solid*` を直接上書きするのは公開した使い方ではなく、色を変えるときは `--color-theme-*` のランプを使います。あわせて、solid の宣言し直しは `data-theme` の値を問わず、利用者が別の仕組みで付けた `data-theme="corp"` などにも及びます。
