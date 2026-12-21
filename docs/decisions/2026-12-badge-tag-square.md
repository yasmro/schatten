# Badge と Tag の角を直角にする

Status: Accepted (2026-12-22)

## 決めたこと

`Badge` と `Tag` の `border-radius` を `var(--radius-none, 0)` にする。
`--radius-pill` は `Radio` と `Switch` だけが使う。

## 理由

- **方針**: Button・Input・Dialog はすでに直角である。Badge と Tag だけが丸いと、
  同じ画面で角の形が二通りになる。丸は、形が機能を示す Radio（選択肢）と Switch（つまみ）に限る
  （[brand-concept §3.5](../brand-concept.md)）。
- **トークンの選択**: 既存の `--radius-none`（レイヤー 2、公開済み）を使い、新しいトークンは作らない。
  - `--radius-control`（6px）は「丸み」を持つ値であり、直角にならない。
    Button・Input・Dialog が直角のまま `--radius-control` を使わないのと、整合しない。
  - `--radius-pill` の値を 0 にすると、Radio と Switch も直角になる。形が機能を示すため、これは避ける。
  - 新しいトークン（例: `--radius-tag`）は、公開面（manifest・registrar）を増やすだけで、
    `--radius-none` 以上の意味を持たない。api-stability のレイヤー 3 に当てはまる理由もない。
    直角を「役割」として名づけるのは、Badge と Tag 以外に使い手が現れてからでよい。
- **Tag と Badge の区別**: 形（どちらも丸い）では区別できなくなる。区別は、面の濃さ
  （Tag は `--color-surface`、中立の Badge は `--color-surface-hover`）と、削除ボタンの有無で保つ。

## 影響

- 利用者の見た目が変わる。以前の形に戻すには、`.st-badge { border-radius: 9999px }` のように上書きする。
- `--radius-pill` は公開トークンのまま残り、値も変わらない。
