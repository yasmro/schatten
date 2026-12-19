---
'@yasmro/schatten': minor
---

`Avatar` に、右下に重ねる状態の点を足した。`status`（`online` / `away` / `busy` / `offline`）と `statusLabel` を渡すと出る。省略すると、これまでと同じ見た目になる。

- `<Avatar src="/u.jpg" alt="Alice" status="online" statusLabel="Online" />` のように渡す。`statusLabel` は点が何を表すかを支援技術に伝える文言で、`status` を渡すときは必須。文言は Schatten が持たないので、利用者の言語で渡す。点は `role="img"` で、`statusLabel` が名前になる。
- 色だけで区別しない。`online` は塗りつぶし、`away` は欠けのある塗りつぶし、`busy` は横棒のある塗りつぶし、`offline` は中を抜いた輪になる。色は `--color-success` / `--color-warning` / `--color-error` / `--color-foreground-muted`。
- 点を `Card` など `--color-background` 以外の面に置くときは、非公開の `--schatten-avatar-status-ring` で縁の色を合わせる（公開の変数ではない）。

CSS API: 新しいクラス `st-avatar__status`、新しい属性 `data-status`（`online` / `away` / `busy` / `offline`）。点を持つ `.st-avatar` は `overflow: visible` になり、`.st-avatar__image` に `border-radius: inherit` が付く。点のない `Avatar` の見た目と、既存の VRT のスクリーンショットは変わらない。`css/avatar` は 595 B（brotli）で、予算 1.5 KB の内に収まっている。

Types: `AvatarProps` が `interface` から `type` に変わった。`status` と `statusLabel` を「両方ある形」と「どちらも要らない形」の union にして、`status` だけを渡すと型エラーになるようにしたため（`SidebarLink` の `hasDot` / `dotLabel` と同じ作り）。`interface MyAvatarProps extends AvatarProps { … }` と書いている型は、`extends` できなくなりコンパイルエラーになる。`type MyAvatarProps = AvatarProps & { … }` に書き換える。`<Avatar>` を使うだけのコードと、`AvatarProps` を引数の型に使うだけのコードは変わらない。`AvatarStatus` 型も export した。
