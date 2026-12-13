---
'@yasmro/schatten': minor
---

Field に `requiredLabel` と `optionalLabel` の props（どちらも `string`。空文字は未指定）を足した。

`required` が true のとき、`requiredLabel`（例: `"必須"`）を指定すると、ラベル行の `*` の代わりに赤（`error`）の Badge を出す。`required` が false のとき、`optionalLabel`（例: `"任意"`）を指定すると、中立の Badge を出す。どちらの Badge も `aria-hidden` で、ラベル（`<label>`）の外に置くので、アクセシブルネームには入らない。指定しなければ今までどおり `*` だけを出し、`*` は今までどおりラベルの名前に入る。`DateCalendar` / `DateRangeCalendar` は `role="group"` で `aria-required` を付けられないため、`requiredLabel` のバッジを使うときは `aria-describedby` で必須の文言を渡す。

CSS API: 新しいクラス `st-field__required-badge` と `st-field__optional-badge` を足した。この2つの見た目には Badge の CSS（`css/badge`）も要る。`css/field` だけを読む場合は、Badge の CSS を別に読むこと。
