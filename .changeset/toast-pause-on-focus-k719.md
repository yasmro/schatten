---
'@yasmro/schatten': patch
---

Toast の自動で閉じるタイマーが、Toast にフォーカスがある間も止まるようになりました。これまではホバー中だけ止まり、キーボードで操作している途中に Toast が閉じることがありました。タイマーは Sonner ではなく Schatten が管理します。API の変更はありません。
