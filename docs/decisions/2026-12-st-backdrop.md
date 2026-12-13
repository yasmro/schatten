# 粒状のノイズを重ねた mesh グラデーションの装飾背景を、CSS だけで足す（`st-backdrop`）

- **Status**: Accepted
- **Related**: [#703](https://github.com/yasmro/schatten/issues/703) (本判断),
  [brand-concept.md §3.4](../brand-concept.md),
  [2026-11-motion-tokens.md](2026-11-motion-tokens.md) (開閉の blur を不採用にした判断),
  [2026-12-popover-no-shadow.md](2026-12-popover-no-shadow.md),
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
5. blur は、この見た目だけに使う。`backdrop-filter`（すりガラス）は入れない。
6. 粒状感は、構図とは別の軸にする。強さを `--st-backdrop-grain` で決め、0 でノイズを切る。

### 作り方

7. CSS だけで作る。画像・動画・JS・canvas・WebGL は使わない。
8. ノイズは、SVG の `feTurbulence` を data URI にして、背面の疑似要素に 200〜300px 程度のタイルで並べる。`filter` は付けず、強さは `opacity` で調整する。
9. CSP で `img-src data:` が禁止されている環境では、グラデーションだけを表示する。
10. グラデーションは `radial-gradient` の重ね合わせで、上限は 5 層にする。
11. 背景を載せる要素に `isolation: isolate` を付ける。

### 形と名前

12. クラスは `st-backdrop`、トークンは `--st-backdrop-*`（独自の軸なので `--st-` を付ける。api-stability の第 4 層）。見た目ではなく役割で名付ける。
13. 利用者が使う形は、CSS のクラスとカスタムプロパティだけにする。React コンポーネントは、要望が出てから足す。
14. `schatten.css` にだけ入れる。`css/backdrop` の単独配布は作らない。
15. `.st-*` は `@layer components` に置く。manifest は `pnpm update:manifest` で更新し、changeset は `CSS API:` 接頭辞の `minor` で書く。

### 色

16. 色はテーマのトークン（`--color-theme-*` の ramp とニュートラル）から導く。固定の名前付きプリセットは作らない。
17. 1 つの背景は、1 つの色相の ramp とニュートラルで作る。第 2 の色相は、利用者がカスタムプロパティで渡せる口を用意する。
18. ライトとダークの両方に対応する。

### アクセシビリティ

19. 背景の上の文字のコントラスト（WCAG AA）を、背景の最も明るい点と最も暗い点の両方で保証する。
20. `forced-colors: active`・`prefers-contrast: more`・`print` では、ノイズとグラデーションを外し、単色の背景トークンにする。
21. `prefers-reduced-transparency` は、対応するブラウザー（Chrome 系）でだけ、追加の退避として使う。

### 取り込まないもの

22. 設計の議論で参考にした外部の画像、その名前、配色は、ライブラリに入れない。素材は原作する。
23. 動く背景（ループする動き）は、別の issue にする。決める項目は、`prefers-reduced-motion` の扱い、自動再生を止める方法（WCAG 2.2.2）、動く背景の VRT の撮り方。

## Rationale

### §3.4 との関係

§3.4 が退けているのは、コンポーネントの面を浮かせる `box-shadow`（elevation）である。背景の質感は、面の上下関係を作らず、区画の地として敷くだけなので、§3.4 とは衝突しない。ただし、Card や Popover の面に使うと、面の分離を質感で示すことになり、§3.4 の趣旨に近づく。そのため、使う範囲を大きな区画の背景と飾りに限る（決定 1）。

### blur を不採用にした既存の決定との関係

motion の決定が blur を退けた理由は、開閉の途中で面がピンぼけ（奥行き）に見え、墨と和紙の語彙にないことだった。対象は「動く面の輪郭のぼかし」である。この決定の blur は、静止した色の境目がにじむ見た目で、輪郭を持つ面を作らない。よって矛盾しない。一方で、`backdrop-filter` は背面の内容を透かしてぼかすレンズの比喩で、描画の負荷と文字のコントラストの保証も別の議題になる。今回は入れない（決定 5）。

### 検討して選ばなかった案

| 案 | 選ばなかった理由 |
|---|---|
| 画像・動画で配る | 配る仕組みがなく、サイズも大きくなる。SSR や素の HTML の利用とも合わない。 |
| JS・canvas・WebGL で描く | 実行時のコストと、JS を持たない利用者への非対応が生じる。CSS だけの配布（ADR-0003）に反する。 |
| `filter: url(#grain)` のインライン SVG | 同じ文書に SVG 要素を足す必要があり、CSS だけの配布に向かない。 |
| 要素に `filter` で直接ノイズを付ける | 大きな区画に `filter` を掛けると、Safari でスクロールが遅くなる報告がある（WebKit Bug 287982）。この方式は、CSS の `filter` を大きな区画に掛けない。ノイズのタイルは、`feTurbulence` を含む小さな SVG を画像として描くだけである。 |
| 事前に作ったノイズタイル（PNG / WebP の base64） | 数 KB になり、SVG より大きい。描画が安定する可能性はあるが、未確認。SVG の data URI で問題が出たときの代替として残す。 |
| 固定の名前付きプリセット | テーマを変えても背景が変わらず、一貫性を損なう。 |
| すりガラス（`backdrop-filter`） | 上記のとおり。今回は入れない。 |
| `css/backdrop` の単独配布 | 単独配布には `lv1-slugs`、`build-component-css`、`.size-limit.json` の拡張が要る。要望が出てから足す。 |
| React コンポーネント（`<Backdrop>`） | クラスだけで使え、決める挙動（フォーカス、ARIA、状態）がない。lv2 の昇格基準（G2・G3）を満たさない。 |

### 描画の根拠

- ノイズを疑似要素に分けると、本体の子要素にフィルターが掛からず、文字の描画を巻き込まない。強さは `opacity` で変えられ、`--st-backdrop-grain: 0` で完全に消せる。
- 重ねる層の上限を 5 層にするのは、`radial-gradient` の層が増えるほど、大きな面の再描画が重くなるため。
- CSP の `img-src` が `data:` を禁じる環境では、疑似要素のタイルが読み込まれない。グラデーションは CSS の値なので残り、背景として成り立つ。

## Consequences

- 公開 CSS 変数と `.st-backdrop` のクラスが増える（`minor`）。manifest の差分は `pnpm update:manifest` で更新し、`CSS API:` の changeset に書く。
- `schatten.css` のサイズが増える。予算（brotli 50KB）に収まることを `size-limit` で確かめる。
- 背景と文字の組み合わせの責任は、利用者にも残る。ライブラリは、既定の色で最も明るい点と最も暗い点が AA を満たすことをテストで保証する。第 2 の色相を利用者が渡した場合は保証の範囲外にする。
- 単独配布（`css/backdrop`）を使いたい利用者は、`schatten.css` を読み込む必要がある。
- `Tokens/Backdrop` の docs ページを足す。

## 計測結果

未計測（オーナーが記録する）。

Safari で、フィルターを使った大きな区画のスクロールが遅くなる報告（WebKit Bug 287982）があるため、実機で 1 回計測し、結果をここに足す。この決定の方式は、大きな区画に `filter` を掛けない。ただし、`feTurbulence` を data URI の画像として描くタイルの再描画が、スクロールで遅くならないかは実機で確かめる必要がある。

- 端末・OS・Safari のバージョン: （未記入）
- 計測した方法: （未記入）
- 結果: （未記入）
- 遅いと判断した場合の対応: 事前に作ったノイズタイル（base64）への切り替え、または粒状を切る（`--st-backdrop-grain: 0`）案内を検討する。

## Review history

- 2026-12-13: #703 で範囲と方式を決定。
