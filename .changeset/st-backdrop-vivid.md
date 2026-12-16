---
'@yasmro/schatten': minor
---

`st-backdrop` に、暗い色から明るい色へ進む4色の背景 `st-backdrop--vivid` を足した。`class="st-backdrop st-backdrop--vivid"` と書く。色は季節テーマ（`data-theme="season--*"`）に従い、8つの季節に、『枕草子』第一段の情景をもとにした配色がある。季節テーマがないときは、温かい灰になる。ライトとダークは同じ色になる。粒状は既定 0.18、上限 0.25。

vivid の上の文字には、コントラストの保証がない。Card などの不透明な面の上に文字を置く。

CSS API: 新しいクラス `st-backdrop--vivid` と、新しい公開 CSS 変数 `--st-backdrop-stop-1` 〜 `--st-backdrop-stop-4` を足した。4つの変数で、vivid の4色を置き換えられる。
