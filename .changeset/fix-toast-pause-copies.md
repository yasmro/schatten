---
'@yasmro/schatten': patch
---

Toast: 別々の shadow root に置いた `<Toaster>` 同士でも、フォーカス中やホバー中の Toast が閉じないようにした。自動で閉じるタイマーの停止条件は、DOM の検索ではなく、同じ Toast の id を持つ複製のビューポートを見る。複製を表示しない Toaster のホバーとフォーカスでは、止まらない。
