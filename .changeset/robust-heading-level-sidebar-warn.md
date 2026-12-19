---
'@yasmro/schatten': patch
---

fix(PageHeader, EmptyState, Accordion): `headingLevel` に 1〜6 の範囲外の値（JavaScript の利用者のみ）が渡されると `<h7>` のような未知の要素になり、見出しが消えていました。範囲外の整数と無限大は 1〜6 に丸め、数に直せない値や整数でない値は既定のレベルに戻し、開発時に 1 回だけ `console.warn` します。`"2"` のような数を表す文字列は、従来どおり 2 として扱います。

fix(Sidebar): `notificationCount` なしで `countLabel` を渡すと、黙って捨てられていました。開発時に `console.warn` するようにしました。`notificationCount={0}` では警告しません。型は変えていません。型で絞ると利用者の型が変わり、major になるためです。
