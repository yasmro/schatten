---
'@yasmro/schatten': patch
---

fix(TagsInput): 重複・`maxTags`・`validate` で追加を拒否した言葉を、入力欄に残すようにした。貼り付けで複数を拒否した場合は、`delimiters` の先頭でつないで、入力途中の文字の後ろに残す。
