---
'@yasmro/schatten': patch
---

fix(PageHeader, EmptyState, Accordion): `headingLevel` に 1〜6 の範囲外の値（JavaScript の利用者のみ）が渡されると `<h7>` のような未知の要素になり、見出しが消えていました。範囲外の整数は 1〜6 に丸め、整数でない値は既定のレベルに戻し、どちらも開発時に 1 回だけ `console.warn` します。

feat(Sidebar): `notificationCount` なしで `countLabel` を渡すと、黙って捨てられていました。開発時に `console.warn` するようにしました。`notificationCount={0}` では警告しません。型は変えていません。型で絞ると利用者の型が変わり、major になるためです。

docs(ConfirmDialog): `role="dialog"` のままで `alertdialog` にしない理由と、外側クリックで閉じる挙動を TSDoc に書きました。docs(README): 部品別の CSS が、内部で使う部品の CSS を別に必要とする組み合わせの一覧を足しました。
