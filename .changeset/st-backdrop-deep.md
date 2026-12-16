---
'@yasmro/schatten': minor
---

`st-backdrop` に、濃い背景の `st-backdrop--deep` を足した。`class="st-backdrop st-backdrop--deep"` と書くと、同じ mesh に accent を 40% 混ぜて描く。色は既定と同じく、ライトとダーク、季節テーマ、`--st-backdrop-accent` に従う。

`st-backdrop--deep` の上の文字のコントラストは保証しない。文字は Card などの不透明なパネルに載せる。既定のフォーカスリングは 3:1 を保つが、エラー中の Input のリングは届かないので、フォームもパネルに載せる。

CSS API: 新しいクラス `st-backdrop--deep` を足した。CSS 変数の追加はない。
