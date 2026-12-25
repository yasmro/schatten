---
'@yasmro/schatten': patch
---

fix(MultiSelect): サーバー描画で、タグと削除ボタンの名前に `value` ではなく項目の文字を出すようにした。`MultiSelectItem` を独自コンポーネントの中で作る場合と、React Server Component に書く場合は、ハイドレーションが終わるまで今までどおり `value` が出る。
