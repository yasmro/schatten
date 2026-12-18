---
'@yasmro/schatten': patch
---

fix(Tabs): 基準線を消した Tabs で、タブにホバーしたときだけ線が出る不具合を直しました。ホバーの背景は、横向きのとき基準線（2px）の上で止まり、線を描き直しません。あわせて、タブの一覧 `.st-tabs__list` の `isolation: isolate` をやめ、各タブ `.st-tabs__trigger` に付けました。一覧の中に置いた `z-index` 付きの要素が、一覧の外の要素に勝てるようになります。フォーカスの枠は、タブ本体の `box-shadow` から `.st-tabs__trigger::after` の `box-shadow` に移りました。見た目は変わりません。`.st-tabs__trigger` の `box-shadow` を自分の CSS で上書きしている場合は、`.st-tabs__trigger:focus-visible::after` に当ててください。

CSS API: 公開するクラス名・属性・変数の増減はありません。
