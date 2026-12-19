# Sidebar の設計（lv1・compound・ルーターのリンク・折りたたみの余地）

- **Status**: Accepted
- **Related**: [#729](https://github.com/yasmro/schatten/issues/729) (本判断),
  [component-architecture.md](../../.claude/rules/component-architecture.md) §1–§3,
  [css-api.md](../../.claude/rules/css-api.md),
  [ADR-0010](ADR-0010-no-layout-primitives.md)（2026-12-20 に [ADR-0011](ADR-0011-layout-primitives.md) が置き換えた）,
  [#744](https://github.com/yasmro/schatten/issues/744) (決定 12),
  [#764](https://github.com/yasmro/schatten/issues/764) (決定 13・14)

## Context

v1.5.0 で、ページの移動に使うリンクの一覧 `Sidebar` を足す。範囲は、リンクの一覧・
現在地の表示・グループ分けまでで、折りたたみとモバイルのドロワーは入れない。
公開 API は 1.0 の安定化の対象なので、後から変えると `major` になる点を先に決める。

## Decision

1. **lv1 にする。** `<nav>`・`<ul>`・`<li>`・`<a>` を自分で持ち、ほかの lv1 を組み合わせない。
2. **compound にする。** 公開するのは次の4つのコンポーネントで、variant と size の軸は持たない。

   | コンポーネント | 描く要素 | クラス |
   |---|---|---|
   | `Sidebar` | `<nav>` | `.st-sidebar` |
   | `SidebarGroup` | `<div>` + 見出しの `<div>` + `<ul>` | `.st-sidebar__group` / `__group-label` / `__list` |
   | `SidebarItem` | `<li>` | `.st-sidebar__item` |
   | `SidebarLink` | `<a>` | `.st-sidebar__link` |

   件数とドットの要素（`.st-sidebar__trailing` / `.st-sidebar__dot`）は `SidebarLink` が描く。

3. **ルーターのリンクは、利用者が自分の Link を描き、`sidebarLinkVariants()` を付ける。**
   `asChild` も、`linkComponent` のような prop も足さない。
4. **現在地は、リンクの属性 `aria-current="page"` だけで表す。** `isCurrent` のような prop は作らない。
   CSS も同じ属性を見る。
5. **グループの見出しは `SidebarGroup` の prop `label` にする。** 見出しの id を作り、
   `<ul aria-labelledby>` で一覧の名前にする。見出し要素（`<h2>` など）は描かない。
6. **幅・高さ・位置を持たない。** 置く場所と大きさは、利用者のレイアウトが決める。
7. **リンクの中身は `SidebarLink` の props で書く。** `label`（必須の文字列）、`icon`
   （Lucide のコンポーネント）、右側の `notificationCount`（任意で `countLabel` と `formatCount`）か `hasDot` + `dotLabel`。
   `children` は受け付けず、React での書き方を1つにする。
8. **`hasDot` を渡すときは、`dotLabel` を型で必須にする。** ドットは `role="img"` と
   `aria-label` で描くので、リンクの名前に意味が入る（例: 「Messages Unread messages」）。
   `dotLabel` が空文字のときは、名前のない `role="img"` を出さずにドットを `aria-hidden` にし、
   開発時に `console.warn` を出す。
9. **`notificationCount` と `hasDot` は同時に指定できない。** 型で禁止する。
10. **件数の意味は `countLabel` で足す。** 数字は、既定ではそのまま、`formatCount` を渡したときは
    整形した文字列（`99+` など）を読ませ、意味を後ろに足す。
    `notificationCount={12} countLabel="未読"` のリンク名は「Inbox 12 未読」になる。
    意味は `.st-sidebar__count-label`（視覚的に隠すテキスト）に入れ、画面には出さない。
    `countLabel` は `hasDot` と同時に指定できない。空文字や空白だけのときは無視し、開発時に
    `console.warn` を出す。
11. **`notificationCount={0}` は何も描かない。** 件数の枠ごと出さず、リンクの名前にも入れない。
12. **件数やドットの前に、空白を1つ描く。** CSS を読み込まない環境でも、名前が「Inbox12」に
    ならず「Inbox 12」になる。flex の中なので、見た目には出ない。
13. **`SidebarGroup` に渡した `aria-label` / `aria-labelledby` は、`<ul>` に付ける。**
    外側の `<div>` には付けない。見出しを表示しない一覧に、名前を付けられる。
    渡した名前は、`label` から付く名前を置き換える。空文字と空白だけの値は、渡していないものとして扱う。
    ほかの属性・`className`・`ref` は、これまでどおり外側の `<div>` に付く。
13. **`SidebarGroup` に渡した `aria-describedby` / `aria-description` / `aria-details` は、`<ul>` に付ける。**
    名前と説明の行き先を、同じ要素にそろえる。空文字と空白だけの値は付けない。
14. **`SidebarGroup` は `role` を受け付けない。** props の型から外し、型を通さずに渡された値も描かない。

## Rationale

- **flat（`items` の配列を渡す形）にしなかった理由。** リンクの要素を Sidebar が描くことになり、
  ルーターのリンクを渡すための prop が別に要る。アイコンやバッジを足すたびに、
  item の型も広がる。（リンク1つの中身は props にするが、一覧は配列にしない。）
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

### 件数とドットの書き方

リンクの左にラベル、右に件数やドットを置きたい、という要望が PR #739 で出た。最初は
`SidebarTrailing` / `SidebarDot` を子要素として並べる形にしたが、オーナーの要望
（「icon, label, hasDot, notificationCount とかで一緒くたにできないか」）で、リリース前に props にした。

- **子要素の形を残さなかった理由。** 同じ見た目の書き方が2つになる。また、子要素の形では
  slot を最後に置くこと、前に空白を入れることを、利用者が毎回守る必要があった。
- **ルーターのリンクの書き方。** 利用者が描くリンクには props が届かないので、件数とドットは
  `.st-sidebar__trailing` / `.st-sidebar__dot` を HTML と同じに書く。
- **同時指定を禁止した理由。** 件数があれば「何かある」ことはすでに伝わる。
  両方を出す需要が出たら、型を広げるのは `minor` でできる。逆に、後から禁止するのは `major` になる。
- **0 を表示しない理由。** `notificationCount={unread}` と書いたまま、未読がなくなれば消える。
- **リンクに `justify-content: space-between` を付けなかった理由。** アイコン付きのリンクは
  子が「アイコン・ラベル・件数」の3つになり、ラベルが中央に離れる。件数のないリンクでも、
  アイコンとラベルが両端に分かれる。枠の `margin-inline-start: auto` なら、この2つが起きない。
- **ドットの意味を、非表示のテキストにしなかった理由。** ドットは文字を持たず、`role="img"` と
  `aria-label` なら属性だけで済み、icon-only の Badge と同じ書き方である（component-architecture §8）。
- **件数の意味を、非表示のテキストにした理由。** 件数は数字の文字があり、そのあとに意味を続ければ
  リンク名が「Inbox 12 未読」と自然に読める。`aria-label` で置き換えると数字も意味も
  1つの文字列に入れ直すことになり、数字が二重になる。非表示のテキストには、公開クラス
  `.st-sidebar__count-label` を用意した（#755）。prop 名は、`dotLabel` と語尾をそろえて `countLabel` にした。
- **ドットの色。** 文字色（`currentColor`）にする。意味は `dotLabel` が持ち、色では区別しない。

### 件数の書式（#759）

`99+` や `1,024` の形で件数を出したい、という要望が PR #739 のレビューで出た。`formatCount`
（件数を受け取り、表示する文字列を返す関数）を足した。

- **`max` と桁区切りを別々の props にしなかった理由。** `99+` の `+` の文言と、桁区切りの記号
  （`1,024` か `1.024` か）は、文言と地域に当たる。Sidebar はどちらも持たない
  （`countLabel` と `dotLabel` も、利用者が渡す）。2つの props にすると、Sidebar がその既定を決めることになる。
  関数1つなら、上限と桁区切りを組み合わせた書き方も、利用者が自由に決められる。
- **読み上げを、見えている文字と同じにした理由。** 実数に置き換えると、音声操作の利用者が
  見えている「99+」を言ってもリンクを選べなくなる（WCAG 2.5.3）。実数を読ませたいときは
  `countLabel` に書く（「Inbox 99+ unread, over 99」）。
- **空白や文字列以外の返り値。** 空白だけなら件数を出さず、`countLabel` も出ない。`0` と同じ扱いである。
  文字列以外（`undefined` など）も同じ扱いで、開発時だけ `console.warn` を出す。
  関数が投げた例外は握りつぶさず、そのまま投げる（描画が止まる）。

### 一覧の名前の付け方

#744 で、v1.5.0 のリリース前に決めた。公開後に属性の行き先を変えると、挙動の変更になる。

- **`<div>` に残さなかった理由。** `<div>` には role がなく、名前を持てない
  （ARIA 1.2 は role `generic` への `aria-label` / `aria-labelledby` を禁止している）。
  残すと、書いた名前がどこにも使われない。
- **`listLabel` のような新しい prop にしなかった理由。** `aria-label` は型ですでに受け付けている。
  新しい prop を足しても、効果のない `aria-label` の書き方が残る。
- **`<div>` に `role="group"` を付けなかった理由。** 名前を持つのは一覧で足りる。
  group と list の2階層が、同じ名前で読み上げられることになる。
- **`label` より `aria-label` を優先した理由。** 明示した名前がコンポーネントの持つ名前に勝つ、
  という Checkbox / Switch / RadioGroup と同じ順序である。`aria-labelledby` は `aria-label` より
  優先して計算されるので、`aria-label` があるときは見出しの id を `<ul>` に付けない。
- **HTML の利用者。** `<ul class="st-sidebar__list">` に属性を直接書く。React と同じ DOM になる。

### 説明と role の行き先

#764 で、v1.5.0 のリリース前に決めた。決める前後の Chromium 159 のアクセシビリティツリー
（CDP の `Accessibility.getFullAXTree`）は、次のとおりである。

| 書き方 | 決める前 | 決めた後 |
|---|---|---|
| `label="Settings" aria-describedby="hint"` | list「Settings」、説明なし | list「Settings」、説明あり |
| `aria-label="Account" aria-describedby="hint"` | list「Account」、説明なし | list「Account」、説明あり |
| `label="Settings" aria-description="Admins only"` | list「Settings」、説明なし | list「Settings」、説明あり |
| `label="Settings" aria-details="more"` | details は `<div>` | details は list「Settings」 |
| `aria-label="Billing" role="group"` | 名前のない group の中に list「Billing」 | list「Billing」 |

- **説明の3つの属性を `<div>` に残さなかった理由。** `<div>` には role がなく、
  書いた説明や詳細は一覧に付かない。書き方によって行き先が分かれないよう、3つをそろえる。
- **`role` を `<div>` に残さなかった理由。** 名前は `<ul>` に付くので、`role="group"` は
  名前のない階層を一覧の外に1つ足すだけになる。
- **`role` を `<ul>` に付けなかった理由。** `<ul role="group">` は list でなくなり、
  項目の数などの一覧の情報が失われる。
- **`role` があるときだけ名前を `<div>` に付ける、としなかった理由。** `aria-label` の行き先が
  別の属性の値で変わる。また、group と list のどちらに `label` の名前を付けるかも決め直しになる。
- **型から外した理由。** 渡せるのに描かれない prop を残さないためである。
  需要が出たとき、受け付けるようにするのは `minor` でできる。逆に、公開後に外すのは `major` になる。

## Consequences

- 折りたたみは、破壊的変更なしに足せる。
  - グループの開閉: `SidebarGroup` に `collapsible` / `defaultOpen` を足す。指定したときだけ、
    `label` を `<button aria-expanded aria-controls>` の中に描く。既定の DOM は変わらない。
  - サイドバー全体の幅の切り替え: `Sidebar` に prop か修飾クラスを足す。
- モバイルのドロワーは、`Sidebar` をそのままドロワーの中に置ける。位置を持たないためである。
- `<nav>` の名前（`aria-label` か `aria-labelledby`）は、利用者が付ける。
- 利用者は、リンク1つに `SidebarItem` と `SidebarLink` の2階層を書く。
