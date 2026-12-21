# Badge は丸、Tag は直角で背景を塗らない

Status: Accepted (2026-12-22)

## 決めたこと

- `Badge` の `border-radius` は `--radius-pill` のままにする（変更しない）。
- `Tag` の `border-radius` は `var(--radius-none, 0)`（直角）にする。
- `Tag` の背景は塗らない（`background-color: transparent`、枠線だけ）。無効（disabled）のときも塗らない。
- `--radius-pill` を使うのは `Badge`・`Radio`・`Switch` である。

## 経緯

最初の案は、`Badge` と `Tag` をそろって直角にするものだった（PR #852）。
3 案（両方直角・Badge 丸 Tag 直角・Badge 直角 Tag 丸）を比べた結果、案 2 を選んだ。

## 理由

- **Badge を丸にする**: solid・outline・success・error の `Badge` は、直角だと
  Button（特に Secondary・Destructive）に近く見える。丸にすると、押せる部品ではなく、
  状態を示す印だと形で分かる。
- **Tag を直角にする**: 丸い `Badge` と形で離れる。値を持つ部品であり、削除ボタンが付く。
- **Tag の背景を塗らない**: 以前の `--color-surface` は白で、Secondary `Button` の背景と同じだった。
  背景なしにすると、Button と塗りで離れ、Card など `--color-surface` の面の上でも
  周りと同じ色になって溶け込まない（枠線だけが形を示す）。
- **トークンの選択**: 新しいトークンは作らない。`Badge` は既存の `--radius-pill`、
  `Tag` は既存の `--radius-none` を使う。`--radius-control`（6px）は直角にならない。
- **無効の Tag**: 背景を塗らず、枠線を `--color-border-disabled`、アイコンを
  `--color-foreground-disabled` にする。文字は、読める濃さ（`--color-foreground-muted`）を保つ
  （通常の文字として WCAG 1.4.3 の対象のため）。

## 影響

- `Badge` の見た目は変わらない。`Tag` はまだリリースされていないため、利用者への影響はない。
- `Tag` と `Button` は、どちらも直角である。見分けは、背景の有無（Secondary Button は白）、
  大きさ、削除の × で保つ。
