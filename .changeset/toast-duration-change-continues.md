---
'@yasmro/schatten': patch
---

fix(Toast): Toast の表示中に `<Toaster duration>` が変わっても、自動で閉じるタイマーを数え直さないようにしました。これまでに数えた時間はそのままで、新しい `duration` に達したときに閉じます。たとえば `duration` が 3000ms の Toast が 2000ms 経ったあとに 10000ms に変わると、あと 8000ms で閉じます。`toast()` や `update()` での再表示では、これまでどおり最初から数え直します。公開 API と CSS の変更はありません。
