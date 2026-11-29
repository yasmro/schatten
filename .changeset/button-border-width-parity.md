---
'@yasmro/schatten': patch
---

`Button` の `secondary` が、同じラベルのほかの variant より 2px 広く表示されていた不具合を直しました。`secondary` だけに 1px の枠線があり、その分だけ幅が広がっていました。いまは `.st-btn` のすべての variant が透明な 1px の枠線を持ち、`secondary` は枠線の色だけを変えます。サイズの横の余白はその 1px を差し引いた値にしたため、`primary` / `tertiary` / `inverted` / `destructive` の大きさと文字の位置は変わりません。`secondary` は 2px 狭くなり、ほかの variant と同じ幅になります。`link` は枠線を持ちません。

あわせて、preflight を読み込まずに `@yasmro/schatten/css/button` だけを使う場合に、`secondary` 以外の variant にブラウザ既定の灰色の立体枠が出ていた問題も直りました。`.st-btn` が枠線を自分で指定するようになったためです。

`.st-btn` の横の余白を独自の CSS で上書きしている場合は、`secondary` 以外の variant が 2px 広くなります。透明な枠線の分が、上書きした余白に足されるためです。
