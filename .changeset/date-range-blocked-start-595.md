---
'@yasmro/schatten': patch
---

fix(DateRangeCalendar): 選んだ開始日が後から選べなくなっても、その開始日のまま期間が確定する不具合を直した。次に選んだ日が、新しい開始日になる。`DateRangePicker` でも直る。
