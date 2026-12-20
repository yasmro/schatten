---
'@yasmro/schatten': minor
---

feat(lv2): 重ねて並べるアバター `AvatarGroup` を追加しました。`items` 配列（`name` / `src` / `fallback`）を `Avatar` として重ね、`max` を超えた分を「+N」のチップにまとめます。`size`（`sm` / `md` / `lg`）は全員とチップに揃って付きます。根は `role="group"` で、名前は `aria-label` か `aria-labelledby` で渡します。React 専用です。

CSS API: `.st-avatar-group` と、`.st-avatar-group--sm` / `--md` / `--lg` を追加しました。サブ要素のクラスは公開していません。per-component のサブパス `@yasmro/schatten/css/avatargroup` を追加し、サイズ予算 `css/avatargroup`（1.5 KB）を足しました。
