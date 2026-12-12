# UI SDK の試作: トランスファーリスト（調査報告）

調査用の試作。出荷しない。`@ui-sdk/core` と `@ui-sdk/react` は 0.1.0-beta.25 で試した。日付は 2026-12-12。

## 結論

UI SDK で、schatten の見た目のトランスファーリストを作れた。`pnpm typecheck`、`pnpm lint`、`pnpm test`、`pnpm build`、`pnpm size`、`audit:coverage`、`check:manifest` は通った。`dist` に `ui-sdk` の文字列は入らず、バンドルも manifest も変わらなかった。

ただし、このまま出荷する案は採らない。理由は 3 つある。

- UI SDK は React 19 以上を要求する。schatten の `peerDependencies` は `^18 || ^19` であり、範囲を狭めると `major` になる。
- UI SDK はベータ版であり、`dependencies` に入れる安定性がない。
- 出荷するなら lv1 に当たる（後述）。vanilla HTML の経路で動かせないため、`.st-*` クラスは出せても、組み立ては React に限られる。

## ファイル

`src/docs/prototypes/transfer-list/` に置いた。

- `primitive.ts`: `definePrimitive` の定義（約 280 行）
- `TransferList.tsx` / `TransferList.css`: React 側と見た目
- `TransferList.stories.tsx`: Storybook（`Components/Prototypes/UI SDK Transfer List`）
- `TransferList.test.tsx`: 17 件のテスト
- `screenshots/`: スクリーンショット 3 枚

## 置き場所の判断

`src/docs/prototypes/` に置いた。理由は次のとおり。

- `src/runtime-dependencies.test.ts` は、`src/docs/` 以下を出荷するソースの対象から外している。ここで `@ui-sdk/*` を import しても失敗しない。
- `tsup` の入り口から、このディレクトリは参照されない。`dist` に `ui-sdk` の文字列が 0 件であることを `grep` で確かめた。
- `tsconfig`、`vitest`、Storybook は `src/**` を対象にしている。そのため、型検査、テスト、story がそのまま動く。
- `@ui-sdk/*` は `devDependencies` に、バージョンを固定して入れた（ベータ版のため）。

欠点は、除外が `docs/` というディレクトリ名に頼っていることである。テストの除外規則が変わると、この試作が出荷物の検査に入る。

## 確かめたこと

### 1. 見た目と属性・変数名

- **schatten らしい見た目になった。** 色、枠、フォーカスリングは、既存のトークンだけで作った（`--color-border-strong`、`--color-surface-hover`、`--color-ring`、`--color-foreground-disabled` など）。新しい色や余白の値は作っていない。余白と文字の大きさは `Combobox.css` の `.st-combobox__item` の値を写した。Light と Dark の両方で確かめた（スクリーンショット 1、2）。
- **UI SDK はクラスを出さない。** スタイルは自分で付ける。`.st-transfer-list*` のクラスを `className` で付けた。CSS は `src/styles/entry.css` に入れていない。このため、公開する CSS の API にも manifest にも入らない。
- **状態の属性は、schatten の「状態は属性で表す」規則とそのまま合った。** 選択は `[aria-selected="true"]`、移動ボタンの無効は `[aria-disabled="true"]` を CSS で読んだ。`data-selected` も出るが、`aria-selected` と重複するので使わなかった。
- **食い違いは次の 3 つ。**
  - UI SDK は全パーツに `data-slot="transfer-list-availableOption"` を付ける。schatten に `data-slot` はなく、公開する属性の表にもない。
  - 移動ボタンの無効に、UI SDK は `aria-disabled` を使わせる（フォーカスを失わないため）。schatten の `Button` は `:disabled` しか装飾しない。そのため、`.st-btn--secondary:disabled` と同じトークンを `aria-disabled` 用に CSS で繰り返した。
  - UI SDK の `onValueChange(value, details)` は、`details.reason` / `source` / `cancel()` を持つ。schatten の lv1（Radix 系）は `onValueChange(value)` だけで、形が違う。
- **`Button` と `Text` は既存の lv1 をそのまま使えた。** UI SDK の `render` プロパティに `<Button variant="secondary" icon={ArrowRight} />` を渡すと、UI SDK の属性（`role`、`aria-disabled`、`data-slot`）とクリック処理が `Button` に載り、`st-btn st-btn--secondary` のクラスは残った。

### 2. キーボード、フォーカス、ARIA

実機（Playwright の Chromium）とテスト（jsdom）で確かめた。

- Tab で各リストに 1 回だけフォーカスが入る。サーバー側の HTML にも、リストごとに `tabindex="0"` が 1 つだけある（`renderToString` で確認）。
- 上下の矢印で項目間を移動する。Space で選択し、複数選べる。Shift + 矢印で範囲を選ぶ。Ctrl/Cmd + A で全選択する。
- 文字を打つと、その文字で始まる項目へ移る（`createTypeahead`）。
- Enter で、選択中の項目（なければフォーカス中の項目）を反対側へ送る。WAI-ARIA に決まりはない。この規則は自分で決めた。
- 「割り当てる」ボタンは、Tab で到達して Enter で動く。移動後、フォーカスは移動元の次の項目に戻る。Chloé と Daiki を移した実機の例では、残った Elena にフォーカスが移った。
- 移動元が空になると、フォーカスは移動した項目を追って反対側のリストへ移る。
- 選べない項目（`disabled`）は、選択と移動の対象にならない。フォーカスは受ける。
- 移動後に、スクリーンリーダー向けの領域へ「2 items assigned」が入る（`[aria-live]` の内容で確認）。
- 親が `details.cancel()` を呼ぶと、移動しない。
- **既存の a11y の仕組みに載った。**
  - Storybook の a11y（`@axe-core/playwright`、WCAG 2.1 A/AA）は、Light と Dark の両方で違反 0 件だった。
  - Vitest は、`@testing-library/react` と `user-event` で書けた。jsdom の不足分は、UI SDK の資料にある 4 行ほどの代用で足りた。
  - UI SDK の `checkPattern(el, 'listbox')` は、type-ahead の欠落を 1 件指摘した。直した後に通った。
  - 試作の VRT のスクリーンショットは作っていない（`__snapshots__` は追加していない）。
- 未確認: 実機のスクリーンリーダー（VoiceOver など）での読み上げ。`data-testid` が root に届くこと（`...rest` を root に渡す実装だが、テストはしていない）。

### 3. エージェントの操作

`createAgent()` の `snapshot()` と `act()` で、`assign` / `unassign` を呼べた。`onValueChange` の `details.source` は `"agent"` になった。

`snapshot()` の出力（jsdom）:

```json
[
  {
    "ref": "c1",
    "component": "transfer-list",
    "actions": ["assign", "unassign"],
    "label": "Project members",
    "value": ["aiko"],
    "items": [
      { "value": "aiko", "label": "Aiko" },
      { "value": "ben", "label": "Ben" },
      { "value": "chloe", "label": "Chloé" },
      { "value": "daiki", "label": "Daiki" },
      { "value": "elena", "label": "Elena" }
    ]
  }
]
```

`act({ steps: [{ ref: 'Project members', action: 'assign', args: [['chloe']] }] })` の結果と、`onValueChange` の引数:

```json
{"ok":true,"steps":[{"step":0,"ref":"c1","changes":[{"component":"transfer-list","label":"Project members","key":"value","value":["aiko","chloe"]}]}],"appeared":[],"values":{"c1 Project members":["aiko","chloe"]}}
onValueChange → (["aiko","chloe"], { source: "agent", reason: "assign" })
```

Storybook の `AgentDriven` で押した実機のログ:

```
unassign(aiko) → ok=true
onValueChange source=agent reason=unassign
assign(chloe,daiki) → ok=true
onValueChange source=agent reason=assign
```

`snapshot` に `disabled` の項目（Elena）も入る。agent に隠す指定（`items` で絞る）は、今回は付けていない。

### 4. ビルドと検査への影響

| コマンド | 結果 |
|---|---|
| `pnpm typecheck` | 通った |
| `pnpm lint`（`biome ci .`） | この試作のレコードは 0 件。既存の警告 23 件と info 1 件はそのまま |
| `pnpm test`（全体） | 89 ファイル・2341 件が通った（試作は 17 件） |
| `pnpm build` | 通った。`dist` に `ui-sdk` の文字列は 0 件 |
| `pnpm size` | 通った。lv1 61.11 KB / 64、lv2 31.86 KB / 38、`schatten.css` 11.65 KB / 50 |
| `check:manifest` / `check:test-catalog` / `audit:coverage` / `check:readme` / `check:layer-order` | すべて通った |

- 試作そのもののサイズも測った。`esbuild` で `TransferList.tsx` を束ね（React、Radix の Slot、lucide は外す）、brotli で 21.6 KB だった。`Button` 単体は 1.3 KB だった。UI SDK の core の分が大半と推測する（内訳は測っていない）。`size-limit` には入れていない。
- 試作の `pnpm lint` で最初に出た指摘は、`noComponentHookFactories`（テストの中でコンポーネントを定義した）、`noNonNullAssertion`、`noCommaOperator` だった。すべて直した。
- `biome` の CLI は 2.6.9 で、`biome.json` の schema は 2.6.6 である（試作と無関係の既存の info）。

### 5. React のバージョン

- リポジトリの `devDependencies` は `react ^19.0.0` で、解決された版は 19.2.8 だった。`@types/react` は 19.2.18。
- UI SDK の `peerDependencies` は `react >=19`、`react-dom >=19`、`@types/react >=19.2.10` である。リポジトリの解決結果は条件に合った。ただし、`package.json` の範囲 `^19.0.2` は 19.2.10 未満も許すため、新しく入れ直すと条件を割る可能性がある（推測。今回は再現していない）。
- schatten の `peerDependencies` は `^18 || ^19` である。UI SDK を使う部品を出荷すると、その部品だけ React 19 以上になる。

### 6. 困った点、分かりにくかった点、規則との不一致

UI SDK の API で、分かりにくかった点:

- `createRovingFocus({ slot: 'availableOption' })` の `slot` は、文字列でスロット名を書く。型で確かめられず、綴りを誤っても型検査は通る（実際に誤ると実行時に気づく、と推測）。
- 左右のリストで同じ処理を 2 回作る必要がある。`selects({ focusedAvailable: ... })` は、キー名を計算で作ると型が推論できなくなり、左右で別々に書いた。
- 資料の例にある `Array.prototype.findLast` は、このリポジトリの `lib: ES2022` で型エラーになる。`[...].reverse().find()` に書き換えた。
- React 側で、primitive の内部状態（どちらのリストに何があるか）を読む手段が分からず、`value` から自分で振り分けた（ブログの実装も同じ）。このため、ラッパーは制御コンポーネント専用にした。`usePrimitive` の `PrimitiveHandle` で読める可能性があるが、今回は試していない。
- `createSelection` を内部状態で使うと、理由の型を自分で書く必要がある（資料の `patterns.md` にある）。
- `createTransfer`（`core.md` に「リスト間の移動」を扱う behavior がある）があるのに、今回は指示どおり使わなかった。ドラッグ操作が主で、ボタンでの移動に合うかは確かめていない。
- 資料は大きい。`docs/core.md` は約 809 KB、`llms.txt` も同じくらいで、全部は読めない。見出しで検索して読んだ。

schatten の規則との不一致:

- **lv1 か lv2 か。** 判断は lv1 と考える。`component-architecture.md` §1 のステップ 2 では、lv1 を組み込んだうえで「自分の primitive を持ち込むか」を見る。この部品は、UI SDK という headless ライブラリの primitive と、自前の `role="listbox"` / `role="option"` の意味づけを持つ。このため lv1 に当たる。lv2 の規則とは次の点で合わない。
  - `lv2-composition-guideline.md` §4.4 は、lv2 が自分の React Context を提供することを禁じる。UI SDK の `Root` は、パーツに状態を渡すために Context を使う。
  - 同 §5.0 は、lv2 を React 専用にする。これは合う。
  - 昇格の条件（G1〜G4）のうち、G1（2 つの確立した設計システムでの採用）は調べていない。「未確認」と書く。G2 は満たす（フォーカスの回復と読み上げの決まりがある）。G3 は満たすと考える（既存の lv1 に複数選択のリストボックスはない）。G4 は、合成スロットが 0 個なので満たす。
- **Radix の型の境界（`api-stability.md`）に相当する決まりがない。** この試作の props は UI SDK の `PartProps<'div'>` を継承している。出荷するなら、Radix の規則と同じく、ネイティブ要素の props に書き直す必要がある（考え）。
- **出荷の条件がそろっていない。** lv1 に必要な次のものは作っていない。CSS API の fixture の区画、`.css` を `entry.css` に入れること、manifest への登録、README の表、changeset。vanilla HTML の経路は 区分 D（JS 必須）として parity を省ける。ただし、VRT の操作テストが必要になる。
- **`Field` との連携は未対応。** `isError`、`disabled`、`size`、`Field` の `labelId` による名前付けを実装していない。`component-api-conventions.md` の共通 props にも合わせていない。
- 試作の story の title は `Components/Prototypes/...` にした。`storybook-guideline.md` の 7 グループの表に合う場所はなく、`Patterns/*` は `Welcome.drift.test.ts` の対象になるため避けた。出荷するなら `Components/lv1/` に移す。

### 7. スクリーンショット

`screenshots/` に 3 枚ある。

1. `1-selected-and-focus-light.png`: Chloé と Daiki を選択し、Daiki にフォーカスがある状態（Light）
2. `2-selected-and-focus-dark.png`: 同じ状態（Dark）
3. `3-agent-driven-light.png`: エージェントの操作後のリストと、`onValueChange` の記録

## 壊して確かめたテスト

UI SDK の資料の指示に従い、`primitive.ts` を 6 通りに壊してテストを実行した。すべて、いずれかのテストが失敗した。

- 読み上げを消す → 「announces」が失敗した（ただし、書き換え方が前の行とつながり、フォーカスのテストも一緒に落ちた。精密な確認ではない）
- 移動後のフォーカス移動を消す → 2 件が失敗した
- 移動の理由を誤らせる → エージェントのテストが失敗した
- `agent.actions` を空にする → エージェントのテストが失敗した
- `createFocusRecovery` の接続を外す → 3 件が失敗した
- Space の選択を消す → 2 件が失敗した（`checkPattern` の失敗を含む）

## 次にすること（判断してほしいこと）

1. この試作を、調査の結果として閉じてよいか。出荷する場合は、React 19 以上への引き上げと、UI SDK の安定版の公開を待つ。
2. UI SDK の API を使わず、同じ振る舞いを schatten 自前の lv1 として書く案を試すか。今回の `createRovingFocus` / `createSelection` / `createFocusRecovery` と同じ働きを、Radix なしで書く工数は測っていない。
