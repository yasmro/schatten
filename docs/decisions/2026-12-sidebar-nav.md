# Sidebar の設計（lv1・compound・ルーターのリンク・折りたたみの余地）

- **Status**: Accepted
- **Related**: [#729](https://github.com/yasmro/schatten/issues/729) (本判断),
  [component-architecture.md](../../.claude/rules/component-architecture.md) §1–§3,
  [css-api.md](../../.claude/rules/css-api.md),
  [ADR-0010](ADR-0010-no-layout-primitives.md)

## Context

v1.5.0 で、ページの移動に使うリンクの一覧 `Sidebar` を足す。範囲は、リンクの一覧・
現在地の表示・グループ分けまでで、折りたたみとモバイルのドロワーは入れない。
公開 API は 1.0 の安定化の対象なので、後から変えると `major` になる点を先に決める。

## Decision

1. **lv1 にする。** `<nav>`・`<ul>`・`<li>`・`<a>` を自分で持ち、ほかの lv1 を組み合わせない。
2. **compound にする。** 公開するのは次の6つのコンポーネントで、variant と size の軸は持たない。

   | コンポーネント | 描く要素 | クラス |
   |---|---|---|
   | `Sidebar` | `<nav>` | `.st-sidebar` |
   | `SidebarGroup` | `<div>` + 見出しの `<div>` + `<ul>` | `.st-sidebar__group` / `__group-label` / `__list` |
   | `SidebarItem` | `<li>` | `.st-sidebar__item` |
   | `SidebarLink` | `<a>` | `.st-sidebar__link` |
   | `SidebarTrailing` | `<span>` | `.st-sidebar__trailing` |
   | `SidebarDot` | `<span role="img">` | `.st-sidebar__dot` |

3. **ルーターのリンクは、利用者が自分の Link を描き、`sidebarLinkVariants()` を付ける。**
   `asChild` も、`linkComponent` のような prop も足さない。
4. **現在地は、リンクの属性 `aria-current="page"` だけで表す。** `isCurrent` のような prop は作らない。
   CSS も同じ属性を見る。
5. **グループの見出しは `SidebarGroup` の prop `label` にする。** 見出しの id を作り、
   `<ul aria-labelledby>` で一覧の名前にする。見出し要素（`<h2>` など）は描かない。
6. **幅・高さ・位置を持たない。** 置く場所と大きさは、利用者のレイアウトが決める。
7. **件数やドットは、リンクの最後の子 `SidebarTrailing` に置く。** `SidebarLink` の prop にはしない。
   右寄せは、`SidebarTrailing` の `margin-inline-start: auto` で行う。
8. **ドットは `SidebarDot` で描き、意味を表す `label` を必須にする。** `role="img"` と
   `aria-label` を付けるので、リンクの名前に意味が入る（例: 「Messages Unread messages」）。

## Rationale

- **flat（`items` の配列を渡す形）にしなかった理由。** リンクの要素を Sidebar が描くことになり、
  ルーターのリンクを渡すための prop が別に要る。アイコンやバッジを足すたびに、
  item の型も広がる。
- **`asChild` を足さなかった理由。** 新しい lv1 には足さない決まりである（§3）。
  Next.js の `Link` も React Router の `NavLink` も `className` を受け取る。
  `NavLink` は `aria-current="page"` を自分で付ける。`asChild` は後から `minor` で足せる。
- **`SidebarItem` と `SidebarLink` を分けた理由。** `SidebarLink` が `<li>` まで描くと、
  ルーターのリンクを使う利用者が `<li>` を置けなくなる。
- **prop `isCurrent` を作らなかった理由。** ルーターのリンクと HTML の利用者は、
  どちらも属性を直接書く。prop を足すと、同じ状態の書き方が2つになる。
- **見出しを見出し要素にしなかった理由。** 正しい見出しレベルはページによって違う。
  一覧との関連づけは `aria-labelledby` で足りる。必要になれば、`headingLevel` を `minor` で足せる。
- **`SidebarGroupLabel` を別のコンポーネントにしなかった理由。** 見出しと一覧の id の受け渡しに
  context か利用者の手書きが要る。また、折りたたみでは見出しが開閉のボタンになるので、
  見出しの要素は `SidebarGroup` が持っておくほうがよい。

### 件数とドットの置き方

リンクの左にラベル、右に件数やドットを置きたい、という要望が PR #739 で出た。

- **prop（`trailing`）にしなかった理由。** ルーターのリンクは利用者が描くので、
  `SidebarLink` の prop は届かない。子要素なら、どちらのリンクでも同じに書ける。
- **リンクに `justify-content: space-between` を付けなかった理由。** アイコン付きのリンクは
  子が「アイコン・ラベル・件数」の3つになり、ラベルが中央に離れる。件数のないリンクでも、
  アイコンとラベルが両端に分かれる。`margin-inline-start: auto` なら、左右に分かれる見た目は同じで、
  この2つが起きない。
- **件数に専用のコンポーネントを作らなかった理由。** 件数は文字であり、slot に直接書ける。
  件数とドットを並べることもできる。
- **ドットの意味を、非表示のテキストにしなかった理由。** Schatten には visually-hidden の
  公開クラスがなく、HTML の利用者に書き方を別に用意することになる。`role="img"` と `aria-label` は
  属性だけで済み、icon-only の Badge と同じ書き方である（component-architecture §8）。
- **ドットの色。** 文字色（`currentColor`）にする。意味は `label` が持ち、色では区別しない。

## Consequences

- 折りたたみは、破壊的変更なしに足せる。
  - グループの開閉: `SidebarGroup` に `collapsible` / `defaultOpen` を足す。指定したときだけ、
    `label` を `<button aria-expanded aria-controls>` の中に描く。既定の DOM は変わらない。
  - サイドバー全体の幅の切り替え: `Sidebar` に prop か修飾クラスを足す。
- モバイルのドロワーは、`Sidebar` をそのままドロワーの中に置ける。位置を持たないためである。
- `<nav>` の名前（`aria-label` か `aria-labelledby`）は、利用者が付ける。
- 利用者は、リンク1つに `SidebarItem` と `SidebarLink` の2階層を書く。
