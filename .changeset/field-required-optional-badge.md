---
'@yasmro/schatten': minor
---

Field に `requiredLabel` と `optionalLabel` の props を足した。

`required` が true のとき、`requiredLabel`（例: `"必須"`）を指定すると、ラベル行の `*` の代わりに赤（`error`）の Badge を出す。`required` が false のとき、`optionalLabel`（例: `"任意"`）を指定すると、中立の Badge を出す。どちらの Badge も `aria-hidden` で、ラベル（`<label>`）の外に置く。指定しなければ今までどおり `*` だけを出す。また、`*` の span に `aria-hidden` を付けた。

CSS API: 新しいクラス `st-field__required-badge` と `st-field__optional-badge` を足した。
