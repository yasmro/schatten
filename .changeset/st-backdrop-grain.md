---
'@yasmro/schatten': minor
---

粒状のノイズを重ねた mesh グラデーションの装飾背景 `st-backdrop` を足した。要素に `class="st-backdrop"` を付けると、テーマの色から導いた柔らかい mesh と細かい粒状が背面に敷かれる。CSS だけで作り、画像・JS・`filter`・`backdrop-filter` は使わない。使うのは大きな区画の背景と docs や LP の飾りで、Card や Popover の面には使わない。どの部品も既定では使わない。

色は `--color-theme-*` の ramp とニュートラルから導くので、ライトとダークに自動で従う。季節テーマでは、背景がわずかに色づく。背景の上の文字（`--color-foreground` と `--color-foreground-muted`）は、最も明るい点と最も暗い点の両方で AA を保つ。

`st-backdrop` は外側の要素に付ける。スクロールする要素（`overflow: auto` など）に付けると、粒状が内容と一緒に流れて消える。`forced-colors`・`prefers-contrast: more`・`prefers-reduced-transparency: reduce`・print では、グラデーションと粒状を外して単色の `--st-backdrop-base` にする。CSP が `img-src data:` を禁じる環境では、粒状だけが出ず、グラデーションは出る。

CSS API: 新しいクラス `st-backdrop` と、新しい公開 CSS 変数 `--st-backdrop-base` / `--st-backdrop-accent` / `--st-backdrop-accent-2` / `--st-backdrop-grain` / `--st-backdrop-grain-size` を足した。`--st-backdrop-grain` は 0 で粒状を切り、上限は 0.1。`8%` のような数値でない値は、既定の 0.08 になる。`--st-backdrop-accent-2` を渡さないときは、`--st-backdrop-accent` に従う。`schatten.css` にだけ入り、`css/backdrop` の単独配布はない。
