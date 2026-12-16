---
'@yasmro/schatten': minor
---

`st-backdrop` に、濃い色で暗い色から明るい色へ進む vivid の修飾クラスを足した。`st-backdrop--indigo-dusk` / `--ember` / `--jade` / `--wisteria` / `--mist` の5色は、それぞれ OKLCH の4色（明るさは 0.17 / 0.42 / 0.68 / 0.85 で共通）と、既定より強い粒状（既定 0.18、上限 0.25）を持つ。`st-backdrop--vivid` だけを付けると、indigo-dusk の色になる。色は固定で、ライトとダークや季節テーマに従わない。vivid の上の文字には、コントラストの保証がない。Card などの面の上に文字を置く。

CSS API: 新しいクラス `st-backdrop--vivid` / `st-backdrop--indigo-dusk` / `st-backdrop--ember` / `st-backdrop--jade` / `st-backdrop--wisteria` / `st-backdrop--mist` と、新しい公開 CSS 変数 `--st-backdrop-stop-1` 〜 `--st-backdrop-stop-4` を足した。4つの変数で、vivid の4色を置き換えられる。
