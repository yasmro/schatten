# 動く背景は、静止の CSS の上に WebGL を重ねる React コンポーネント `<Backdrop>` で足す

- **Status**: Accepted
- **Related**: [#878](https://github.com/yasmro/schatten/issues/878) (本判断と詳細設計),
  [2026-12-st-backdrop.md](2026-12-st-backdrop.md) (静止の背景。決定 8・16・31 に注記を足した),
  [ADR-0003](ADR-0003-framework-agnostic.md) (CSS の層と React の層の二層),
  [css-api.md](../../.claude/rules/css-api.md),
  [api-stability.md](../../.claude/rules/api-stability.md)

## Context

[2026-12-st-backdrop.md](2026-12-st-backdrop.md) は、静止の背景 `st-backdrop` を CSS だけで作ると決め、動く背景は別の issue にした（決定 31）。欲しいのは、布の折り目のように見えるグラデーションがゆっくり動く背景である。

折り目は、座標を画素ごとにゆがめて作る。CSS には画素ごとに座標を計算する手段がない。2026-12-26 に CSS だけの近似を1案作った。`repeating-radial-gradient` を2枚重ね、`blur` と `soft-light` を掛けた案である。結果は等間隔の弧の縞になり、ゆがんだ折り目には見えなかった。これは1案の結果で、CSS で作れないことの証明ではない。

## Decision

### 描き方と配り方

1. 動く層は WebGL で描く。依存パッケージは足さない。
2. React コンポーネント `<Backdrop variant="soft" | "vivid">` として、`@yasmro/schatten/backdrop` から配る。lv1 と lv2 のバレルには入れない。
3. 静止の背景は CSS のまま残す。canvas は CSS の背景の上、粒状の下に重ねる。SSR、JS なし、WebGL なし、`forced-colors`、`prefers-contrast: more`、`prefers-reduced-transparency`、印刷では、CSS の背景が出る。
4. `soft` の静止の背景として、修飾クラス `st-backdrop--soft` を足す。素の `st-backdrop` は色が薄く、色相も違うため、soft の静止の背景には使えない。`vivid` は既存の `st-backdrop--vivid` を使う。
5. `schatten.css` にだけ入れる（[静止の背景の決定 17](2026-12-st-backdrop.md) のまま）。

### 色

6. 色は CSS を元にする。shader が使う色は、`backdrop.css` が変数で作り、JS はブラウザーが解決した値を読む。静止の背景と動く層が、同じ式を使う。
7. 色は `data-theme` と `--st-backdrop-stop-1`〜`-4` に従う。`soft` も同じ4色から作る。季節名を渡す props は作らない。

### 動きの停止

8. 停止ボタンを内蔵する（`showPauseButton` の既定は `true`）。自動で始まり5秒を超える動きには、止める手段が要る（WCAG 2.2.2）。
9. `prefers-reduced-motion: reduce` では、固定の時刻の1枚だけを描き、ボタンを出さない。
10. 画面の外では描画を止める。

### 文字のコントラスト

11. `soft` の色のかかり方は `smoothstep(0.2, 0.63, h)` とする。`h` は下端を0、上端を1とする高さである。上から40%の範囲で、`--color-foreground` と `--color-foreground-muted` が AA（4.5:1）を満たすことを保証する。範囲は、季節8種と季節なし × ライトとダーク × 全時刻である。
12. 利用者が `--st-backdrop-base` や `--st-backdrop-stop-*` を上書きした場合は保証しない。`vivid` は保証しない（[静止の背景の決定 38](2026-12-st-backdrop.md) のまま）。

### 色の変化の受け取り

13. 色の変化は、内部変数の遷移の終わり（`transitionend`）で受ける。内部変数の `transition` には `!important` を付ける。利用者の CSS の `* { transition: … }` や、テーマ切り替えの間だけ足す `transition: none !important` で、通知が止まらないようにするためである。CSS の `!important` 同士では、レイヤー内の宣言がレイヤー外の宣言に勝つ。2026-12-26 に Chromium の browser test で確かめた。`components` より前に宣言されたレイヤーの `!important` と、要素に直接書いた `!important` には負ける。このイベントは内部の通知なので、canvas で伝播を止める。

### 静止の soft の形

14. 静止の `--soft` は、動く層の停止時の絵（`STILL_PHASE`）に近づける。読み込み後の切り替えで、別の背景に見えないようにするためである。色を `transparent` と混ぜて淡くし、45度の帯、右端の淡い色、下端のにじみを重ねる。上の42%は、いちばん上のレイヤーの地の色で塗る。CSS では折り目を再現しない。動く層の色と形は変えない。

## Rationale

### 静止の背景の決定との関係

決定 8 の「JS・canvas・WebGL は使わない」は、静止の背景では維持する。例外は、この記録が足す動く層だけである。クラスだけを使う利用者の画面には、JS も WebGL も加わらない。

ADR-0003 の二層とは、次の分担で両立する。見た目は CSS のクラスで誰でも使え、動きという振る舞いは React の層だけが持つ。lv2 を React だけで配る判断と同じ考え方である。

### 検討して選ばなかった案

| 案 | 選ばなかった理由 |
|---|---|
| CSS の `@property` や `transform` で動かす | ゆがんだ折り目を作れなかった |
| SVG の `feDisplacementMap` を毎フレーム更新する | JS が要るうえ、大きな区画のフィルターは遅くなる心配がある（未計測） |
| 2D canvas で画素を計算する | JS が要る点は同じで、全画素の計算が CPU に載る（未計測） |
| CSS Paint API | 対応しないブラウザーがある |
| 動画を配る | 色が `data-theme` に従えず、配る仕組みもない |
| three.js などのライブラリ | 画面全体の三角形1枚には大きすぎる |
| lv1 に入れる | 部品別の CSS と、素の HTML との一致を求める lv1 の条件に合わない |
| 停止ボタンを持たず、`paused` だけを渡す | 利用者の画面に止める手段ができる保証がない |
| 5秒以内に自分で止まる | ゆっくり動き続ける背景にならない |
| soft の色のかかり方を `smoothstep(0.3, 0.86, h)` にする | ライトの muted の文字が、上から21%までしか AA にならない |

## Consequences

- 公開面が増える。入り口 `./backdrop`、props、クラス `st-backdrop--soft` である（`minor`）。
- `--st-backdrop-stop-*` は、`vivid` だけでなく `soft` にも当てはまる。
- ページ内の WebGL コンテキストには上限がある。headless Chromium では20個作ると古い4個が失われた。`<Backdrop>` は1ページに1〜2個の使い方を想定し、失われた場合は CSS の背景を出す。
- 低い性能の端末での描画の負荷と、電池の消費は測っていない。

## 実機での確認

2026-12-30 に、オーナーから報告を受けた。iPhone の Safari と Mac の Safari の実機で確かめた結果である。案内したページは、`develop` の Storybook の `motion-playing` と `motion-vivid` である。次の4点の確認を頼み、「両方とも問題なかった」と報告を受けた。項目ごとの回答はない。

- 折り目が、カクつかずにゆっくり動くか
- ボタンで停止と再生ができるか
- 上のほうの文字が読みやすいか
- 数分開いても、本体が熱くならないか

確かめた日、機種、OS とブラウザーのバージョンは記録していない。静止の背景とダークの表示は、確認を頼んでいない。fps と電池の消費は測っていない。

## Review history

| Date | Reviewer | Notes |
|---|---|---|
| 2026-12-26 | Yu Ohno (owner) | #878 の3点を決定。WebGL で描く、停止ボタンを内蔵する、soft の色を下へ寄せて上から40%を保証する |
| 2026-12-26 | #881 のレビュー | 決定 13 を足した |
| 2026-12-26 | Yu Ohno (owner) | 静止の soft を、動く soft の淡さに近づける（決定 14）。案を比べ、54場面（季節なしと8季節 × 横長・縦長・スマートフォン幅 × ライトとダーク）の色の差が小さい案を選んだ |
| 2026-12-30 | Yu Ohno (owner) | iPhone と Mac の Safari の実機で確かめ、問題なかったと報告（[実機での確認](#実機での確認)） |
