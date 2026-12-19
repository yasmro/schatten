import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactNode } from 'react'
import { Box } from './Box'

/**
 * Box — a container that sets padding from the spacing scale (`--spacing-*`).
 * It has no role of its own; `as` picks the element.
 */
const meta: Meta<typeof Box> = {
  title: 'Components/lv1/Box',
  component: Box,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    padding: {
      description: 'Padding on all four sides, as a spacing step.',
      control: 'select',
      options: [undefined, 0, 1, 2, 3, 4, 6, 8, 12, 16],
      table: { type: { summary: '0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16' } },
    },
    paddingX: {
      description: 'Left and right padding, as a spacing step.',
      control: 'select',
      options: [undefined, 0, 1, 2, 3, 4, 6, 8, 12, 16],
      table: { type: { summary: '0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16' } },
    },
    paddingY: {
      description: 'Top and bottom padding, as a spacing step.',
      control: 'select',
      options: [undefined, 0, 1, 2, 3, 4, 6, 8, 12, 16],
      table: { type: { summary: '0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16' } },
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
    children: {
      description: 'Content inside the box.',
      control: 'text',
      table: { type: { summary: 'ReactNode' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof Box>

const STEPS = [0, 1, 2, 3, 4, 6, 8, 12, 16] as const

/** The padded area is drawn as a bordered frame so the step is visible. */
const Frame = ({ children }: { children?: ReactNode }) => (
  <div className="border border-dashed border-border-strong bg-surface-hover">{children}</div>
)

const Inner = ({ children }: { children?: ReactNode }) => (
  <div className="border border-border bg-surface px-1 text-xs text-foreground-muted">
    {children}
  </div>
)

/** Interactive single instance — always the first export (storybook-guideline.md). */
export const Playground: Story = {
  name: 'Playground',
  args: {
    padding: 4,
    children: 'Box',
  },
}

/** Every spacing step on all four sides. The dashed frame is the Box; the solid cell is its content. The pixel value of each step is pinned by the browser test, not by this screenshot. */
export const Padding: Story = {
  name: 'Padding',
  render: () => (
    <div className="flex flex-wrap items-start gap-4">
      {STEPS.map((step) => (
        <Frame key={step}>
          <Box padding={step}>
            <Inner>{step}</Inner>
          </Box>
        </Frame>
      ))}
    </div>
  ),
}

/** `paddingX` and `paddingY` set one axis; they win over `padding` on their own axis. */
export const PaddingXY: Story = {
  name: 'Padding X / Y',
  render: () => (
    <div className="flex flex-wrap items-start gap-4">
      {STEPS.map((step) => (
        <Frame key={step}>
          <Box paddingX={step} paddingY={2}>
            <Inner>x{step}</Inner>
          </Box>
        </Frame>
      ))}
      {STEPS.map((step) => (
        <Frame key={step}>
          <Box paddingX={2} paddingY={step}>
            <Inner>y{step}</Inner>
          </Box>
        </Frame>
      ))}
      <Frame>
        <Box padding={8} paddingX={1}>
          <Inner>p8 + x1</Inner>
        </Box>
      </Frame>
    </div>
  ),
}
