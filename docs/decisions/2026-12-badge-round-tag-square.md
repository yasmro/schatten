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

## 追記: フィールドの中の Tag（2026-12-23）

`TagsInput` と `MultiSelect` のフィールドの中に置く `Tag` は、枠線を外して薄く塗る。単独の `Tag` は変えない。
フィールドの外枠・`Tag` の枠線・リストの区切り線が重なると、煩わしいためである。
`Badge` との区別は、直角であることと tone がないことで保つ。

- **色**: 新しいトークンは作らず、`--color-surface-hover` を半分に薄める。パネルの紙の色と同じ暖かさになる。
  disabled の `Tag` は、disabled の面に合わせて寒色のまま（`currentColor` の 8%）にする。
- **✕**: 欄の中では `--color-foreground-muted` にし、hover と focus で文字と同じ濃さに戻す。
- **read-only**: 暖かい面に沈まないよう、`TagsInput` の read-only では `--color-surface-hover` を薄めずに使う。
- **error**: error の面では暖かい塗りが沈むので、`--color-foreground` の 8% にする。light では面より暗く、dark では明るくなる。`Tag` に状態の色は付けない。
- **値がない欄**: `MultiSelect` の左右の余白は `Combobox` と同じ 12 / 16 / 20px にし、プレースホルダの開始位置と矢印の位置をそろえる。
- **余白**: タグがある欄は、上下と左の余白をそろえる（sm 5px・md 6px・lg 8px）。lg の欄の中の `Tag` は、上下の余白を 4px にする。
- **全消去の ✕**: `MultiSelect` は丸で囲んだ ✕ にし、下向き矢印の側に寄せる。1件を消す ✕ と、役割を形と位置で区別する。
- **文字**: 欄の中の `Tag` は、入力欄の文字と同じ大きさと太さ（400）にする。確定した値が入力中の文字より小さく見えないようにする。`Tag` の高さは変えない。
- **実現方法**: `Tag` に prop を足さず、フィールド側の CSS で指定する。公開 API が増えない。
