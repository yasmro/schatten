import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactNode } from 'react'
import { Flex } from './Flex'

/**
 * Flex — a flex container whose direction, gap, alignment and wrapping are
 * props. It has no role of its own; `as` picks the element.
 */
const meta: Meta<typeof Flex> = {
  title: 'Components/lv1/Flex',
  component: Flex,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      description: 'Main axis. There is no reverse value (it would split visual and DOM order).',
      control: 'select',
      options: ['row', 'column'],
      table: { type: { summary: '"row" | "column"' }, defaultValue: { summary: 'row' } },
    },
    wrap: {
      description: 'Let children wrap onto further lines.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    inline: {
      description: 'Render as inline-flex instead of flex.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    gap: {
      description: 'Space between children, as a spacing step.',
      control: 'select',
      options: [undefined, 0, 1, 2, 3, 4, 6, 8, 12, 16],
      table: { type: { summary: '0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16' } },
    },
    align: {
      description: 'Cross-axis alignment (CSS align-items, not text-align).',
      control: 'select',
      options: [undefined, 'start', 'center', 'end', 'stretch', 'baseline'],
      table: { type: { summary: '"start" | "center" | "end" | "stretch" | "baseline"' } },
    },
    justify: {
      description: 'Main-axis distribution (CSS justify-content).',
      control: 'select',
      options: [undefined, 'start', 'center', 'end', 'between'],
      table: { type: { summary: '"start" | "center" | "end" | "between"' } },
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
type Story = StoryObj<typeof Flex>

const STEPS = [0, 1, 2, 3, 4, 6, 8, 12, 16] as const

const Cell = ({ children, tall = false }: { children?: ReactNode; tall?: boolean }) => (
  <div
    className={`flex items-center justify-center border border-border bg-surface px-3 text-xs text-foreground-muted ${tall ? 'h-16' : 'h-8'}`}
  >
    {children}
  </div>
)

/** Interactive single instance — always the first export (storybook-guideline.md). */
export const Playground: Story = {
  name: 'Playground',
  args: {
    gap: 4,
    children: (
      <>
        <Cell>One</Cell>
        <Cell>Two</Cell>
        <Cell>Three</Cell>
      </>
    ),
  },
}

/** `row` (default) and `column`, plus `wrap` and `inline`. */
export const Directions: Story = {
  name: 'Directions',
  render: () => (
    <div className="flex flex-col gap-6">
      <Flex direction="row" gap={2}>
        <Cell>row 1</Cell>
        <Cell>row 2</Cell>
        <Cell>row 3</Cell>
      </Flex>
      <Flex direction="column" gap={2}>
        <Cell>column 1</Cell>
        <Cell>column 2</Cell>
        <Cell>column 3</Cell>
      </Flex>
      <Flex wrap gap={2} className="w-56">
        <Cell>wrap 1</Cell>
        <Cell>wrap 2</Cell>
        <Cell>wrap 3</Cell>
        <Cell>wrap 4</Cell>
        <Cell>wrap 5</Cell>
      </Flex>
      <div>
        Text with an{' '}
        <Flex inline gap={1}>
          <Cell>inline</Cell>
          <Cell>flex</Cell>
        </Flex>{' '}
        in the line.
      </div>
    </div>
  ),
}

/** Every spacing step as `gap`, in one frame. The pixel values of each step are pinned by the browser test (`*.browser.test.tsx`), not by this screenshot: a 4px drift is too small for the VRT threshold. */
export const Gaps: Story = {
  name: 'Gaps',
  render: () => (
    <div className="flex max-w-[calc(100vw-6rem)] flex-col gap-3 overflow-x-auto">
      {STEPS.map((step) => (
        <Flex key={step} gap={step}>
          <Cell>{step}</Cell>
          <Cell>a</Cell>
          <Cell>b</Cell>
          <Cell>c</Cell>
        </Flex>
      ))}
    </div>
  ),
}

/** `align` (cross axis) and `justify` (main axis). */
export const Alignment: Story = {
  name: 'Alignment',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['start', 'center', 'end', 'stretch', 'baseline'] as const).map((align) => (
        <Flex
          key={align}
          align={align}
          gap={2}
          className="h-20 w-72 max-w-[calc(100vw-6rem)] border border-dashed border-border-strong"
        >
          <Cell>{align}</Cell>
          <Cell tall>tall</Cell>
        </Flex>
      ))}
      {(['start', 'center', 'end', 'between'] as const).map((justify) => (
        <Flex
          key={justify}
          justify={justify}
          gap={2}
          className="w-72 max-w-[calc(100vw-6rem)] border border-dashed border-border-strong"
        >
          <Cell>{justify}</Cell>
          <Cell>b</Cell>
        </Flex>
      ))}
    </div>
  ),
}

/**
 * `as="ul"` renders a list. The preflight sets `list-style: none`, and Safari
 * (VoiceOver) then drops the list semantics, so pass `role="list"` yourself.
 */
export const AsList: Story = {
  name: 'As list',
  render: () => (
    <Flex as="ul" role="list" direction="column" gap={2} aria-label="Steps">
      <li>
        <Cell>First</Cell>
      </li>
      <li>
        <Cell>Second</Cell>
      </li>
      <li>
        <Cell>Third</Cell>
      </li>
    </Flex>
  ),
}
