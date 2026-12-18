import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button } from '../../lv1/Button'
import { ConfirmDialog, type ConfirmDialogProps } from './ConfirmDialog'

/**
 * The confirmation pattern in one component. Open state is controlled, like
 * `Dialog`; any button can open it.
 *
 * ```tsx
 * <ConfirmDialog
 *   isOpen={isOpen}
 *   onOpenChange={setIsOpen}
 *   title="Delete project?"
 *   description="This cannot be undone."
 *   confirmLabel="Delete project"
 *   variant="destructive"
 *   onConfirm={() => deleteProject(id)}
 * />
 * ```
 *
 * What it decides for you: focus starts on Cancel, a returned promise drives
 * the spinner and the close, and a rejection keeps the dialog open.
 */
const meta: Meta<typeof ConfirmDialog> = {
  title: 'Components/lv2/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    isOpen: {
      description: 'Controlled open state.',
      control: 'boolean',
      table: { type: { summary: 'boolean' } },
    },
    onOpenChange: {
      description:
        'Called when the dialog should open or close, including `false` after `onConfirm` finishes.',
      control: false,
      table: { type: { summary: '(isOpen: boolean) => void' } },
    },
    title: {
      description: 'Dialog heading. It is the accessible name of the dialog.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    description: {
      description: 'Supporting text below the title.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    confirmLabel: {
      description: 'Text of the confirm button.',
      control: 'text',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'OK' } },
    },
    cancelLabel: {
      description: 'Text of the cancel button.',
      control: 'text',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'Cancel' } },
    },
    variant: {
      description: 'Role of the confirm button: `destructive` for delete / remove.',
      control: 'select',
      options: ['primary', 'destructive'],
      table: {
        type: { summary: '"primary" | "destructive"' },
        defaultValue: { summary: 'primary' },
      },
    },
    onConfirm: {
      description:
        'Runs on confirm. The dialog closes when it returns or its promise resolves; a throw or rejection keeps it open.',
      control: false,
      table: { type: { summary: '() => void | Promise<void>' } },
    },
    errorMessage: {
      description:
        'Shown inside the dialog as an alert when `onConfirm` fails; cleared on retry, success or close.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    onError: {
      description: 'Called with the error when `onConfirm` throws or rejects.',
      control: false,
      table: { type: { summary: '(error: unknown) => void' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof ConfirmDialog>

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** Closed by default so the Docs page does not stack every dialog. */
function Demo({
  openLabel = 'Open dialog',
  ...props
}: Omit<ConfirmDialogProps, 'isOpen' | 'onOpenChange'> & { openLabel?: string }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>{openLabel}</Button>
      <ConfirmDialog {...props} isOpen={isOpen} onOpenChange={setIsOpen} />
    </>
  )
}

/** Interactive single instance — always the first export (storybook-guideline.md). */
export const Playground: Story = {
  name: 'Playground',
  args: {
    title: 'Delete project?',
    description: 'This cannot be undone.',
    confirmLabel: 'Delete project',
    cancelLabel: 'Cancel',
    variant: 'destructive',
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
        <ConfirmDialog {...args} isOpen={isOpen} onOpenChange={setIsOpen} onConfirm={() => {}} />
      </>
    )
  },
}

/** An ordinary confirmation. Focus starts on Cancel. */
export const Primary: Story = {
  name: 'Primary',
  render: () => (
    <Demo
      title="Publish changes?"
      description="Everyone with the link will see the new version."
      confirmLabel="Publish"
      onConfirm={() => {}}
    />
  ),
}

/** `variant="destructive"` for delete / remove. */
export const Destructive: Story = {
  name: 'Destructive',
  render: () => (
    <Demo
      title="Delete project?"
      description="All files in this project will be removed. This cannot be undone."
      confirmLabel="Delete project"
      variant="destructive"
      onConfirm={() => {}}
    />
  ),
}

/** A promise from `onConfirm` shows the spinner, blocks dismissal, then closes. */
export const Async: Story = {
  name: 'Async',
  render: () => (
    <Demo
      title="Delete project?"
      description="The request takes about two seconds."
      confirmLabel="Delete project"
      variant="destructive"
      onConfirm={() => wait(2000)}
    />
  ),
}

/**
 * A rejection keeps the dialog open, shows `errorMessage` inside it as an alert and
 * calls `onError`, so the user can retry.
 */
export const AsyncError: Story = {
  name: 'Async (fails)',
  render: () => {
    const [message, setMessage] = useState<string>()
    return (
      <div className="flex flex-col items-center gap-3">
        <Demo
          title="Delete project?"
          description="This request always fails, so the dialog stays open."
          confirmLabel="Delete project"
          variant="destructive"
          onConfirm={async () => {
            await wait(800)
            throw new Error('Network down')
          }}
          errorMessage="Could not delete the project. Check your connection and try again."
          onError={(error) => setMessage(error instanceof Error ? error.message : 'Failed')}
        />
        {message && <p role="status">{`Last error: ${message}`}</p>}
      </div>
    )
  },
}
