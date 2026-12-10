# Card・Dialog・Toast の影は強めない（shadow スケールは据え置く）

- **Status**: Accepted
- **Related**: [#397](https://github.com/yasmro/schatten/issues/397) (本判断),
  [#626](https://github.com/yasmro/schatten/issues/626) (popover 層の影を外す。[決定記録](2026-12-popover-no-shadow.md)),
  [#318](https://github.com/yasmro/schatten/issues/318) (出自) /
  [brand-concept.md §3.4](../brand-concept.md),
  [api-stability.md](../../.claude/rules/api-stability.md)

## Context

#318 のレビューで、shadow スケールが全段 0.1 alpha 前後で、白背景の上の「浮き」が弱いと分かった。
Toast を `--shadow-md` から `--shadow-lg` に上げても VRT baseline が変わらなかった。
#397 は、スケール全体を強めるかを問うた。

その後 #626 で、brand-concept §3.4「Schatten の陰影は `box-shadow` ではなく、墨と和紙の階調である」に
照らして、popover 層の影を外すと決めた。#397 の対象は、残る Card（`--shadow-card`）・
Dialog（`--shadow-modal`）・Toast（`--shadow-toast`）の 3 つになった。

## Decision

- Card・Dialog・Toast の影は強めない。現在の割り当て（`--shadow-sm` / `--shadow-lg` / `--shadow-md`）を維持する。
- 浮きが足りない場合は、影ではなく border と surface の明度差（墨と和紙の階調）で出す。
- 将来強める場合も、変えるのは primitive（`--shadow-sm〜xl`）ではなく、semantic の割り当て
  （例: `--shadow-modal: var(--shadow-xl)`）。primitive は Tailwind 慣習の名前で、利用者と値を共有する意図がある
  （api-stability.md 層 2）。
- dark モードで影は足さない。黒の影は暗い背景でほぼ見えない。
- トークン値と CSS は変えない。changeset は不要。

## Rationale

- #626 と同じ根拠（§3.4）が、この 3 つにも当てはまる。popover 層だけ影を外して、残りを強めると、
  影の方針がコンポーネントごとにばらつく。
- 影を強めても、白背景では効果が小さい（#318 の Toast で確認済み）。dark では効かない。
- 割り当てを変える方式にしておけば、値の調整は `minor` で済み、利用者の Tailwind との共有値を動かさない。

## Consequences

- 利用者への影響はない。
- 影を強める案が将来出たら、新しい issue を起票する。この記録は、その時の出発点になる。
