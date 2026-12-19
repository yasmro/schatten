import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactNode } from 'react'
import { Grid } from './Grid'

/**
 * Grid — a grid container whose columns, gap and alignment are props. It has
 * no role of its own; `as` picks the element.
 */
const meta: Meta<typeof Grid> = {
  title: 'Components/lv1/Grid',
  component: Grid,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    columns: {
      description: 'A fixed number of equal columns. Ignored when autoFit is set.',
      control: 'select',
      options: [undefined, 1, 2, 3, 4, 6, 12],
      table: { type: { summary: '1 | 2 | 3 | 4 | 6 | 12' } },
    },
    autoFit: {
      description:
        'As many columns as fit, each at least this wide (sm 12rem, md 16rem, lg 20rem, xl 28rem). Wins over columns. With few items the columns grow to fill the row; for one fixed column width, auto-fill would fit, which this component does not offer.',
      control: 'select',
      options: [undefined, 'sm', 'md', 'lg', 'xl'],
      table: { type: { summary: '"sm" | "md" | "lg" | "xl"' } },
    },
    gap: {
      description: 'Space between rows and columns, as a spacing step.',
      control: 'select',
      options: [undefined, 0, 1, 2, 3, 4, 6, 8, 12, 16],
      table: { type: { summary: '0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16' } },
    },
    align: {
      description: 'Alignment of items within their cell (CSS align-items, not text-align).',
      control: 'select',
      options: [undefined, 'start', 'center', 'end', 'stretch'],
      table: { type: { summary: '"start" | "center" | "end" | "stretch"' } },
    },
    as: {
      description: 'The element to render.',
      control: 'select',
      options: ['div', 'span', 'section', 'article', 'aside', 'nav', 'ul', 'ol'],
      table: {
        type: { summary: '"div" | "span" | "section" | "article" | "aside" | "nav" | "ul" | "ol"' },
        defaultValue: { summary: 'div' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Grid>

const STEPS = [0, 1, 2, 3, 4, 6, 8, 12, 16] as const

const Cell = ({ children, tall = false }: { children?: ReactNode; tall?: boolean }) => (
  <div
    className={`flex items-center justify-center border border-border bg-surface px-3 text-xs text-foreground-muted ${tall ? 'h-16' : 'h-8'}`}
  >
    {children}
  </div>
)

const LABELS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'] as const
const cells = (n: number) => LABELS.slice(0, n).map((label) => <Cell key={label}>{label}</Cell>)

/** Interactive single instance — always the first export (storybook-guideline.md). */
export const Playground: Story = {
  name: 'Playground',
  args: {
    columns: 3,
    gap: 4,
    className: 'w-96 max-w-[calc(100vw-6rem)]',
    children: cells(6),
  },
}

/** Each column count, 12 cells each. */
export const Columns: Story = {
  name: 'Columns',
  render: () => (
    <div className="flex w-96 max-w-[calc(100vw-6rem)] flex-col gap-4">
      {([1, 2, 3, 4, 6, 12] as const).map((columns) => (
        <Grid key={columns} columns={columns} gap={1}>
          {cells(12)}
        </Grid>
      ))}
    </div>
  ),
}

/**
 * `autoFit` reflows without a breakpoint: the same grid in a narrow and a wide
 * container, at each minimum width.
 */
export const AutoFit: Story = {
  name: 'Auto fit',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <Grid autoFit={size} gap={2} className="w-[44rem] max-w-[calc(100vw-6rem)]">
            {cells(5)}
          </Grid>
          <Grid autoFit={size} gap={2} className="w-[22rem] max-w-[calc(100vw-6rem)]">
            {cells(5)}
          </Grid>
        </div>
      ))}
    </div>
  ),
}

/** Every spacing step as `gap`, in one frame. The pixel values of each step are pinned by the browser test (`*.browser.test.tsx`), not by this screenshot: a 4px drift is too small for the VRT threshold. */
export const Gaps: Story = {
  name: 'Gaps',
  render: () => (
    <div className="flex flex-col gap-3">
      {STEPS.map((step) => (
        <Grid key={step} columns={4} gap={step} className="w-80 max-w-[calc(100vw-6rem)]">
          {cells(4)}
        </Grid>
      ))}
    </div>
  ),
}

/** `align` places each item within its cell on the cross axis. */
export const Alignment: Story = {
  name: 'Alignment',
  render: () => (
    <div className="flex flex-col gap-3">
      {(['start', 'center', 'end', 'stretch'] as const).map((align) => (
        <Grid
          key={align}
          columns={3}
          align={align}
          gap={2}
          className="w-80 max-w-[calc(100vw-6rem)]"
        >
          <Cell>{align}</Cell>
          <Cell tall>tall</Cell>
          <Cell>c</Cell>
        </Grid>
      ))}
    </div>
  ),
}
