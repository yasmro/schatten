# Changeset Writing Guideline

## Overview

changeset の本文は、そのまま `CHANGELOG.md` と GitHub の Release Note になる。読み手は、パッケージを使う利用者である。この規則は、本文の言語・文体・接頭辞・書体・長さを決める。

どのバージョンにするか（`patch` / `minor` / `major`）と、`BREAKING:` などの接頭辞を使う場面は [api-stability.md](api-stability.md#changelog-conventions) が決める。この規則は、その本文の書き方だけを扱う。

この規則は、これから書く changeset に適用する。公開済みの Release Note と、すでにある changeset は書き直さない。CI の自動検査もない。レビューで確かめる。既存の changeset に規則違反が残っていても、移行しない方針である。

## 規則

1. **言語は日本語で書く。**
2. **文末は「〜した」（である調）にする。** 「〜しました」（ですます調）は使わない。
3. **本文の先頭に接頭辞を付ける。** 種類は次の 3 つである。
   - `feat(X):` — 機能の追加
   - `fix(X):` — 不具合の修正
   - `docs(X):` — 利用者に見える文書の変更
4. **`X` は、変更したコンポーネントや領域の名前にする。** 複数あるときは `fix(Select / Combobox):` のように `/` でつなぐ。
5. **CSS だけの変更は、`(X)` の代わりに `CSS API:` を付ける。** `CSS API: fix(a11y):` のように、`CSS API:` と `feat(X):` / `fix(X):` を重ねない。コンポーネントの変更に伴うクラスの増減は、本文の次の段落に `CSS API:` で書く。`BREAKING:` / `Types:` / `Deprecated:` を使う場面と書式は、[api-stability.md](api-stability.md#changelog-conventions) に従う。
6. **コンポーネント名・prop 名・CSS クラス名・CSS 変数名・パスは、コードの書体で書く。** 例: `Toast`、`sideOffset`、`.st-btn`、`--color-solid`。
7. **1 項目は、3 文までにする。** 順序は「何が変わったか → 利用者への影響 → 移行手順」とする。移行手順は、破壊的変更や既定値の変更で、利用者が何かをする必要があるときだけ書く。バージョンを選んだ理由は書かない。
8. **1 つの項目には 1 つの変更だけを書く。** 変更が複数あるなら、changeset を分ける。

## 良い例と悪い例

どちらも、v1.6.0 の実際の項目を元にしている。悪い例の引用は、長いものを途中で省略している。良い例は、同じ変更を規則どおりに書き直したものである。

### 例 1: 既定値の変更（#814）

悪い例（v1.6.0 の項目）:

> fix(Popover): `PopoverContent` の `sideOffset` の既定値を 8 から 4 にしました。Select・Combobox・DropdownMenu とトリガーとの間隔（4px）がそろい、`Popover` を使う `DatePicker` と `DateRangePicker` のパネルもトリガーに 4px 近づきます。公開 prop の既定値の変更ですが、公開面の追加・削除・改名はないので patch としました。`Popover` を直接使う場合は、以前の間隔にするには `sideOffset={8}` を渡してください。`DatePicker` と `DateRangePicker` は `sideOffset` を受け取らないため、以前の 8px には戻せず、間隔は 4px に固定されます（パネルがトリガーに 4px 近づくだけで、重なりや見切れはありません）。

直す点は次の 3 つである。

- 文末が「〜しました」「〜してください」で、である調になっていない。
- 5 文あり、3 文を超えている。
- バージョンを patch にした理由は、利用者に関係しない。バージョンを選んだ理由は本文に書かず、レビューで説明する（規則 7）。

良い例:

> fix(Popover): `PopoverContent` の `sideOffset` の既定値を 8 から 4 にした。`Select`・`Combobox`・`DropdownMenu` とトリガーの間隔がそろい、`DatePicker` と `DateRangePicker` のパネルもトリガーに 4px 近づく。以前の間隔にするには、`Popover` で `sideOffset={8}` を渡す。

`DatePicker` と `DateRangePicker` は `sideOffset` を受け取らず、以前の間隔には戻せない。この点は、利用者の操作で解決できないため、良い例では省いた。実際に書くときは、影響が大きければ 1 文足してよい（3 文以内）。

### 例 2: CSS だけの変更（#788）

悪い例（v1.6.0 の項目）:

> CSS API: fix(a11y): forced-colors（Windows のハイコントラスト）で、フォーカスしたコンポーネントの枠が見えるようにしました。フォーカスの枠を `box-shadow` だけで描いていたため、forced-colors では何も表示されませんでした。`:focus-visible` で `outline: none` にしていたコンポーネント（Button / Badge / …）は、`outline: 2px solid transparent` に変えました。DatePicker・DateRangePicker と Combobox の検索欄にも同じ枠を足し、…（以下、省略。元の項目は約 7 文）

直す点は次の 4 つである。

- `CSS API:` と `fix(a11y):` を重ねている。
- 文末がですます調である。
- 約 7 文あり、3 文を超えている。
- コンポーネント名がコードの書体になっていない。

良い例:

> CSS API: forced-colors（Windows のハイコントラスト）で、フォーカスしたコンポーネントの枠が見えるようにした。フォーカスの枠を `box-shadow` だけで描いていたため、forced-colors では枠が表示されなかった。通常の表示は変わらず、クラス名と属性の増減もない。

細かい変更の一覧（対象のコンポーネントなど）は、changeset ではなく PR の説明に書く。

## 書く前の確認

- 先頭は `feat(X):` / `fix(X):` / `docs(X):` / `CSS API:` のどれかか。
- 文末は「〜した」か。
- 名前はコードの書体か。
- 3 文以内か。移行手順は、利用者が何かをするときだけ書いたか。
