---
'@yasmro/schatten': minor
---

feat(AvatarGroup): 重ねて並べるアバター `AvatarGroup`（lv2）を追加した。`items` 配列（`name` / `src` / `fallback`）を `Avatar` として重ね、`max` を超えた分を「+N」のチップにまとめる。`size`（`sm` / `md` / `lg`）は全員とチップに付き、根は `role="group"` で、名前は `aria-label` か `aria-labelledby` で渡す。React 専用である。

CSS API: `.st-avatar-group` と `.st-avatar-group--sm` / `--md` / `--lg` を追加した。サブパス `@yasmro/schatten/css/avatargroup`（予算 1.5 KB）も追加した。
