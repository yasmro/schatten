import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ComponentType, type CSSProperties, useState } from 'react'
import type { DateValue } from '../../../date'
import { Field } from '../Field'
import {
  DateCalendar,
  type DateCalendarProps,
  type DateRange,
  DateRangeCalendar,
  type DateRangeCalendarProps,
} from './DateCalendar'
import { HOLIDAYS, holidayRecipe } from './day-info.fixture'

/** The page documents both components, so the table lists the range-only props too. */
type CalendarArgs = DateCalendarProps &
  Pick<DateRangeCalendarProps, 'numberOfMonths' | 'minDays' | 'maxDays' | 'allowDisabledInRange'>

const TODAY = '2026-10-24'

/**
 * Always-visible month grid for picking a date (`DateCalendar`) or a range
 * (`DateRangeCalendar`). Values are ISO `YYYY-MM-DD` strings, typed `DateValue`, so
 * a time zone can never shift a date by one day.
 */
const meta: Meta<CalendarArgs> = {
  title: 'Components/lv1/DateCalendar',
  component: DateCalendar as ComponentType<CalendarArgs>,
  subcomponents: { DateRangeCalendar } as Meta<CalendarArgs>['subcomponents'],
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      description: 'The selected date as `YYYY-MM-DD` (controlled).',
      control: 'text',
      table: { type: { summary: 'DateValue | ""' } },
    },
    defaultValue: {
      description: 'The initially selected date as `YYYY-MM-DD` (uncontrolled).',
      control: 'text',
      table: { type: { summary: 'DateValue | ""' } },
    },
    onValueChange: {
      description: 'Fired with the selected date as `YYYY-MM-DD`.',
      table: { type: { summary: '(value: DateValue) => void' } },
    },
    month: {
      description: 'The displayed month (controlled), as any date in that month.',
      control: 'text',
      table: { type: { summary: 'DateValue' } },
    },
    defaultMonth: {
      description: 'The month displayed first (uncontrolled).',
      control: 'text',
      table: { type: { summary: 'DateValue' } },
    },
    onMonthChange: {
      description: 'Fired when the displayed month changes, with its first day.',
      table: { type: { summary: '(month: DateValue) => void' } },
    },
    getDayInfo: {
      description:
        'Adds a description, content under the number and `data-*` attributes to single days. For larger cells, set `--st-date-calendar-cell-size` on the calendar or an ancestor.',
      table: { type: { summary: '(date: DateValue) => DateCalendarDayInfo | undefined' } },
    },
    onVisibleMonthsChange: {
      description: 'Fired with the first day of every month on screen, on mount and on change.',
      table: { type: { summary: '(months: DateValue[]) => void' } },
    },
    min: {
      description: 'The earliest selectable date.',
      control: 'text',
      table: { type: { summary: 'DateValue' } },
    },
    max: {
      description: 'The latest selectable date.',
      control: 'text',
      table: { type: { summary: 'DateValue' } },
    },
    isDateDisabled: {
      description: 'Marks individual dates unavailable.',
      table: { type: { summary: '(date: DateValue) => boolean' } },
    },
    locale: {
      description: 'BCP 47 language tag passed to `Intl.DateTimeFormat`.',
      control: 'text',
      table: { type: { summary: 'DateCalendarLocale' }, defaultValue: { summary: 'en-US' } },
    },
    weekStartsOn: {
      description: 'The first column of the grid: `0` is Sunday, `1` is Monday.',
      control: 'select',
      options: [0, 1, 2, 3, 4, 5, 6],
      table: { type: { summary: 'WeekDay' }, defaultValue: { summary: '0' } },
    },
    today: {
      description: 'The date marked as today. Defaults to the local date.',
      control: 'text',
      table: { type: { summary: 'DateValue' } },
    },
    captionLayout: {
      description: 'How the month heading is presented.',
      control: 'select',
      options: ['label', 'dropdown'],
      table: { type: { summary: '"label" | "dropdown"' }, defaultValue: { summary: 'label' } },
    },
    showWeekNumber: {
      description: 'Shows ISO-8601 week numbers in a leading column.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    labels: {
      description: 'Overrides for the English default labels.',
      table: { type: { summary: 'DateCalendarLabels' } },
    },
    isError: {
      description: 'Displays the error state.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    disabled: {
      description: 'Disables the whole calendar.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    readOnly: {
      description: 'Keeps the calendar navigable but blocks selection.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    numberOfMonths: {
      description: 'Number of months shown side by side.',
      control: false,
      table: {
        category: 'DateRangeCalendar only',
        type: { summary: 'number' },
        defaultValue: { summary: '1' },
      },
    },
    minDays: {
      description: 'Shortest allowed range in days, counting both ends.',
      control: false,
      table: { category: 'DateRangeCalendar only', type: { summary: 'number' } },
    },
    maxDays: {
      description: 'Longest allowed range in days, counting both ends.',
      control: false,
      table: { category: 'DateRangeCalendar only', type: { summary: 'number' } },
    },
    allowDisabledInRange: {
      description: 'Allows a range to span days marked by `isDateDisabled`.',
      control: false,
      table: {
        category: 'DateRangeCalendar only',
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
}

export default meta
type Story = StoryObj<CalendarArgs>

/** Interactive single instance — always the first export (storybook-guideline.md). */
export const Playground: Story = {
  name: 'Playground',
  args: {
    today: TODAY,
    defaultValue: '2026-10-20',
  },
}

export const Single: Story = {
  name: 'Single date',
  render: () => <DateCalendar today={TODAY} defaultValue="2026-10-20" />,
}

export const Range: Story = {
  name: 'Date range',
  render: () => (
    <DateRangeCalendar today={TODAY} defaultValue={{ from: '2026-10-13', to: '2026-10-22' }} />
  ),
}

export const DisabledDates: Story = {
  name: 'min, max and disabled dates',
  render: () => (
    <DateCalendar
      today={TODAY}
      min="2026-10-05"
      max="2026-10-28"
      isDateDisabled={(date) => [6, 0].includes(new Date(date).getUTCDay())}
    />
  ),
}

export const RangeConstraints: Story = {
  name: 'Range: 2–7 days, no weekends inside',
  render: () => (
    <DateRangeCalendar
      today={TODAY}
      defaultValue={{ from: '2026-10-20' }}
      minDays={2}
      maxDays={7}
      isDateDisabled={(date) => [6, 0].includes(new Date(date).getUTCDay())}
    />
  ),
}

export const TwoMonths: Story = {
  name: 'Two months',
  render: () => (
    <DateRangeCalendar
      today={TODAY}
      numberOfMonths={2}
      defaultValue={{ from: '2026-10-26', to: '2026-11-05' }}
    />
  ),
}

export const WeekNumbers: Story = {
  name: 'Week numbers',
  render: () => <DateCalendar today={TODAY} showWeekNumber weekStartsOn={1} />,
}

export const Dropdown: Story = {
  name: 'Month and year dropdowns',
  render: () => <DateCalendar today={TODAY} captionLayout="dropdown" />,
}

export const Rtl: Story = {
  name: 'Right-to-left',
  render: () => (
    <div dir="rtl">
      <DateRangeCalendar
        today={TODAY}
        locale="ar-EG"
        weekStartsOn={6}
        defaultValue={{ from: '2026-10-13', to: '2026-10-22' }}
        labels={{ previousMonth: 'الشهر السابق', nextMonth: 'الشهر التالي' }}
      />
    </div>
  ),
}

export const LocaleJa: Story = {
  name: 'Japanese locale',
  render: () => (
    <DateCalendar
      today={TODAY}
      locale="ja-JP"
      defaultValue="2026-10-20"
      labels={{ previousMonth: '前の月', nextMonth: '次の月' }}
    />
  ),
}

export const States: Story = {
  name: 'States',
  render: () => (
    <div className="flex flex-wrap items-start gap-10">
      <DateCalendar today={TODAY} defaultValue="2026-10-20" aria-label="Error" isError />
      <DateCalendar today={TODAY} defaultValue="2026-10-20" aria-label="Disabled" disabled />
      <DateCalendar today={TODAY} defaultValue="2026-10-20" aria-label="Read-only" readOnly />
    </div>
  ),
}

export const InField: Story = {
  name: 'Inside Field',
  render: () => (
    <Field label="Check-in" description="Earliest is today." error="Pick a date">
      <DateCalendar today={TODAY} min={TODAY} />
    </Field>
  ),
}

function ValueReadout() {
  const [value, setValue] = useState<DateValue | ''>('')
  const [range, setRange] = useState<DateRange>({})
  return (
    <div className="flex flex-col gap-6">
      <DateCalendar
        aria-label="Single"
        defaultMonth="2026-09-01"
        value={value}
        onValueChange={setValue}
      />
      <output data-testid="value">{value}</output>
      <DateRangeCalendar
        aria-label="Range"
        defaultMonth="2026-09-01"
        value={range}
        onValueChange={setRange}
      />
      <output data-testid="range">{JSON.stringify(range)}</output>
    </div>
  )
}

const holidayInfo = (date: DateValue) =>
  HOLIDAYS[date] ? { description: HOLIDAYS[date], attributes: { 'data-holiday': true } } : undefined

const priceInfo = (format: (day: number) => string) => (date: DateValue) => {
  const price = format(Number(date.slice(8)))
  return {
    description: [HOLIDAYS[date], price].filter(Boolean).join(', '),
    content: price,
    attributes: { 'data-holiday': date in HOLIDAYS },
  }
}

const shortPrice = priceInfo((day) => `${(8 + (day % 7)).toFixed(1)}k`)
const fullPrice = priceInfo((day) => `¥${(8000 + day * 150).toLocaleString('en-US')}`)
const isSoldOut = (date: DateValue) => date === '2026-10-28'

/**
 * Holidays as a color and a dot. `getDayInfo` sets `data-holiday` on the cell and
 * names the holiday for screen readers; the look is your CSS. The dark color here
 * follows the `.dark` class.
 */
export const Holidays: Story = {
  name: 'Holidays: color and dot',
  render: () => (
    <div className="flex flex-wrap items-start gap-8">
      <style>{holidayRecipe}</style>
      <DateCalendar today={TODAY} getDayInfo={holidayInfo} isDateDisabled={isSoldOut} />
      <DateCalendar today={TODAY} getDayInfo={holidayInfo} defaultValue="2026-10-12" />
      <DateRangeCalendar
        today={TODAY}
        getDayInfo={holidayInfo}
        defaultValue={{ from: '2026-10-08', to: '2026-10-26' }}
      />
    </div>
  ),
}

/**
 * Content under the number. The default 2.25rem cell holds a few characters;
 * a longer price needs `--st-date-calendar-cell-size`. The dot moves to the
 * upper right of the number.
 */
export const DayContent: Story = {
  name: 'Content under the number',
  render: () => (
    <div className="flex flex-wrap items-start gap-8">
      <style>{holidayRecipe}</style>
      <DateCalendar today={TODAY} getDayInfo={shortPrice} isDateDisabled={isSoldOut} />
      <DateCalendar today={TODAY} getDayInfo={shortPrice} defaultValue="2026-10-12" />
      <div style={{ '--st-date-calendar-cell-size': '2.75rem' } as CSSProperties}>
        <DateRangeCalendar
          today={TODAY}
          getDayInfo={fullPrice}
          isDateDisabled={isSoldOut}
          allowDisabledInRange
          defaultValue={{ from: '2026-10-12', to: '2026-10-30' }}
        />
      </div>
    </div>
  ),
}

/** Stands in for an API. */
const fetchPrices = (month: DateValue) =>
  new Promise<Record<string, string>>((resolve) => {
    const prices = Object.fromEntries(
      Array.from({ length: 31 }, (_, index) => [
        `${month.slice(0, 7)}-${String(index + 1).padStart(2, '0')}`,
        `${(8 + (index % 7)).toFixed(1)}k`,
      ]),
    )
    setTimeout(resolve, 300, prices)
  })

function FetchedPrices() {
  const [prices, setPrices] = useState<Record<string, string>>({})
  return (
    <DateCalendar
      today={TODAY}
      onVisibleMonthsChange={async (months) => {
        for (const month of months) {
          const fetched = await fetchPrices(month)
          setPrices((known) => ({ ...known, ...fetched }))
        }
      }}
      // `''` while loading keeps the line free, so the numbers do not move.
      getDayInfo={(date) => ({
        description: prices[date] ?? '',
        content: prices[date] ?? '',
      })}
    />
  )
}

/**
 * Data fetched after the month is shown. `onVisibleMonthsChange` reports the
 * months on screen, the first one included.
 */
export const FetchedDayContent: Story = {
  name: 'Content fetched per month',
  render: () => <FetchedPrices />,
}

/** Prints what `onValueChange` returns, for the time zone interaction tests. */
export const ReturnedValue: Story = {
  name: 'Returned value',
  render: () => <ValueReadout />,
}
