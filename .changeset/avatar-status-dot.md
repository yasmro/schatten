---
'@yasmro/schatten': minor
---

feat(Avatar): 右下に重ねる状態の点を足した。`status`（`online` / `away` / `busy` / `offline`）と、点が何を表すかを支援技術に伝える `statusLabel` を一緒に渡す。色だけでなく、塗り・欠け・横棒・輪の形でも区別する。

CSS API: 新しいクラス `.st-avatar__status` と、状態を表す属性 `data-status` を足した。点を持つ `.st-avatar` は `overflow: visible` になる。
