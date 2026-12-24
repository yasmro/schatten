import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '../Badge'
import { Button } from '../Button'
import { Card, CardContent, CardHeader, CardTitle } from '../Card'
import { Text } from '../Text'
import { CellGroup, CellGroupItem } from './CellGroup'

/**
 * CellGroup — cells of equal weight inside one thin frame, divided by hairlines.
 * It has no role of its own; `as` picks the element.
 */
const meta: Meta<typeof CellGroup> = {
  title: 'Components/lv1/CellGroup',
  component: CellGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      description: 'Stacked (column) or side by side and wrapping (row).',
      control: 'inline-radio',
      options: ['column', 'row'],
      table: { type: { summary: '"column" | "row"' }, defaultValue: { summary: 'column' } },
    },
    variant: {
      description: 'Outer frame: framed, or dividers only (unframed).',
      control: 'inline-radio',
      options: ['framed', 'unframed'],
      table: { type: { summary: '"framed" | "unframed"' }, defaultValue: { summary: 'framed' } },
    },
    labelPosition: {
      description: 'Where each item shows its label. The label is always read first.',
      control: 'inline-radio',
      options: ['top', 'bottom'],
      table: { type: { summary: '"top" | "bottom"' }, defaultValue: { summary: 'top' } },
    },
    as: {
      description: 'The element to render. It also decides the elements of the items.',
      control: 'select',
      options: ['div', 'ul', 'ol', 'dl'],
      table: { type: { summary: '"div" | "ul" | "ol" | "dl"' }, defaultValue: { summary: 'div' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof CellGroup>

export const Playground: Story = {
  args: { direction: 'row', variant: 'framed', labelPosition: 'top', as: 'dl' },
  render: (args) => (
    <CellGroup {...args} style={{ width: 360, maxWidth: 'calc(100vw - 2rem)' }}>
      <CellGroupItem label="Followers" value="530" />
      <CellGroupItem label="Following" value="159" />
    </CellGroup>
  ),
}

export const Numbers: Story = {
  name: 'Numbers',
  render: () => (
    <CellGroup direction="row" labelPosition="bottom" as="dl" style={{ width: 360 }}>
      <CellGroupItem label="Visitors" value="530" />
      <CellGroupItem label="Likes" value="159" />
      <CellGroupItem label="Reviews" value={0} />
    </CellGroup>
  ),
}

export const LabelAndValue: Story = {
  name: 'Label And Value',
  render: () => (
    <CellGroup direction="row" as="dl" style={{ width: 420 }}>
      <CellGroupItem label="Side jobs" value="Open to offers" />
      <CellGroupItem label="Job change" value="Open to offers" />
    </CellGroup>
  ),
}

export const FreeContent: Story = {
  name: 'Free Content',
  render: () => (
    <CellGroup style={{ width: 360 }}>
      {[
        ['Hanken Grotesk', 'var(--font-sans)', 'Used for body copy and interface text.'],
        ['EB Garamond', 'var(--font-serif)', 'Used for headings and long reading.'],
      ].map(([name, value, use]) => (
        <CellGroupItem key={name}>
          <Text as="p" variant="label" size="md" style={{ fontFamily: value }}>
            {name}
          </Text>
          <Text as="p" size="sm" color="muted">
            {use}
          </Text>
          <pre style={{ margin: '0.5rem 0 0', overflowX: 'auto', fontSize: '0.75rem' }}>
            <code>{`font-family: ${value};`}</code>
          </pre>
        </CellGroupItem>
      ))}
    </CellGroup>
  ),
}

export const WithBadge: Story = {
  name: 'With Badge',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', width: 420 }}>
      <CellGroup direction="row" as="dl">
        <CellGroupItem
          label="Applications"
          value="12"
          badge={
            <Badge variant="success" size="sm">
              Up
            </Badge>
          }
        />
        <CellGroupItem label="Interviews" value="3">
          <Text as="p" size="sm">
            Two this week
          </Text>
        </CellGroupItem>
      </CellGroup>
      <CellGroup direction="row" labelPosition="bottom" as="dl">
        <CellGroupItem
          label="Applications"
          value="12"
          badge={
            <Badge variant="success" size="sm">
              Up
            </Badge>
          }
        />
        <CellGroupItem label="Offers" value="1" />
      </CellGroup>
      <CellGroup>
        <CellGroupItem
          badge={
            <Badge variant="info" size="sm">
              New
            </Badge>
          }
        >
          <Text as="p" variant="label" size="md">
            M PLUS 1 Code
          </Text>
          <Text as="p" size="sm" color="muted">
            The Japanese face of the monospace stack.
          </Text>
        </CellGroupItem>
      </CellGroup>
    </div>
  ),
}

/** 343px (three cells on a phone) and 240px (the row wraps). */
export const Narrow: Story = {
  name: 'Narrow',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {[343, 240].map((width) => (
        <CellGroup key={width} direction="row" labelPosition="bottom" as="dl" style={{ width }}>
          <CellGroupItem label="Visitors" value="530" />
          <CellGroupItem label="Likes" value="159" />
          <CellGroupItem label="Reviews" value={0} />
        </CellGroup>
      ))}
      <CellGroup direction="row" as="dl" style={{ width: 343 }}>
        <CellGroupItem
          label="Apply"
          value="12"
          badge={
            <Badge variant="success" size="sm">
              Up
            </Badge>
          }
        />
        <CellGroupItem
          label="Jobs open this week"
          value="48"
          badge={
            <Badge variant="success" size="sm">
              Up
            </Badge>
          }
        />
        <CellGroupItem
          label="Hired"
          value="2"
          badge={
            <Badge variant="neutral" size="sm">
              Much higher than last week
            </Badge>
          }
        />
      </CellGroup>
    </div>
  ),
}

/** `unframed` inside a Card, so the two borders do not double up. */
export const InsideCard: Story = {
  name: 'Inside Card',
  render: () => (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>Profile activity</CardTitle>
      </CardHeader>
      <CardContent>
        <CellGroup variant="unframed" direction="row" labelPosition="bottom" as="dl">
          <CellGroupItem label="Visitors" value="530" />
          <CellGroupItem label="Likes" value="159" />
          <CellGroupItem label="Reviews" value={0} />
        </CellGroup>
      </CardContent>
    </Card>
  ),
}

/** Controls that touch the group's edges, for the focus ring interaction test. */
export const FocusRing: Story = {
  name: 'Focus Ring',
  render: () => (
    <div style={{ display: 'grid', gap: 24, width: 360 }}>
      <CellGroup variant="unframed" direction="row">
        {['One', 'Two', 'Three', 'Four', 'Five'].map((name) => (
          <CellGroupItem key={name}>
            <Button variant="secondary" style={{ width: '100%' }}>
              {name}
            </Button>
          </CellGroupItem>
        ))}
      </CellGroup>
      <CellGroup variant="unframed">
        <CellGroupItem>
          <Button variant="secondary" style={{ width: '100%' }}>
            Stacked
          </Button>
        </CellGroupItem>
      </CellGroup>
      <CellGroup direction="row">
        <CellGroupItem>
          <Button variant="secondary" style={{ width: '100%' }}>
            Framed
          </Button>
        </CellGroupItem>
      </CellGroup>
    </div>
  ),
}
