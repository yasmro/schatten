---
'@yasmro/schatten': patch
---

Toast: `<Toaster>` を 2 つ置いても、フォーカス中の Toast が閉じないようにした。自動で閉じるタイマーの停止条件が、同じ root にあるすべての Toaster のホバーとフォーカスを見る。
