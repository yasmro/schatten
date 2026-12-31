---
'@yasmro/schatten': minor
---

feat(DateCalendar / DatePicker): 日ごとの情報を足す `getDayInfo` と、表示中の月を知らせる `onVisibleMonthsChange` を追加した。`DateRangeCalendar` と `DateRangePicker` でも使える。祝日の見た目の指定や、日付の下の価格表示に使う。

CSS API: セルの大きさを変える `--st-date-calendar-cell-size` と、日付の下の内容を表す `.st-date-calendar__content` を追加した。

既知の制約: `content` は1行で、入りきらない分は切れ、読み上げられないため、同じ内容を `description` にも書く。`onVisibleMonthsChange` は同じ月を2回以上知らせることがある。`DatePicker` と `DateRangePicker` のパネルは `body` の直下に出るため、`--st-date-calendar-cell-size` は `:root` か `.st-date-picker-panel` に指定する。`isDateDisabled` を取得したデータから答える場合は、月が画面から消えても答えを保持する。期間を確定するには開始日の答えが必要で、`allowDisabledInRange` を付けない場合は開始日と終了日の間の日の答えも必要である。
