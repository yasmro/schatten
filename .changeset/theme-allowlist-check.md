---
---

Special のテーマが許された CSS 変数だけを書いているかを、CI の `lint` ジョブで確かめるようにしました（`check:theme-allowlist`）。あわせて `check:body-reset` が、宣言の場所とコメントアウトを見るようにしました。検査スクリプトとテストだけの変更で、公開する CSS と API は変わりません。
