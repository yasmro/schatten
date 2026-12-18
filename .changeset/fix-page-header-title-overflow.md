---
'@yasmro/schatten': patch
---

fix(PageHeader): 空白のない長いタイトル（ID や URL など）が、幅 375px で横にはみ出す不具合を直しました。タイトルに `overflow-wrap: anywhere` を足し、折り返せない語も途中で折り返します。

CSS API: 公開するクラス名・属性・変数の増減はありません。
