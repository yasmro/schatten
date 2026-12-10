---
'@yasmro/schatten': patch
---

`Checkbox` を `defaultChecked="indeterminate"`（非制御）でレンダリングしたとき、チェックマークではなくマイナスの記号を表示するようにした。記号は `checked` prop ではなく現在の状態から選ぶので、クリックやフォームのリセットで状態が変わると記号も変わる。
