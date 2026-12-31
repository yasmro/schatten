import {
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  forwardRef,
  type MouseEvent,
  type Ref,
  useRef,
  useState,
} from 'react'
import { FieldContext, useFieldContext } from '../../../contexts/field'
import { type DateTimeValue, type DateValue, isDateValue } from '../../../date'
import { mergeIds } from '../../../lib/merge-ids'
import { mergeRefs } from '../../../lib/merge-refs'
import { useControllable } from '../../../lib/use-controllable'
import { cn } from '../../../lib/utils'
import {
  DateCalendar,
  type DateCalendarDayInfo,
  type DateCalendarLabels,
  type DateCalendarLocale,
  type DateRange,
  DateRangeCalendar,
  type WeekDay,
} from '../../lv1/DateCalendar'
import { addMonths } from '../../lv1/DateCalendar/date-math'
import { Input } from '../../lv1/Input'
import { Text } from '../../lv1/Text'
import { PickerFields, PickerShell } from './PickerShell'
import {
  type DateConstraints,
  type DateGranularity,
  fromText,
  isValidValue,
  joinText,
  parseDate,
  parseDateTime,
  readText,
  toText,
  useDateInput,
  useFocusAfterRender,
  useFormReset,
  useKeptTime,
  useValueBounds,
} from './use-date-input'
import './DatePicker.css'

const placeholderOf = (isTimed: boolean) => (isTimed ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD')
const invalidMessageOf = (isTimed: boolean) =>
  isTimed ? 'Enter a valid date and time.' : undefined

/**
 * The input's text after the panel's date changed. An unfinished date is kept as
 * typed, so the time beside it survives until the date is whole again.
 */
const withDate = (date: string, time: string) => (date && time ? `${date} ${time}` : date)

/** The bounds of a picker, and how it reads what is typed against them. */
function usePickerParser(
  min: string | undefined,
  max: string | undefined,
  granularity: DateGranularity,
  isDateDisabled: PickerCommonProps['isDateDisabled'],
) {
  const bounds = useValueBounds(min, max, granularity)
  const constraints: DateConstraints = {
    min: bounds.dateMin,
    max: bounds.dateMax,
    isDateDisabled,
  }
  const parse = (text: string) =>
    granularity === 'minute'
      ? parseDateTime(text, constraints, bounds.accept)
      : parseDate(text, constraints)
  return { bounds, constraints, parse }
}

const dash = (
  <Text as="span" size="sm" color="muted" aria-hidden="true">
    –
  </Text>
)

/** An invalid or missing value counts as unset, as it does in DateCalendar. */
const toValue = (value: string | undefined, granularity: DateGranularity) =>
  value && isValidValue(value, granularity) ? value : ''

/** A range while it is being read: the type of `value` depends on `granularity`. */
interface RawRange {
  from?: string
  to?: string
}

interface DayGranularity {
  /**
   * What the value holds: a date, `YYYY-MM-DD`.
   * @default 'day'
   */
  granularity?: 'day'
}

interface MinuteGranularity {
  /**
   * What the value holds: a local date and time, `YYYY-MM-DDTHH:mm`, the format
   * of `<input type="datetime-local">`. It has no time zone. The input shows and
   * takes `YYYY-MM-DD HH:mm`, and the panel gains a time input.
   */
  granularity: 'minute'
}

/** The props whose format follows `granularity`, shared by both pickers. */
interface PickerBoundProps<T extends DateValue | DateTimeValue> {
  /**
   * The earliest selectable value, in the format of `value`: `YYYY-MM-DD`, or
   * `YYYY-MM-DDTHH:mm` with `granularity="minute"`. Applies to the calendar and
   * to typed values.
   */
  min?: T
  /**
   * The latest selectable value, in the format of `value`: `YYYY-MM-DD`, or
   * `YYYY-MM-DDTHH:mm` with `granularity="minute"`. Applies to the calendar and
   * to typed values.
   */
  max?: T
}

/** Props shared by `DatePicker` and `DateRangePicker`. */
interface PickerCommonProps
  extends Omit<ComponentPropsWithoutRef<'div'>, 'defaultValue' | 'onChange' | 'children'> {
  /**
   * Size of the control.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Marks individual dates unavailable, always by the date. Applies to the
   * calendar and to typed dates.
   */
  isDateDisabled?: (date: DateValue) => boolean
  /**
   * Adds a description, content under the number and `data-*` attributes to
   * single days of the calendar, as on `DateCalendar`. The panel is portaled, so
   * style it from a selector that does not start at the picker. Likewise set
   * `--st-date-calendar-cell-size` on `:root` or `.st-date-picker-panel`: on a
   * wrapper of the picker it does not reach the panel, and on the calendar
   * inside the panel the panel does not widen with it.
   */
  getDayInfo?: (date: DateValue) => DateCalendarDayInfo | undefined
  /**
   * Fired with the first day of every month the panel shows: each time it opens,
   * when the month changes, and when a date typed in the panel moves it. The
   * same months can be reported more than once, so cache what you fetch.
   *
   * If `isDateDisabled` answers from that data, keep what you fetched after its
   * month leaves the panel. Completing a range needs a real answer for the
   * picked start, and without `allowDisabledInRange` for every day between the
   * two ends too. A start that reads as unavailable is replaced by the next
   * pick, and an unavailable day in between blocks the end.
   */
  onVisibleMonthsChange?: (months: DateValue[]) => void
  /**
   * BCP 47 language tag for the calendar. Typed dates stay `YYYY-MM-DD`
   * whatever the locale.
   * @default 'en-US'
   */
  locale?: DateCalendarLocale
  /**
   * The first column of the calendar: `0` is Sunday, `1` is Monday.
   * @default 0
   */
  weekStartsOn?: WeekDay
  /**
   * The date the calendar marks as today, as `YYYY-MM-DD`. Defaults to the
   * local date.
   */
  today?: DateValue
  /**
   * Text shown while the input is empty.
   * @default 'YYYY-MM-DD', or 'YYYY-MM-DD HH:mm' with `granularity="minute"`
   */
  placeholder?: string
  /**
   * Displays the error state. When used inside a `<Field>`, the field's error
   * state takes precedence. An invalid typed date shows the error state on its
   * own after blur.
   * @default false
   */
  isError?: boolean
  disabled?: boolean
  /**
   * Shows the value without allowing edits. The calendar button is disabled.
   * @default false
   */
  readOnly?: boolean
  required?: boolean
}

/* ----- DatePicker ----- */

export interface DatePickerLabels extends DateCalendarLabels {
  /**
   * Accessible name of the calendar button and of the panel it opens.
   * @default 'Choose date'
   */
  openCalendar?: string
  /**
   * Native validation message for an invalid typed date.
   * @default 'Enter a valid date.', or 'Enter a valid date and time.' with
   * `granularity="minute"`
   */
  invalidDate?: string
  /**
   * Label of the date input in the panel, shown above it.
   * @default 'Date'
   */
  date?: string
  /**
   * Label of the time input in the panel, shown above it.
   * @default 'Time'
   */
  time?: string
}

interface DatePickerValueProps<T extends DateValue | DateTimeValue> extends PickerBoundProps<T> {
  /**
   * The selected value (controlled), in the format of `granularity`. Pass `''`
   * for no selection.
   */
  value?: T | ''
  /**
   * The initially selected value (uncontrolled), in the format of `granularity`.
   * A `<form>` reset restores it.
   */
  defaultValue?: T | ''
  /**
   * Fired when the value changes. While the input holds an unfinished, invalid
   * or unavailable value this is `''`, so the value never lags behind the text.
   * With `granularity="minute"`, that includes a date without a time.
   */
  onValueChange?: (value: T | '') => void
}

interface DatePickerBaseProps extends PickerCommonProps {
  /**
   * Submits the selected value under this name. An unfinished or invalid draft
   * submits an empty value, and fails native form validation.
   */
  name?: string
  /**
   * Overrides for the English default labels.
   */
  labels?: DatePickerLabels
  /**
   * Ref to the input, e.g. to focus it after a failed validation. `ref` lands on
   * the root.
   */
  inputRef?: Ref<HTMLInputElement>
}

/**
 * The format of the value props follows `granularity`, so `'2026-10-24T13:30'`
 * without `granularity="minute"` is a type error. A `string` from an API or a form
 * goes through `isDateValue` / `isDateTimeValue` from `@yasmro/schatten/date`.
 */
export type DatePickerProps = DatePickerBaseProps &
  (
    | (DayGranularity & DatePickerValueProps<DateValue>)
    | (MinuteGranularity & DatePickerValueProps<DateTimeValue>)
  )

/**
 * Date input with a calendar in a popover. Typing `YYYY-MM-DD` and picking a
 * day stay in sync; a click on the input opens the panel with focus left there,
 * and typing closes it. The calendar button or Alt+ArrowDown opens it with focus
 * lands on the selected day, and closing returns it to the button.
 *
 * Reads `Field` like `Input`: the `Field` label names the input through
 * `htmlFor`. Outside a `Field`, pass `aria-label`. `ref` and unknown props land
 * on the root `<div>`; `id` and the `aria-label*` / `aria-describedby` props
 * land on the input. Out of pattern, like the other form controls.
 *
 * With `granularity="minute"` the input holds `YYYY-MM-DD HH:mm`, and the panel
 * gains a date input and a time input above the calendar. Typing a date there
 * moves the calendar to its month. Picking a day moves focus to the time and
 * leaves the panel open,
 * until a click outside or Escape. A day without a time is an unfinished value:
 * no time is assumed. Enter in either panel input closes the panel. Times are always
 * 24-hour, whatever the locale. The error state waits until focus leaves the
 * picker or the panel closes.
 *
 * lv2 — React only. Without React, use `<input type="date">`, or
 * `<input type="datetime-local">` for a time.
 */
export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(
  (
    {
      value: valueProp,
      defaultValue = '',
      onValueChange,
      name,
      granularity = 'day',
      size,
      min,
      max,
      isDateDisabled,
      getDayInfo,
      onVisibleMonthsChange,
      locale,
      weekStartsOn,
      today,
      placeholder,
      labels,
      inputRef,
      isError: isErrorProp = false,
      disabled: disabledProp,
      readOnly = false,
      required,
      id,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      className,
      ...props
    },
    ref,
  ) => {
    const field = useFieldContext()
    // The Field adds its isError / disabled / description to the control's own
    // and never drops them (#615).
    const isError = field?.isError || isErrorProp
    const disabled = field?.disabled || disabledProp || false

    const isTimed = granularity === 'minute'

    const [open, setOpen] = useState(false)
    // Past the union the value is one string, whose format `granularity` decides.
    const [rawValue, setValue] = useControllable<string>(
      valueProp,
      defaultValue,
      onValueChange as ((value: string) => void) | undefined,
    )
    const value = toValue(rawValue, granularity)

    const { bounds, constraints, parse } = usePickerParser(min, max, granularity, isDateDisabled)
    const input = useDateInput(
      toText(value),
      parse,
      (text) => setValue(fromText(parse(text))),
      labels?.invalidDate ?? invalidMessageOf(isTimed),
    )
    const parts = readText(input.text)

    const timeRef = useRef<HTMLInputElement>(null)
    const focusTime = useFocusAfterRender(timeRef)
    // A date typed in the panel moves the calendar: it remounts on that month.
    const [shownMonth, setShownMonth] = useState<DateValue>()
    const keptTime = useKeptTime()

    // A controlled value belongs to the parent; only the draft goes.
    useFormReset(input.inputRef, () => {
      const next = valueProp === undefined ? defaultValue : value
      input.reset(toText(toValue(next, granularity)))
      keptTime.clear()
      setValue(next)
    })

    const label = labels?.openCalendar ?? 'Choose date'

    function pickDay(date: string) {
      const time = keptTime.resolve(parts.time, date)
      const text = joinText(date, time)
      input.reset(text)
      setValue(fromText(parse(text)))
      if (!isTimed) {
        setOpen(false)
        return
      }
      // A kept time the day refuses gets no blur to report it.
      if (time) input.markBlurred()
      focusTime()
    }

    // Picking the selected day changes no value, so onValueChange stays silent.
    function onCalendarClick(event: MouseEvent<HTMLDivElement>) {
      if (!(event.target as Element).closest('[aria-selected="true"]')) return
      if (isTimed) timeRef.current?.focus()
      else setOpen(false)
    }

    // The panel is where a time gets lost: nothing else reports it.
    function onOpenChange(next: boolean) {
      if (!next && isTimed) input.markBlurred()
      if (next) setShownMonth(undefined)
      setOpen(next)
    }

    function editDate(date: string) {
      const time = keptTime.resolve(parts.time, date)
      input.edit(withDate(date, time))
      if (isDateValue(date)) setShownMonth(date)
    }

    return (
      <PickerShell
        ref={ref}
        className={cn('st-date-picker', className)}
        size={size}
        open={open}
        onOpenChange={onOpenChange}
        label={label}
        isBlocked={disabled || readOnly}
        onFocusLeave={isTimed ? input.markBlurred : undefined}
        panel={
          <>
            {isTimed ? (
              <PickerFields
                dateLabel={labels?.date ?? 'Date'}
                timeLabel={labels?.time ?? 'Time'}
                date={parts.date}
                time={parts.time}
                constraints={constraints}
                isInvalid={input.isInvalid}
                onDateChange={editDate}
                onTimeChange={(time) => input.edit(joinText(parts.date, time))}
                onEnter={() => onOpenChange(false)}
                timeRef={timeRef}
              />
            ) : null}
            <DateCalendar
              key={shownMonth}
              defaultMonth={shownMonth}
              value={isTimed ? parts.date : (value as DateValue | '')}
              onValueChange={pickDay}
              onClick={onCalendarClick}
              min={bounds.dateMin}
              max={bounds.dateMax}
              isDateDisabled={isDateDisabled}
              getDayInfo={getDayInfo}
              onVisibleMonthsChange={onVisibleMonthsChange}
              locale={locale}
              weekStartsOn={weekStartsOn}
              today={today}
              labels={labels}
            />
          </>
        }
        {...props}
      >
        <Input
          ref={mergeRefs(inputRef, input.inputRef)}
          id={id}
          size={size}
          autoComplete="off"
          placeholder={placeholder ?? placeholderOf(isTimed)}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={isError || input.isInvalid || undefined}
          value={input.text}
          onChange={(event) => {
            input.edit(event.target.value)
            keptTime.clear()
            setOpen(false)
          }}
          onBlur={isTimed ? undefined : input.markBlurred}
        />
        {name ? <input type="hidden" name={name} value={value} disabled={disabled} /> : null}
      </PickerShell>
    )
  },
)
DatePicker.displayName = 'DatePicker'

/* ----- DateRangePicker ----- */

export interface DateRangePickerLabels extends DateCalendarLabels {
  /**
   * Accessible name of the calendar button and of the panel it opens.
   * @default 'Choose date range'
   */
  openCalendar?: string
  /**
   * Accessible name of the first input, and the label of the start date input in
   * the panel.
   * @default 'Start date'
   */
  startDate?: string
  /**
   * Accessible name of the second input, and the label of the end date input in
   * the panel.
   * @default 'End date'
   */
  endDate?: string
  /**
   * Native validation message for an invalid typed date.
   * @default 'Enter a valid date.', or 'Enter a valid date and time.' with
   * `granularity="minute"`
   */
  invalidDate?: string
  /**
   * Label of the start time input in the panel, shown above it.
   * @default 'Start time'
   */
  startTime?: string
  /**
   * Label of the end time input in the panel, shown above it.
   * @default 'End time'
   */
  endTime?: string
}

interface DateRangePickerValueProps<T extends DateValue | DateTimeValue>
  extends PickerBoundProps<T> {
  /**
   * The selected range (controlled), in the format of `granularity`. Pass `{}`
   * for no selection.
   */
  value?: DateRange<T>
  /**
   * The initially selected range (uncontrolled), in the format of `granularity`.
   * A `<form>` reset restores it.
   */
  defaultValue?: DateRange<T>
  /**
   * Fired when the range changes. A side holding an unfinished, invalid or
   * unavailable value is left out, and so is an end before the start: typed
   * values are never swapped. A start and an end at the same moment are fine.
   * The days between two typed dates are not checked against `isDateDisabled`.
   */
  onValueChange?: (value: DateRange<T>) => void
}

interface DateRangePickerBaseProps extends PickerCommonProps {
  /**
   * Submits the start under this name.
   */
  startName?: string
  /**
   * Submits the end under this name.
   */
  endName?: string
  /**
   * Overrides for the English default labels.
   */
  labels?: DateRangePickerLabels
  /**
   * Ref to the start input. `ref` lands on the root.
   */
  startInputRef?: Ref<HTMLInputElement>
  /**
   * Ref to the end input.
   */
  endInputRef?: Ref<HTMLInputElement>
}

/**
 * The format of the value props follows `granularity`, as in `DatePickerProps`.
 */
export type DateRangePickerProps = DateRangePickerBaseProps &
  (
    | (DayGranularity & DateRangePickerValueProps<DateValue>)
    | (MinuteGranularity & DateRangePickerValueProps<DateTimeValue>)
  )

/**
 * Two date inputs in one frame, with a range calendar of two months in a popover.
 * The panel closes once the end date is picked; closing earlier keeps a
 * half-picked range. Where two months do not fit the screen, they stack.
 *
 * Reads `Field` like `RadioGroup`: the root is a `role="group"` named by the
 * `Field` label, and each input has its own name. Outside a `Field`, pass
 * `aria-label`. `ref` and unknown props land on the root `<div>`.
 *
 * With `granularity="minute"` each input holds `YYYY-MM-DD HH:mm` and the frame
 * takes two rows. The panel gains a date input and a time input per end, above
 * the calendar, and stays open until a click outside or Escape: picking the end
 * date moves focus to the start time. A time waits until its date is there.
 *
 * lv2 — React only. Without React, use two `<input type="date">`, or two
 * `<input type="datetime-local">` for a time.
 */
export const DateRangePicker = forwardRef<HTMLDivElement, DateRangePickerProps>(
  (
    {
      value: valueProp,
      defaultValue = {},
      onValueChange,
      startName,
      endName,
      startInputRef,
      endInputRef,
      granularity = 'day',
      size,
      min,
      max,
      isDateDisabled,
      getDayInfo,
      onVisibleMonthsChange,
      locale,
      weekStartsOn,
      today,
      placeholder,
      labels,
      isError: isErrorProp = false,
      disabled: disabledProp,
      readOnly = false,
      required,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledByProp,
      'aria-describedby': ariaDescribedByProp,
      className,
      ...props
    },
    ref,
  ) => {
    const field = useFieldContext()
    // The Field adds its isError / disabled / description to the control's own
    // and never drops them (#615).
    const isError = field?.isError || isErrorProp
    const disabled = field?.disabled || disabledProp || false
    const ariaDescribedBy = mergeIds(field?.describedBy, ariaDescribedByProp)
    // A role="group" div cannot be reached by htmlFor, so the Field label names
    // it the same way it names RadioGroup.
    const ariaLabelledBy = ariaLabelledByProp ?? (ariaLabel ? undefined : field?.labelId)

    const isTimed = granularity === 'minute'

    const [open, setOpen] = useState(false)
    const [range, setRange] = useControllable<RawRange>(
      valueProp,
      defaultValue,
      onValueChange as ((value: RawRange) => void) | undefined,
    )
    const from = toText(toValue(range.from, granularity))
    const to = toText(toValue(range.to, granularity))

    const { bounds, constraints, parse } = usePickerParser(min, max, granularity, isDateDisabled)
    const parseEndAfter = (text: string, startText: string) => {
      const parsed = parse(text)
      return startText && parsed < startText ? '' : parsed
    }

    function commit(startText: string, endText: string) {
      // A side the user did not edit stays as given, even outside `min` / `max`.
      const keepOrParse = (text: string, current: string) =>
        text === current ? current : parse(text)
      const nextFrom = keepOrParse(startText, from)
      const parsedTo = keepOrParse(endText, to)
      const nextTo = nextFrom && parsedTo < nextFrom ? '' : parsedTo
      if (nextFrom === from && nextTo === to) return
      setRange({
        ...(nextFrom && { from: fromText(nextFrom) }),
        ...(nextTo && { to: fromText(nextTo) }),
      })
    }

    const invalidMessage = labels?.invalidDate ?? invalidMessageOf(isTimed)
    const start = useDateInput(from, parse, (text) => commit(text, end.text), invalidMessage)
    const end = useDateInput(
      to,
      (text) => parseEndAfter(text, from),
      (text) => commit(start.text, text),
      invalidMessage,
    )
    const startParts = readText(start.text)
    const endParts = readText(end.text)

    // The first pick of a new range clears the end, not the time it had. An
    // emptied panel date keeps its time the same way.
    const keptStartTime = useKeptTime()
    const keptEndTime = useKeptTime()
    const startTimeRef = useRef<HTMLInputElement>(null)
    const focusStartTime = useFocusAfterRender(startTimeRef)
    // A date typed in the panel moves the calendar: it remounts on that month.
    const [shownMonth, setShownMonth] = useState<DateValue>()

    // A controlled value belongs to the parent; only the drafts go.
    useFormReset(start.inputRef, () => {
      const isControlled = valueProp !== undefined
      const nextFrom = isControlled ? from : toText(toValue(defaultValue.from, granularity))
      const nextTo = isControlled ? to : toText(toValue(defaultValue.to, granularity))
      start.reset(nextFrom)
      end.reset(nextTo)
      keptStartTime.clear()
      keptEndTime.clear()
      if (!isControlled && (nextFrom !== from || nextTo !== to)) setRange(defaultValue)
    })

    const label = labels?.openCalendar ?? 'Choose date range'

    // Editing the start can invalidate the end, so both report on any blur.
    function onInputBlur() {
      start.markBlurred()
      end.markBlurred()
    }

    function pickRange(next: DateRange) {
      const startTime = keptStartTime.resolve(startParts.time, next.from)
      const endTime = keptEndTime.resolve(endParts.time, next.to)
      const startText = joinText(next.from ?? '', startTime)
      const endText = next.to ? joinText(next.to, endTime) : ''
      start.reset(startText)
      end.reset(endText)
      commit(startText, endText)
      if (!next.from || !next.to) return
      if (!isTimed) {
        setOpen(false)
        return
      }
      // Kept times the days refuse get no blur to report them.
      if (startTime && endTime) onInputBlur()
      focusStartTime()
    }

    // The panel is where a time gets lost: nothing else reports it.
    function onOpenChange(next: boolean) {
      if (!next && isTimed) onInputBlur()
      if (next) setShownMonth(undefined)
      setOpen(next)
    }

    function editStartDate(date: string) {
      const time = keptStartTime.resolve(startParts.time, date)
      start.edit(withDate(date, time))
      if (isDateValue(date)) setShownMonth(date)
    }

    // The end shows in the second month.
    function editEndDate(date: string) {
      const time = keptEndTime.resolve(endParts.time, date)
      end.edit(withDate(date, time))
      if (isDateValue(date)) setShownMonth(addMonths(date, -1))
    }

    // What differs between the two inputs.
    const endProps = (
      input: ReturnType<typeof useDateInput>,
      keptTime: ReturnType<typeof useKeptTime>,
      inputLabel: string,
    ) => ({
      'aria-label': inputLabel,
      'aria-invalid': isError || input.isInvalid || undefined,
      value: input.text,
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        input.edit(event.target.value)
        keptTime.clear()
        setOpen(false)
      },
    })

    const sharedInputProps = {
      size,
      autoComplete: 'off',
      placeholder: placeholder ?? placeholderOf(isTimed),
      disabled,
      readOnly,
      required,
      'aria-required': field?.required || undefined,
      'aria-describedby': ariaDescribedBy,
      onBlur: isTimed ? undefined : onInputBlur,
    }

    return (
      <PickerShell
        ref={ref}
        role="group"
        className={cn('st-date-range-picker', isTimed && 'st-date-range-picker--minute', className)}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        size={size}
        open={open}
        onOpenChange={onOpenChange}
        label={label}
        isBlocked={disabled || readOnly}
        onFocusLeave={isTimed ? onInputBlur : undefined}
        isRange
        panel={
          <>
            {isTimed ? (
              <div>
                <PickerFields
                  dateLabel={labels?.startDate ?? 'Start date'}
                  timeLabel={labels?.startTime ?? 'Start time'}
                  date={startParts.date}
                  time={startParts.time}
                  constraints={constraints}
                  isInvalid={start.isInvalid}
                  onDateChange={editStartDate}
                  onTimeChange={(time) => start.edit(joinText(startParts.date, time))}
                  onEnter={() => onOpenChange(false)}
                  timeRef={startTimeRef}
                />
                {dash}
                <PickerFields
                  dateLabel={labels?.endDate ?? 'End date'}
                  timeLabel={labels?.endTime ?? 'End time'}
                  date={endParts.date}
                  time={endParts.time}
                  constraints={constraints}
                  isInvalid={end.isInvalid}
                  isDateWrong={!!startParts.date && endParts.date < startParts.date}
                  onDateChange={editEndDate}
                  onTimeChange={(time) => end.edit(joinText(endParts.date, time))}
                  onEnter={() => onOpenChange(false)}
                />
              </div>
            ) : null}
            <DateRangeCalendar
              key={shownMonth}
              defaultMonth={shownMonth}
              numberOfMonths={2}
              value={
                isTimed
                  ? { from: startParts.date || undefined, to: endParts.date || undefined }
                  : { from: (from as DateValue) || undefined, to: (to as DateValue) || undefined }
              }
              onValueChange={pickRange}
              min={bounds.dateMin}
              max={bounds.dateMax}
              isDateDisabled={isDateDisabled}
              getDayInfo={getDayInfo}
              onVisibleMonthsChange={onVisibleMonthsChange}
              locale={locale}
              weekStartsOn={weekStartsOn}
              today={today}
              labels={labels}
            />
          </>
        }
        {...props}
      >
        {/* Input would take `field.id` for both inputs, so the group resolves
         * Field itself (lv2-composition-guideline §4.4). */}
        <FieldContext.Provider value={null}>
          <Input
            {...sharedInputProps}
            ref={mergeRefs(startInputRef, start.inputRef)}
            {...endProps(start, keptStartTime, labels?.startDate ?? 'Start date')}
          />
          {isTimed ? null : dash}
          <Input
            {...sharedInputProps}
            ref={mergeRefs(endInputRef, end.inputRef)}
            {...endProps(end, keptEndTime, labels?.endDate ?? 'End date')}
          />
        </FieldContext.Provider>
        {startName ? (
          <input type="hidden" name={startName} value={fromText(from)} disabled={disabled} />
        ) : null}
        {endName ? (
          <input type="hidden" name={endName} value={fromText(to)} disabled={disabled} />
        ) : null}
      </PickerShell>
    )
  },
)
DateRangePicker.displayName = 'DateRangePicker'
