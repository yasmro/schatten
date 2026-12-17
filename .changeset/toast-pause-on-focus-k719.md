---
'@yasmro/schatten': patch
---

Toast の自動で閉じるタイマーが、Toast にフォーカスがある間も止まるようになりました。これまではホバー中だけ止まり、キーボードで操作している途中に Toast が閉じることがありました。タイマーは Sonner ではなく Schatten が管理します。API の変更はありません。

マウスで Toast 本体をクリックした場合も Toast にフォーカスが入るため、フォーカスがほかへ移るまで Toast は閉じません。また `duration: 0` の Toast は 5000ms で閉じ（これまでは `<Toaster duration>` の値か 4000ms）、`toast.loading()` に `duration: 0` を渡した場合は自動では閉じません。
