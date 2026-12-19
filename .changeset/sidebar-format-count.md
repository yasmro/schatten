---
'@yasmro/schatten': minor
---

`SidebarLink` に `formatCount` を足した。`notificationCount` の表示を `99+` や `1,024` の形にできる。

- `formatCount={(n) => (n > 99 ? '99+' : n.toLocaleString('en-US'))}` のように、件数を受け取って文字列を返す関数を渡す。返した文字列が、見た目と、リンクの名前（「Inbox 99+」）の両方に使われる。
- 見た目と名前を同じ文字列にしたのは、音声操作の利用者が見えている文字を言えるようにするため（WCAG 2.5.3）。実数を読ませたいときは `countLabel` に書く（`countLabel="unread, over 99"`）。
- 渡さなければ、これまでどおり件数をそのまま表示する。`hasDot` とは組み合わせられない。CSS の変更はない。
