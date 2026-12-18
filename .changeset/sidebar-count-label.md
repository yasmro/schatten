---
'@yasmro/schatten': minor
---

feat(Sidebar): `SidebarLink` に `countLabel` を足し、件数の意味（「未読」など）を読み上げに足せるようにしました。リンクの名前は「Inbox 12 未読」になり、`countLabel` は画面には表示されません。`notificationCount` が 0 のときと、空白だけのときは無視され、開発時に警告が出ます。`hasDot` とは同時に使えません。

CSS API: `.st-sidebar__count-label` を足しました。`.st-sidebar__trailing` の中で、数字の直後に置く視覚的に隠すテキストです。クラスだけで書く場合は `12 <span class="st-sidebar__count-label">未読</span>` と書きます。
