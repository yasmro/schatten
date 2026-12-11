---
'@yasmro/schatten': patch
---

`required` の `Select` を空のまま送信して検証に失敗したとき、フォーカスが画面に見えない隠し要素に留まっていたのを、トリガーに移すようにしました。`Combobox` にも同じ修正を入れています。`Combobox` は未リリースのため、変更として出るのは `Select` だけです。
