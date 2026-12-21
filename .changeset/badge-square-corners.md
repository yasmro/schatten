---
'@yasmro/schatten': patch
---

fix(Badge): `Badge` の角を丸い形（`--radius-pill`）から直角（`--radius-none`）にした。Button・Input・Dialog と角の形がそろう。以前の形に戻すには、`.st-badge { border-radius: 9999px }` で上書きする。
