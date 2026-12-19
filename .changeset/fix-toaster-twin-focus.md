---
'@yasmro/schatten': patch
---

Toast: `<Toaster>` を 2 つ置いても、フォーカス中の Toast が閉じないようにした。自動で閉じるタイマーの停止条件が、同じ root にあるすべての Toaster のホバーとフォーカスを見る。このため、別の `position` の Toaster（や、アプリが置いた Sonner 自身の Toaster）にホバーやフォーカスがあるときも、Toast のタイマーは止まる。別々の shadow root に置いた Toaster 同士は、互いを見ない。
