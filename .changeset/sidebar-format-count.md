---
'@yasmro/schatten': minor
---

feat(Sidebar): `SidebarLink` に `formatCount` を追加した。`notificationCount` を `99+` や `1,024` の形で表示でき、返した文字列が見た目とリンクの名前（「Inbox 99+」）の両方に使われる（WCAG 2.5.3）。実数を読ませたいときは `countLabel` に書き、`hasDot` とは組み合わせられない。渡さなければ従来どおりで、CSS の変更はない。
