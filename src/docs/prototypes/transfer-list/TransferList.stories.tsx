import type { Meta, StoryObj } from '@storybook/react-vite'
import { createAgent } from '@ui-sdk/react/agent'
import { useMemo, useState } from 'react'
import { Button } from '../../../components/lv1/Button'
import { Text } from '../../../components/lv1/Text'
import { TransferList } from './TransferList'

const MEMBERS = [
  { id: 'aiko', label: 'Aiko Tanaka' },
  { id: 'ben', label: 'Ben Carter' },
  { id: 'chloe', label: 'Chloé Martin' },
  { id: 'daiki', label: 'Daiki Sato' },
  { id: 'elena', label: 'Elena Rossi' },
  { id: 'farid', label: 'Farid Haddad', disabled: true },
  { id: 'grace', label: 'Grace Kim' },
]

const meta = {
  title: 'Components/Prototypes/UI SDK Transfer List',
  component: TransferList,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof TransferList>
export default meta
type Story = StoryObj<typeof meta>

function Controlled({ initial = ['aiko', 'ben'] }: { initial?: string[] }) {
  const [value, setValue] = useState(initial)
  return (
    <div className="flex flex-col gap-4" style={{ maxWidth: '40rem' }}>
      <TransferList
        label="Project members"
        items={MEMBERS}
        value={value}
        onValueChange={(next) => setValue(next)}
      />
      <Text size="sm" color="muted" data-testid="parent-value">
        Parent state: {value.join(', ') || '(none)'}
      </Text>
    </div>
  )
}

export const Playground: Story = {
  args: { label: 'Project members', items: MEMBERS, value: ['aiko', 'ben'] },
  render: () => <Controlled />,
}

export const EmptyAssigned: Story = {
  name: 'Empty assigned list',
  args: { label: 'Project members', items: MEMBERS, value: [] },
  render: () => <Controlled initial={[]} />,
}

/** Drives the component through `createAgent` (snapshot → act), as an AI agent would. */
function AgentDemo() {
  const [value, setValue] = useState<string[]>(['aiko'])
  const [log, setLog] = useState<string[]>([])
  const agent = useMemo(() => createAgent(), [])
  const run = async (action: 'assign' | 'unassign', ids: string[]) => {
    const result = await agent.act({
      steps: [{ ref: 'Project members', action, args: [ids] }],
    })
    setLog((l) => [`${action}(${ids.join(',')}) → ok=${result.ok}`, ...l])
  }
  return (
    <div className="flex flex-col gap-4" style={{ maxWidth: '40rem' }}>
      <TransferList
        label="Project members"
        items={MEMBERS}
        value={value}
        onValueChange={(next, details) => {
          setLog((l) => [`onValueChange source=${details.source} reason=${details.reason}`, ...l])
          setValue(next)
        }}
      />
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => run('assign', ['chloe', 'daiki'])}>
          Agent: assign Chloé + Daiki
        </Button>
        <Button size="sm" variant="secondary" onClick={() => run('unassign', ['aiko'])}>
          Agent: unassign Aiko
        </Button>
      </div>
      <pre className="st-text" style={{ fontSize: '0.75rem' }}>
        {log.join('\n') || '(no events yet)'}
      </pre>
    </div>
  )
}

export const AgentDriven: Story = {
  name: 'Agent driven (createAgent)',
  args: { label: 'Project members', items: MEMBERS, value: ['aiko'] },
  render: () => <AgentDemo />,
}
