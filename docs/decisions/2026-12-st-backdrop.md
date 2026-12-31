# 粒状のノイズを重ねた mesh グラデーションの装飾背景を、CSS だけで足す（`st-backdrop`）

- **Status**: Accepted
- **Related**: [#703](https://github.com/yasmro/schatten/issues/703) (本判断),
  [brand-concept.md §3.4](../brand-concept.md),
  [2026-11-motion-tokens.md](2026-11-motion-tokens.md) (開閉の blur を不採用にした判断),
  [2026-12-popover-no-shadow.md](2026-12-popover-no-shadow.md),
  [ADR-0003](ADR-0003-framework-agnostic.md) (CSS だけで配る二層構造),
  [ADR-0010](ADR-0010-no-layout-primitives.md) (レイアウト部品を持たない。2026-12-20 に [ADR-0011](ADR-0011-layout-primitives.md) が置き換えた),
  [css-api.md](../../.claude/rules/css-api.md),
  [theme-architecture.md](../../.claude/rules/theme-architecture.md),
  [api-stability.md](../../.claude/rules/api-stability.md)

## Context

アプリの hero、ログイン画面、空の状態などの大きな区画の背景と、docs や LP の飾りに、質感のある背景が使いたい。2026-12-13 に `origin/develop` で確かめた事実は次のとおり。

- 背景の質感に関するトークンと CSS はない。グラデーションは Skeleton の shimmer だけで、ノイズ、`backdrop-filter`、画像の `background-image` は使っていない。
- 画像や動画を配る仕組みがない。配布は ESM の CSS と React である。
- `css/<slug>` の単独配布は、部品（lv1 と、CSS を持つ lv2）ごとに slug が決まる。部品ではない CSS を単独で配る仕組みはない。
- brand-concept §3.4 は「陰影は `box-shadow` ではなく、墨と和紙の階調」と定める。motion の決定は、開閉アニメーションの blur を不採用にした。ぼかしたグラデーションの背景は、どちらの決定の対象でもない。

## Decision

### 範囲

1. 使うのは、大きな区画の背景と、docs や LP の飾り。Card や Popover などのコンポーネント自身の面には使わない。
2. opt-in とする。既定の部品の見た目は変えない。
3. docs や LP は、schatten の利用者の 1 つとして扱う。docs 専用の部品や設定は入れない。

### 見た目

4. ぼかしたグラデーション（mesh）に、粒状のノイズを重ねる。最初の構図は mesh だけにする。縦の帯（aurora）とオーブは、要望が出てから足す。
5. 「ぼかし」は `radial-gradient` を重ねた滑らかさで出す。`filter: blur()` は使わない。`backdrop-filter`（すりガラス）も入れない。
6. 粒状感は、構図とは別の軸にする。強さを `--st-backdrop-grain`（数値）で決め、0 でノイズを切る。範囲は 0 以上 0.1 以下、既定は 0.08 とする。0.1 は、文字のコントラストの保証（決定 20〜22）が成り立つ上限で、これを超える値は 0.1 として扱う。`8%` や `none` のような数値でない値は、既定の 0.08 にする。そのために、型を `<number>` と登録した内部変数（`@property`）を挟む。挟まないと `opacity` の宣言が無効になり、不透明度が 1 になる。`@property` に対応しないブラウザーでは、数値でない値の扱いは保証しない。
   粒状は、スクロールする要素に付けると内容と一緒に流れて消える。`.st-backdrop` は外側の要素に付ける。
7. 既定テーマ（Special なし）の背景は、色相のないほぼ単色でよい。既定の `--color-theme-*` は、無彩のニュートラルの ramp（alabaster）だからである。色は、Special テーマ（`data-theme`）と、利用者が渡す色で出す。既定用の色相は持たない。

### 作り方

8. CSS だけで作る。画像・動画・JS・canvas・WebGL は使わない。

   > 注記（2026-12-26）: この決定は静止の背景について有効である。動く層だけは例外にし、React の `<Backdrop>` が WebGL で描く（[2026-12-backdrop-motion.md](2026-12-backdrop-motion.md)）。

9. ノイズは、SVG の `feTurbulence`（`stitchTiles="stitch"`）を data URI にして、背面の疑似要素に 200〜300px 程度のタイルで並べる。data URI は、`#`・`<`・`>` を符号化する。CSS の `filter` は付けず、強さは `opacity` で調整する。
10. 疑似要素は、`position: absolute; inset: 0; z-index: -1; pointer-events: none` とする。包含ブロックのために、背景を載せる要素に `position: relative` を付ける。`isolation: isolate` は包含ブロックを作らないので、`position: relative` と両方付ける。利用者が別の `position` を使うときは、`utilities` の層から上書きする。
11. CSP で `img-src data:` が禁止されている環境では、グラデーションだけを表示する。
12. グラデーションは `radial-gradient` の重ね合わせで、上限は 5 層にする。

### 形と名前

13. クラスは `st-backdrop`、トークンは `--st-backdrop-*`（独自の軸なので `--st-` を付ける。api-stability の第 4 層）。見た目ではなく役割で名付ける。
14. トークンは次の 5 つ。
    - `--st-backdrop-base`: メッシュの下の単色。既定は `--color-background`。縮退の退避先でもある。
    - `--st-backdrop-accent`: メッシュの色相。既定は `--color-theme-500`。
    - `--st-backdrop-accent-2`: 第 2 の色相。渡さないときは `--st-backdrop-accent` に従う。どちらも渡さないときは `--color-theme-300`（同じ ramp の明るい段）。`accent` を 1 つ渡せば、背景は 1 色相になる。
    - `--st-backdrop-grain`: 決定 6 のとおり。
    - `--st-backdrop-grain-size`: ノイズのタイルの一辺。既定は 240px。
15. 既定値は、`:root` の宣言ではなく、CSS の `var()` のフォールバックに持つ。`:root` に置くと `<html>` で値が確定し、その下に付けた `data-theme` や `.dark` に従えなくなるため。
16. 利用者が使う形は、CSS のクラスとカスタムプロパティだけにする。React コンポーネントは、要望が出てから足す。

    > 注記（2026-12-26）: 動く背景の要望が出たので、React の `<Backdrop>` を足す（[2026-12-backdrop-motion.md](2026-12-backdrop-motion.md)）。クラスとカスタムプロパティは、これまでどおり JS なしで使える。

17. `schatten.css` にだけ入れる。`css/backdrop` の単独配布は作らない。
18. `.st-*` は `@layer components` に置く。5 つのトークンは、`src/styles/public-tokens.css` の `@layer theme` のレジストラに足す。足さないと manifest の `cssVariables` に出ず、`pnpm check:registrar` も失敗する。manifest は `pnpm update:manifest` で更新し、changeset は `CSS API:` 接頭辞の `minor` で書く。

### 色

19. 色はテーマのトークン（`--color-theme-*` の ramp と、ニュートラル）から導く。固定の名前付きプリセットは作らない。1 つの背景は、1 つの色相の ramp とニュートラルで作る。ライトとダークの両方に対応する。

### アクセシビリティ

20. 背景の上の文字のコントラスト（WCAG AA、4.5:1）を、背景の最も明るい点と最も暗い点の両方で保証する。
21. 保証の範囲は、Special 8 種とライト・ダークを掛けた 16 組すべて（Special なしの既定も含める）。文字色は `--color-foreground` と `--color-foreground-muted` の両方。粒状ノイズが動かす分（`opacity` の上限とタイルの alpha の積）を含めて計算する。
22. 利用者が `--st-backdrop-accent` と `--st-backdrop-accent-2` に渡す色は、次の場合だけ保証する。範囲外は、利用者の責任とする。
    - 明るさ（OKLCH の L）が ramp の 400 と 600 の間にある色。季節の ramp では 0.56〜0.74、既定の ramp では 0.48〜0.71 である。全テーマで保証できるのは 0.56〜0.71 になる。
    - 朱（`--color-vermillion`）だけ、または藍（`--color-indigo`）だけを `accent` に渡す場合。朱と藍を 2 色同時に渡す場合は、保証の対象外とする。

    `--st-backdrop-base` や `--color-surface` を上書きした場合と、`foreground`・`muted` 以外の文字色も、保証しない。
23. `forced-colors: active`・`prefers-contrast: more`・`print` では、ノイズとグラデーションを外し、単色の `--st-backdrop-base` にする。
24. `prefers-reduced-transparency` は、対応するブラウザーでだけ、23 と同じ退避を足す。対応状況は、実装時に確かめる。

### 検証

25. VRT は、ライトとダークの静止画で撮る。
26. Playwright の WebKit で、描画の崩れがないことを確かめる。
27. コントラストは、最も明るい点と最も暗い点を計算するテストで保証する。範囲は決定 21 と 22 のとおり。
28. `size-limit` で、`schatten.css` が予算（brotli で 50KB）に収まることを確かめる。
29. Safari 実機でのスクロールの計測は、人が 1 回行い、結果をこの文書に残す（[計測結果](#計測結果)）。

### 取り込まないもの

30. 設計の議論で参考にした外部の画像、その名前、配色は、ライブラリに入れない。素材は原作する。
31. 動く背景（ループする動き）は、別の issue にする。決める項目は、`prefers-reduced-motion` の扱い、自動再生を止める方法（WCAG 2.2.2）、動く背景の VRT の撮り方。

    > 注記（2026-12-26）: [#878](https://github.com/yasmro/schatten/issues/878) で扱い、[2026-12-backdrop-motion.md](2026-12-backdrop-motion.md) で決めた。

### 濃い背景

32. 濃い背景は、modifier `st-backdrop--deep` として足す。accent を混ぜる 4 層の割合を 40% にする。構図、粒状、トークンは既定と同じで、色はテーマと accent に従う。
33. `--deep` の上の文字のコントラストは、保証しない（決定 20〜22 の対象外）。文字は、Card などの不透明なパネルに載せる。
    フォーカスリング（`--color-ring`）は、`--deep` の上でも 3:1 を保つ（既定・朱・藍、全テーマ、最小 4.49:1。`backdrop.contrast.test.ts` で固定する）。エラー中の Input のリング（`--color-error`）は 1.60〜2.54:1 で、3:1 に届かない。そのため、フォームもパネルに載せる。
34. 既定の割合は上げない。accent の 4 層を 11% にすると、`--color-indigo` を accent に渡したライトで、`--color-foreground-muted` が最も暗い点で 4.47:1 になり、決定 20 と 22 を満たさない（2026-12-17 に `backdrop.contrast.test.ts` で確かめた。既定の accent では、11% でも満たす）。

### vivid

35. 暗い色から明るい色へ進む 4 色の背景を、修飾クラス `st-backdrop--vivid` の 1 つで足す。名前付きの配色のクラスは作らない（決定 19）。
36. 4 色は、季節の Special（`data-theme`）に従う。8 つの Special に、『枕草子』第一段の情景から 2 つずつ割り当て、色は OKLCH で原作する。Special がないときは、温かい灰（白き灰）にする。ライトとダークは同じ色にする。
    季節ごとの色は、`backdrop.css` が `[data-theme="season--…"]` に非公開の変数で宣言し、継承で届ける。Special のファイルが上書きする変数は、`--color-theme-*` のまま増やさない。
    決定 19 の「1 つの色相の ramp から導く」は、vivid には当てはめない。決定 19 が避ける「テーマを変えても背景が変わらない」ことは起きない。
37. vivid の粒状は既定 0.18、上限 0.25 とする。数値でない値は 0.18 にする。上限 0.1 は、決定 21 の保証のための値で、vivid には当てはまらない。4 色は、公開変数 `--st-backdrop-stop-1`〜`-4` で置き換えられる。
38. vivid の上の文字には、コントラストを保証しない。決定 21 と 22 の保証は、修飾クラスなしの `st-backdrop` にだけ当てはまる。文字は Card などの不透明な面に置く。`forced-colors` などの退避では、vivid も単色の `--st-backdrop-base` になる。

## Rationale

### §3.4 との関係

§3.4 が退けているのは、コンポーネントの面を浮かせる `box-shadow`（elevation）である。背景の質感は、面の上下関係を作らず、区画の地として敷くだけなので、§3.4 とは衝突しない。ただし、Card や Popover の面に使うと、面の分離を質感で示すことになり、§3.4 の趣旨に近づく。そのため、使う範囲を大きな区画の背景と飾りに限る（決定 1）。

### blur を不採用にした既存の決定との関係

motion の決定が blur を退けた理由は、開閉の途中で面がピンぼけ（奥行き）に見え、墨と和紙の語彙にないことだった。対象は、動く面の輪郭に掛ける `filter: blur()` である。この決定の「ぼかし」は、静止した色の境目がにじむ見た目で、`radial-gradient` の滑らかさで出し、`filter: blur()` は使わない（決定 5）。輪郭を持つ面を作らないので、矛盾しない。一方で、`backdrop-filter` は背面の内容を透かしてぼかすレンズの比喩で、描画の負荷と文字のコントラストの保証も別の議題になる。今回は入れない。

### 名前のある役割であること（ADR-0010 との関係）

> 注記（2026-12-20）: ADR-0010 は ADR-0011 で置き換えられ、汎用のレイアウト部品は lv1 の `Box` / `Flex` / `Grid` になった。以下は決定当時の記述で、`st-backdrop` を名前のある役割として扱う結論は変わらない。

ADR-0010 は、`.st-stack` や `<Box>` のような、何でも敷ける汎用のレイアウト部品を退けた。`st-backdrop` は、クラス名が「何を敷くか」（装飾の背景）を言える。css-api の基準（名前で何を敷くかを言えるか）を満たすので、レイアウト部品ではなく、名前のある役割として扱う。

### 既定テーマが単色に近い理由

既定の `--color-theme-*` は無彩の ramp なので、Special なしの背景は色相を持たない。既定用の色相を別に持つと、theme-architecture の「Special が表現の層を持つ」という分担を崩し、テーマを変えても背景が変わらない固定プリセットと同じ問題が出る。色を出す責任は、Special と利用者に置く（決定 7）。

### 検討して選ばなかった案

| 案 | 選ばなかった理由 |
|---|---|
| 画像・動画で配る | 配る仕組みがなく、サイズも大きくなる。SSR や素の HTML の利用とも合わない。 |
| JS・canvas・WebGL で描く | 実行時のコストと、JS を持たない利用者への非対応が生じる。CSS だけの配布（ADR-0003）に反する。 |
| `filter: url(#grain)` のインライン SVG | 同じ文書に SVG 要素を足す必要があり、CSS だけの配布に向かない。 |
| 要素に CSS の `filter` で直接ノイズを付ける | 大きな区画に `filter` を掛けると、Safari でスクロールが遅くなる報告がある（WebKit Bug 287982。内容は未確認。この案は選ばなかったので、[計測](#計測結果)の対象にしていない）。 |
| 事前に作ったノイズタイル（PNG / WebP の base64） | 数 KB になり、SVG より大きい。描画が安定する可能性はあるが、未確認。SVG の data URI で問題が出たときの代替として残す。 |
| 固定の名前付きプリセット | テーマを変えても背景が変わらず、一貫性を損なう。 |
| すりガラス（`backdrop-filter`） | 上記のとおり。今回は入れない。 |
| `css/backdrop` の単独配布 | 単独配布には `lv1-slugs`、`build-component-css`、`.size-limit.json` の拡張が要る。要望が出てから足す。 |
| React コンポーネント（`<Backdrop>`） | クラスだけで使え、コンポーネントが決める挙動（フォーカス、ARIA、状態）がない。コンポーネントにしても、クラスを呼ぶ薄いラッパーになる。lv1 として足す必要がなく、要望が出てから足す。 |

> 注記（2026-12-26）: 表の「JS・canvas・WebGL で描く」と「React コンポーネント（`<Backdrop>`）」の理由は、静止の背景について有効である。動く背景では、どちらも採用した（[2026-12-backdrop-motion.md](2026-12-backdrop-motion.md)）。

### 描画の根拠

- ノイズを疑似要素に分けると、背景を載せる要素の `background` と粒状の描画が独立する。強さは `opacity` で変えられ、`--st-backdrop-grain: 0` で完全に消せる。この方式は、大きな区画に CSS の `filter` を掛けない。ノイズのタイルは、`feTurbulence` を含む小さな SVG を画像として描くだけである。
- 重ねる層の上限を 5 層にするのは、層が増えるほど大きな面の再描画の負荷が増えると想定したため。この想定は計測していない。
- CSP の `img-src` が `data:` を禁じる環境では、疑似要素のタイルが読み込まれない。グラデーションは CSS の値なので残り、背景として成り立つ。
- `prefers-reduced-transparency` の対応状況は、確かめていない。対応するのは Chrome 系だけの可能性がある。実装時に確かめる。そのため、これだけに頼らず、`forced-colors`・`prefers-contrast: more`・`print` を主な退避にする（決定 23、24）。

## Consequences

- 公開 CSS 変数と `.st-backdrop` のクラスが増える（`minor`）。manifest の差分は `pnpm update:manifest` で更新し、`CSS API:` の changeset に書く。レジストラに足す必要がある（決定 18）。
- `schatten.css` のサイズが増える。予算（brotli で 50KB）に収まることを `size-limit` で確かめる。
- 背景と文字の組み合わせの責任は、利用者にも残る。ライブラリは、既定の色で、決定 21 の範囲の AA をテストで保証する。決定 22 の範囲を超える色は、保証しない。
- 単独配布（`css/backdrop`）を使いたい利用者は、`schatten.css` を読み込む必要がある。
- コントラストの保証のために、粒状の強さの上限（0.1）が公開の振る舞いになる。上限を上げる変更は、保証の範囲を変えるので、この文書と css-api.md を更新する。
- `Tokens/Backdrop` の docs ページを足す。
- brand-concept への「背景の質感」の追記は、実装 PR（#707）には入れない。今は、brand-concept に質感の記述がなく、§3.4 の popover の判断のように、規則側から決定ログへ向けてリンクする慣行で足りる。追記するなら、「墨と和紙の質感」の記述が必要になり、ブランドの判断に当たる。

## 計測結果

2026-12-14 にオーナーが Safari の実機で計測した。粒状の有無でフレームの値に差はなく、手でスクロールしても引っかからなかった。[方式を変える条件](#結果で方式を変える条件)に当たらないので、方式は変えない。

計測した理由は次のとおり。Safari で、フィルターを使った大きな区画のスクロールが遅くなる報告（WebKit Bug 287982）がある。この決定の方式は、大きな区画に CSS の `filter` を掛けない。ただし、`feTurbulence` を data URI の画像として描くタイルの再描画が、スクロールで遅くならないかは、実機で確かめる必要があった。

### 計測の条件

- 端末・OS: MacBook Pro M5 / macOS 27.0.1
- ブラウザー: Safari 27.0.1（UA の OS 表記 `10_15_7` は、Safari が固定で返す値）
- 画面: 1883x1103（dpr 1）
- 対象: `f62efed06`（#709 のブランチのコミット）の時点でビルドした `dist/schatten.css` を埋め込んだ単独の HTML。1 区画の高さは画面の高さ。`src/styles/backdrop.css` は、この記録の時点の `develop` と同じ
- 方法: 8 区画を自動でスクロールし、`requestAnimationFrame` の間隔を記録した。粒状ありと粒状なしで、6 秒を 2 回ずつ

### 計測の値

| 条件 | 平均 fps | 95% のフレーム | 25ms を超えたフレーム |
|---|---|---|---|
| 粒状あり | 100.0 | 11.0ms 以下 | 0.0% |
| 粒状なし | 100.0 | 11.0ms 以下 | 0.0% |

手でスクロールした感覚: 引っかからない。

### 計測の限界

- dpr 1 の画面だけで計測した。Retina の画面と iPhone は計測していない。
- `requestAnimationFrame` の間隔は、描画の引っかかりを取りこぼす可能性がある。
- 両方の条件が同じ 100.0fps なので、画面の更新頻度が上限になっていた可能性がある。その場合、上限に達するまでの描画の余裕の差は、この値からは分からない。

### 結果で方式を変える条件

次の場合は、この決定を改め、方式を変える。

- スクロール中のフレームが、粒状を切った（`--st-backdrop-grain: 0`）ときより明らかに落ちる場合は、事前に作ったノイズタイル（base64 の PNG / WebP）に切り替えることを検討する。
- 粒状を切っても遅い場合は、グラデーションの層の数が原因なので、層を減らす。
- どちらでも解決しない場合は、粒状をやめて、グラデーションだけにする。

2026-12-14 の計測は、どの条件にも当たらない。計測していない画面や端末で当たった場合も、この条件で判断する。

## Review history

| Date | Reviewer | Notes |
|---|---|---|
| 2026-12-13 | Yu Ohno (owner) | #703 で範囲と方式を決定 |
| 2026-12-14 | Yu Ohno (owner) | 既定テーマの背景を単色に近いものとすること（決定 7）と、コントラストの保証の範囲（決定 21、22）を決定 |
| 2026-12-14 | Yu Ohno (owner) | 実装 PR のレビューを受けて決定。粒状は外側の要素に付ける（決定 6）、`accent-2` は `accent` に従う（決定 14）、朱だけ・藍だけを保証に足す（決定 22）。mesh と季節の色の薄さは変えない |
| 2026-12-14 | Yu Ohno (owner) | Safari 実機（dpr 1 の画面）でスクロールを計測。方式を変える条件に当たらないので、方式は変えない |
| 2026-12-16 | Yu Ohno (owner) | vivid を足す。色は参考画像の16進ではなく OKLCH で原作する案を採用し、決定 30 を守る |
| 2026-12-17 | Yu Ohno (owner) | 10%・22%・40% の見本を見て、40% の濃い背景を、文字はパネルに載せる前提で足すと決定（決定 32、33） |
| 2026-12-17 | Yu Ohno (owner) | 名前付きの 5 配色をやめ、枕草子の情景を 8 つの季節に割り当てる形に変更。winter-deep は「雪明かり」、Special なしは「白き灰」を選ぶ（決定 35、36）。粒状の値と 8 季節の細部の色は、実装者の案 |
