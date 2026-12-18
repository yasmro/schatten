---
'@yasmro/schatten': minor
---

CSS API: 部品別の読み込み経路（`core/tokens` + `themes/default` + `css/<component>`）用に、リセット CSS の入口 `@yasmro/schatten/reset.css` を追加しました。preflight と Schatten の `body` の既定値（背景色・文字色・フォント）だけを含み、`@layer` の順序宣言も `schatten.css` と同じです。これまでこの経路には、`Input` にブラウザー標準の枠線が残る、ダークモードで文字が黒のままになる、といった見た目のずれがありました。部品別の経路を使っている場合は、`css/<component>` より前に一度だけ読み込んでください。`schatten.css` を使っている場合は、変更はありません（重ねて読み込む必要はありません）。サイズ予算は `reset.css` が 2 KB（brotli）です。
