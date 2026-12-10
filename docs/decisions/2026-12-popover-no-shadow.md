# popover 層のパネルから影を外す（`--shadow-popover: none`）

- **Status**: Accepted
- **Related**: [#626](https://github.com/yasmro/schatten/issues/626) (本判断),
  [#625](https://github.com/yasmro/schatten/pull/625) (発見元のブランドレビュー),
  [#397](https://github.com/yasmro/schatten/issues/397) (Card・Dialog・Toast の影) /
  [brand-concept.md §3.4](../brand-concept.md),
  [api-stability.md](../../.claude/rules/api-stability.md)

## Context

#625 のブランドレビューで、popover 層のパネルは light で枠線（`--color-border-strong`）と
影（`--shadow-popover` = `--shadow-md`）の両方を持ち、dark では影がほとんど見えず、
モードで扱いがそろっていないと指摘された。brand-concept §3.4 は「Schatten の陰影は
`box-shadow` ではなく、墨と和紙の階調である」とする。Tooltip は枠線を持たず、
反転した面で区切っている。

## Decision

- popover 層（Popover・Select・DropdownMenu・Tooltip、DatePicker のパネル、Combobox）の
  影を外す。
- トークン `--shadow-popover` は残し、値を `none` にする。名前は変えない。
- 各 CSS は `box-shadow: var(--shadow-popover, none)` とする。宣言を残すことで、
  利用者が `--shadow-popover` を上書きして影を戻せる。フォールバックを `none` にするのは、
  トークンを含まない per-component CSS で旧来の影が出ないようにするため。
- Dialog・Toast・Card は扱わない。分離の仕組みが違う（#397 で決める）。

## Rationale

- 層は枠線と面の階調で示せており、影は二重の合図になっている。
- dark で効かない影は、モードごとの扱いの差になる。
- `none` を値にする方が、トークンを削除するより安全。削除は破壊的変更（`major`）になる。

## Consequences

- 利用者が `var(--shadow-popover)` を自分の CSS で使っていると、影がなくなる。
  トークン値の調整なので `minor`。changeset に記す。
- 影を戻したい利用者は、`:root { --shadow-popover: <値>; }` で上書きする。
- Combobox（#616）は、develop に入った後に同じ形（`var(--shadow-popover, none)`）にそろえる。
