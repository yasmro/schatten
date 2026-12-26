import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CardContent } from '../Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../Table'
import { Text } from '../Text'
import { Code } from './Code'

/**
 * An inline word in a monospace face, with a faint background and border.
 * It takes its colour from the text around it. It is not a code block.
 */
const meta: Meta<typeof Code> = {
  title: 'Components/lv1/Code',
  component: Code,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      description: 'The word or short expression shown in a monospace face.',
      control: 'text',
      table: { type: { summary: 'ReactNode' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof Code>

export const Playground: Story = {
  name: 'Playground',
  args: {
    children: 'ThemeProvider',
  },
}

/** Many words in one Japanese paragraph. */
export const InText: Story = {
  name: 'In Text',
  render: () => (
    <Text className="max-w-xl">
      <Code>Provider</Code> で、アプリケーションの最上位を囲む。テーマは <Code>data-theme</Code>{' '}
      属性で切り替え、<Code>--color-theme-500</Code> などの変数は <Code>themes.css</Code>{' '}
      が上書きする。<Code>light</Code> と <Code>dark</Code> は <Code>.dark</Code> クラスで指定し、
      <Code>useTheme()</Code> の戻り値は <Code>{'{ mode, special }'}</Code> になる。
      <Code>!==</Code> や <Code>=&gt;</Code> は、1文字ずつ表示する。
    </Text>
  ),
}

/** The colour, fill and border follow the surrounding text. */
export const TextColors: Story = {
  name: 'Text Colors',
  render: () => (
    <div className="flex flex-col gap-3">
      <Text>
        default: <Code>aria-invalid</Code>
      </Text>
      <Text color="muted">
        muted: <Code>aria-invalid</Code>
      </Text>
      <Text color="error">
        error: <Code>name</Code> は必須です。
      </Text>
      <Text color="success">
        success: <Code>config.yml</Code> を保存しました。
      </Text>
      <Text>
        <a href="#code" className="underline">
          リンクの中の <Code>ThemeProvider</Code> の説明を読む
        </a>
      </Text>
    </div>
  ),
}

/** The size follows the heading it sits in. */
export const Headings: Story = {
  name: 'Headings',
  render: () => (
    <div className="flex flex-col gap-3">
      {(['sm', 'md', 'lg', 'xl', '2xl'] as const).map((size) => (
        <Text key={size} variant="heading" size={size} as="h3">
          <Code>Code</Code> の見出し {size}
        </Text>
      ))}
      <Text family="serif">
        serif の本文に <Code>Provider</Code> を混ぜる。
      </Text>
    </div>
  ),
}

/** On a card and on a solid surface, and in a list. */
export const Surfaces: Story = {
  name: 'Surfaces',
  render: () => (
    <div className="flex w-96 flex-col gap-3">
      <Card>
        <CardContent>
          <Text>
            Card の上の <Code>variant="plain"</Code>
          </Text>
        </CardContent>
      </Card>
      <div className="bg-solid p-4 text-solid-foreground">
        <Text color="inherit">
          solid の面の上の <Code>solid</Code>
        </Text>
      </div>
      <ul className="list-disc pl-5">
        <li>
          <Text as="span">
            <Code>ref</Code> と <Code>className</Code> を渡せる
          </Text>
        </li>
        <li>
          <Text as="span">
            <Code>size</Code> はない
          </Text>
        </li>
      </ul>
    </div>
  ),
}

/** At 320px: a long word wraps with the border on both parts, and in a table. */
export const Narrow: Story = {
  name: 'Narrow',
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <Text>
        パスは <Code>@yasmro/schatten/components/lv1/VeryLongComponentName</Code> で、変数は{' '}
        <Code>--color-foreground-muted-and-more</Code> です。
      </Text>
      <Table size="sm">
        <TableHeader>
          <TableRow>
            <TableHead>prop</TableHead>
            <TableHead>型</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              <Code>onValueChange</Code>
            </TableCell>
            <TableCell>
              <Code>(value: string[]) =&gt; void</Code>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
}
