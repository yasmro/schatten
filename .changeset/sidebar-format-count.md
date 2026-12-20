---
'@yasmro/schatten': minor
---

feat(Sidebar): `SidebarLink` に `formatCount` を追加した。`notificationCount` を `99+` や `1,024` の形で表示でき、返した文字列が見た目とリンクの名前（「Inbox 99+」）の両方に使われるので、音声操作の利用者が見えている文字をそのまま言える（WCAG 2.5.3）。実数を読ませたいときは `countLabel` に書く。`hasDot` とは組み合わせられず、渡さなければ従来どおりである。

CSS API: 変更はない。
