---
'@yasmro/schatten': minor
---

CSS API: `Spinner` は `prefers-reduced-motion: reduce` のとき、回転と拡大縮小をやめ、不透明度だけのゆっくりした明滅に変わります（クラス名と CSS 変数は増減なし）。

`toast()` の入力に `closeLabel` を足しました。閉じる（✕）ボタンの読み上げを、アプリの言語に合わせて差し替えられます（例: `toast({ title: '保存しました', closeLabel: '閉じる' })`）。省略時は今までどおり `Close` です。
