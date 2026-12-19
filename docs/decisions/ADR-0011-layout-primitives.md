# ADR-0011: レイアウト部品（Box / Flex / Grid）を lv1 として提供する

- **Status**: Accepted
- **Date**: 2026-12-20
- **Supersedes**: [ADR-0010](ADR-0010-no-layout-primitives.md)
- **Related**: #823（本 ADR の実装） /
  [css-api.md](../../.claude/rules/css-api.md),
  [component-architecture.md](../../.claude/rules/component-architecture.md) §1 / §7,
  [lv2-composition-guideline.md](../../.claude/rules/lv2-composition-guideline.md) D1 / §5.3,
  [ADR-0003](ADR-0003-framework-agnostic.md), [ADR-0009](ADR-0009-no-polymorphic-as.md)

## Context

ADR-0010 は、`Stack` / `Box` / `Grid` / `Flex` を提供しない、と決めた。理由は 2 つあった。

1. Tailwind のレイアウト用ユーティリティと衝突し、消費者に意見を押し付ける。
2. `utilities` 層を Schatten が埋めると、消費者が同じ層で上書きする余地がなくなる。

その後、状況が 3 点変わった。

- 公開済みの CSS は Tailwind を使わない（#317）。消費者に Tailwind は要らず、`gap-4` のようなクラスは Schatten の利用者には届かない。
- 部品の `.css` には、すでに `display: flex` と `display: grid`（`inline-` を含む）を書いた行が 74 行ある（2026-12-20 に `origin/develop` の `src/components/*.css` で `git grep -E "display:[[:space:]]*(inline-)?(flex|grid)"` を数えた。issue の本文は 56 行と書いていたが、確かめた数ではなかった）。「レイアウトは lv1 の CSS に書かない」という記述は、実態と合っていない。
- 余白・間隔・並びを props で、トークンに沿って書きたい、という要望が出た（#823）。`Patterns/Layout` の生の CSS では、トークン名を毎回手で書くことになる。

ADR-0010 は「実需が出たら、新しい番号で置き換えて再検討する」と書いていた。本 ADR がその再検討である。

## Decision

**`Box`・`Flex`・`Grid` の 3 つを lv1 として提供する。** `Stack` / `Inline` / `HStack` / `VStack` は足さない。

- **公開面は props と `.st-*` クラスに限る。** React の部品と、素の HTML 用のクラス（`.st-box` / `.st-flex` / `.st-grid` とその修飾子）の両方で使える（区分 A）。
- **CSS は `@layer components` に置く。** `utilities` 層は空のまま、消費者用に残す。
- **値はトークンに沿った閉じた集合にする。**
  - 間隔の段は 9 段（`0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16`）。値は公開済みの `--spacing-<段>` と同じ番号。
  - `as` は 8 つのタグ（`div` / `span` / `section` / `article` / `aside` / `nav` / `ul` / `ol`）。`ElementType` は受け付けない。
  - `Flex` の `direction` は `row` と `column` だけ。`Grid` の `columns` は `1 | 2 | 3 | 4 | 6 | 12`。
  - `Grid` だけ、`autoFit`（`sm` 12rem / `md` 16rem / `lg` 20rem / `xl` 28rem）で、列を自動で折り返せる。
- **入れないもの。** `row-reverse` / `column-reverse` と `order`（見た目の順序と、DOM・フォーカスの順序がずれる。WCAG 1.3.2・2.4.3）。ブレークポイントごとに値を変える props（クラスが掛け算で増え、ブレークポイントのトークンもない）。`asChild`（`component-architecture.md` §3 の既定どおり。別の要素に見た目だけ付けるときは `boxVariants()` / `flexVariants()` / `gridVariants()` を使う）。
- **役割（role）は持たない。** 3 つとも、描画する要素のものをそのまま使う。`as="ul"` / `"ol"` のときは、プリフライトが `list-style: none` を設定し、Safari（VoiceOver）がリストの意味を落とすことがあるため、利用者が `role="list"` を付ける。部品は付けない（`as` の挙動を揃えるため）。

## Rationale

ADR-0010 の 2 つの理由に、次のように答える。

- **理由 1（Tailwind と衝突し、意見を押し付ける）。** 提供するのは 3 つだけで、使うかどうかは消費者が決める。使わない消費者のバンドルには、部品別の CSS（`css/box` など。各 300 B 弱）も React の部品も入らない。Tailwind のユーティリティとは、クラス名（`st-` 接頭辞）も層（`components`）も別で、衝突しない。
- **理由 2（`utilities` 層を埋めて、上書きの余地を奪う）。** `.st-box` などは `components` 層にあり、`utilities` 層は空のままである。消費者の Tailwind は、これまでどおり勝つ。

lv1 とする根拠は、[component-architecture.md](../../.claude/rules/component-architecture.md) §1 のステップ 1 である。3 つとも、ほかの lv1 を組み合わせない。`<div>` に `.st-*` クラスを付けた部品そのものである（`Skeleton` と同じ）。lv2 の昇格条件 G2（正しい組み方が 1 つで、間違うと a11y や安全に害が出る）にも当たらない。

検討した他案:

- **提供しないまま、`Patterns/Layout` の生の CSS を案内する（ADR-0010 のまま）。** 棄却。トークン名を毎回手で書くことになり、値がトークンの外へずれる。
- **`Stack` も足す。** 棄却。`Flex direction="column"` と同じ表現力で、公開面が二重になる。
- **間隔の段を公開済みの 14 段すべてにする。** 棄却。クラスが約 110 個になる。5・10・20・24 は、あとから足せる（`minor`）。削るのは破壊的変更になる。
- **段を 5 段（`0・2・4・8・16`）にする。** 棄却。`gap-3`（12px）と `gap-6`（24px）が要る場面が多い。
- **`as` を持たず、`*Variants()` だけにする。** 棄却。`<Flex as="ul">` が書けなくなる。
- **`as` から `ul` / `ol` を除く。** 棄却。リストのレイアウトで使えなくなる。a11y の注意は TSDoc と Storybook で示す。
- **`Grid` の `autoFit` を持たない。** 棄却。ブレークポイントなしで列を折り返せる手段が、`columns` にはない。ブレークポイントのトークンは足さない。`autoFit` の最小幅は、すでに使っている幅（Combobox の最小 12rem と 16rem、Select / Popover の最大 20rem、Dialog の最大 28rem）から選んだ。`--spacing-*` は最大 6rem のため、段の値は導けない。

## Consequences

- (+) 余白・間隔・並びを、トークンに沿って、props か `.st-*` クラスで書ける。React を使わない消費者も同じ見た目になる。
- (+) 閉じた集合なので、値がトークンの外へずれない。
- (−) 公開面が増える。クラスが 75 個（334 → 409 個）、部品が 3 つ、型が増える。削除・改名は `major` になる。
- (−) `align` と `justify` は、CSS の `align-items` と `justify-content` を指す。`Text` の `align`（`text-align`）とは意味が違う。TSDoc と `component-api-conventions.md` の表に書く。
- (−) `Patterns/Layout` の生の CSS の例と、`Box` / `Flex` / `Grid` が、並んで存在する。生の CSS の例は、props で足りない並び（任意の列数など）に使う。
- **今回やらないこと。** 既存の lv1（Card / Callout / PageHeader など）の内部の `flex` / `grid` を、`.st-flex` などに置き換えること。サイト `schatten-site` の `guides/layout/` の直し（別リポジトリ）。レスポンシブの props（ブレークポイントのトークンが要る。必要になったら、新しい ADR で決める）。

## Review

- 2026-12-20 — オーナーが、`Box` / `Flex` / `Grid` の 3 つを lv1 とすること、`as` は 8 タグ、間隔は 9 段、レスポンシブは `Grid` の `autoFit` だけ、と決めた（#823）。
