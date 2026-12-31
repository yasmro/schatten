---
'@yasmro/schatten': minor
---

feat(Backdrop): 布の折り目のようなグラデーションがゆっくり動く背景 `Backdrop` を、`@yasmro/schatten/backdrop` に追加した。WebGL がない環境やサーバー描画では CSS の背景が出て、停止ボタンと `prefers-reduced-motion` で動きを止められる。使うには `schatten.css` が必要である。

CSS API: 静止の背景に使う修飾クラス `.st-backdrop--soft` を追加した。上から40%の範囲では、`--color-foreground` と `--color-foreground-muted` の文字が AA を満たす。`--st-backdrop-stop-1`〜`-4` は、`--vivid` に加えて `--soft` の色も変える。

既知の制約: `Backdrop` と `.st-backdrop--soft` で文字のコントラストを保証するのは、`soft` の上から40%だけである。`--st-backdrop-base` か `--st-backdrop-stop-*` を上書きした場合はこの40%も保証せず、`vivid` も保証しない。修飾クラスのない `.st-backdrop` の保証は変わらない。`css/<component>` の個別の CSS には背景のスタイルが入っていない。`Backdrop` は1ページに1〜2個の使い方を想定しており、性能の低い端末の描画の負荷と電池の消費は測っていない。
