import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { ConfirmDialog, type ConfirmDialogProps } from './ConfirmDialog'

type Overrides = Partial<Omit<ConfirmDialogProps, 'isOpen'>> & { initialOpen?: boolean }

const Controlled = ({ initialOpen = true, onOpenChange, ...overrides }: Overrides) => {
  const [isOpen, setIsOpen] = useState(initialOpen)
  return (
    <ConfirmDialog
      isOpen={isOpen}
      onOpenChange={(next) => {
        onOpenChange?.(next)
        setIsOpen(next)
      }}
      title="Delete project"
      onConfirm={() => {}}
      {...overrides}
    />
  )
}

function ExternallyControlled({
  handle,
  onOpenChange,
  ...props
}: Partial<ConfirmDialogProps> & {
  handle: { setOpen: (next: boolean) => void }
  onConfirm: () => void | Promise<void>
}) {
  const [isOpen, setIsOpen] = useState(true)
  handle.setOpen = setIsOpen
  return (
    <ConfirmDialog
      isOpen={isOpen}
      onOpenChange={(next) => {
        onOpenChange?.(next)
        setIsOpen(next)
      }}
      title="Delete project"
      errorMessage="Could not delete."
      {...props}
    />
  )
}

/** Mounts, unmounts and remounts a dialog; the first instance's `onConfirm` waits on `first`. */
function RemountHost({
  onOpenChange,
  first,
}: {
  onOpenChange: (next: boolean) => void
  first: Promise<void>
}) {
  const [instance, setInstance] = useState<number | null>(1)
  return (
    <>
      <button type="button" onClick={() => setInstance(null)}>
        Unmount
      </button>
      <button type="button" onClick={() => setInstance(2)}>
        Mount again
      </button>
      {instance !== null && (
        <ConfirmDialog
          key={instance}
          isOpen
          onOpenChange={onOpenChange}
          title="Delete project"
          onConfirm={() => (instance === 1 ? first : Promise.resolve())}
        />
      )}
    </>
  )
}

function WithOpener(props: Overrides) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)}>
        Open
      </button>
      <ConfirmDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title="Delete project"
        onConfirm={() => {}}
        {...props}
      />
    </>
  )
}

/** A promise the test settles by hand. */
function deferred() {
  let resolve!: () => void
  let reject!: (error: unknown) => void
  const promise = new Promise<void>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

describe('ConfirmDialog', () => {
  it('exposes the dialog frame by role + accessible name (from title)', () => {
    render(<Controlled />)
    expect(screen.getByRole('dialog', { name: 'Delete project' })).toBeInTheDocument()
  })

  it('renders the description as the accessible description', () => {
    render(<Controlled description="This cannot be undone." />)
    expect(screen.getByRole('dialog')).toHaveAccessibleDescription('This cannot be undone.')
  })

  it('does not render when isOpen is false', () => {
    render(<Controlled initialOpen={false} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  describe('labels', () => {
    it('uses OK and Cancel by default', () => {
      render(<Controlled />)
      expect(screen.getByRole('button', { name: 'OK' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
    })

    it('uses confirmLabel and cancelLabel when given', () => {
      render(<Controlled confirmLabel="Delete" cancelLabel="Keep" />)
      expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Keep' })).toBeInTheDocument()
    })
  })

  describe('variant', () => {
    it('renders the confirm button as primary by default', () => {
      render(<Controlled />)
      expect(screen.getByRole('button', { name: 'OK' })).toHaveClass('st-btn--primary')
    })

    it('renders the confirm button as destructive for variant="destructive"', () => {
      render(<Controlled variant="destructive" />)
      expect(screen.getByRole('button', { name: 'OK' })).toHaveClass('st-btn--destructive')
    })
  })

  describe('dev warning', () => {
    function withWarnSpy(run: () => void) {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      try {
        run()
        return warn.mock.calls.length
      } finally {
        warn.mockRestore()
      }
    }

    it('warns when a destructive dialog keeps the default OK label', () => {
      expect(withWarnSpy(() => render(<Controlled variant="destructive" />))).toBe(1)
    })

    it('does not warn when a destructive dialog names the action', () => {
      expect(
        withWarnSpy(() => render(<Controlled variant="destructive" confirmLabel="Delete" />)),
      ).toBe(0)
    })

    it('does not warn for a primary dialog with the default label', () => {
      expect(withWarnSpy(() => render(<Controlled />))).toBe(0)
    })
  })

  describe('cancel', () => {
    it('closes without running onConfirm', async () => {
      const onConfirm = vi.fn()
      const onOpenChange = vi.fn()
      const user = userEvent.setup()
      render(<Controlled onConfirm={onConfirm} onOpenChange={onOpenChange} />)
      await user.click(screen.getByRole('button', { name: 'Cancel' }))
      expect(onConfirm).not.toHaveBeenCalled()
      expect(onOpenChange).toHaveBeenCalledWith(false)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  describe('confirm with a synchronous onConfirm', () => {
    it('runs onConfirm once and closes', async () => {
      const onConfirm = vi.fn()
      const onOpenChange = vi.fn()
      const user = userEvent.setup()
      render(<Controlled onConfirm={onConfirm} onOpenChange={onOpenChange} />)
      await user.click(screen.getByRole('button', { name: 'OK' }))
      expect(onConfirm).toHaveBeenCalledTimes(1)
      await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  describe('confirm with an async onConfirm', () => {
    it('shows a spinner and blocks every other way out while pending', async () => {
      const { promise, resolve } = deferred()
      const user = userEvent.setup()
      render(<Controlled onConfirm={() => promise} />)
      await user.click(screen.getByRole('button', { name: 'OK' }))

      expect(document.querySelector('.st-dialog__action')).toHaveAttribute('aria-busy', 'true')
      expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
      expect(screen.getByRole('button', { name: 'Close' })).toBeDisabled()
      await user.keyboard('{Escape}')
      expect(screen.getByRole('dialog')).toBeInTheDocument()

      resolve()
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    })

    it('runs onConfirm once when the button is activated twice before a re-render', async () => {
      const { promise, resolve } = deferred()
      const onConfirm = vi.fn(() => promise)
      render(<Controlled onConfirm={onConfirm} />)
      const button = screen.getByRole('button', { name: 'OK' })
      // One act() batches the renders, so the second click reaches the handler
      // while the button is still enabled: only a guard in the handler stops it.
      act(() => {
        button.click()
        button.click()
      })
      expect(onConfirm).toHaveBeenCalledTimes(1)
      resolve()
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    })

    it('closes only after the promise resolves', async () => {
      const { promise, resolve } = deferred()
      const onOpenChange = vi.fn()
      const user = userEvent.setup()
      render(<Controlled onConfirm={() => promise} onOpenChange={onOpenChange} />)
      await user.click(screen.getByRole('button', { name: 'OK' }))
      expect(onOpenChange).not.toHaveBeenCalled()
      resolve()
      await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false))
    })

    it('stays open, calls onError and lets the user retry when it rejects', async () => {
      const failure = new Error('network down')
      const onError = vi.fn()
      const onConfirm = vi.fn().mockRejectedValueOnce(failure).mockResolvedValueOnce(undefined)
      const user = userEvent.setup()
      render(<Controlled onConfirm={onConfirm} onError={onError} />)

      await user.click(screen.getByRole('button', { name: 'OK' }))
      await waitFor(() => expect(onError).toHaveBeenCalledWith(failure))
      expect(screen.getByRole('dialog')).toBeInTheDocument()
      await waitFor(() => expect(screen.getByRole('button', { name: 'OK' })).toBeEnabled())
      expect(screen.getByRole('button', { name: 'Cancel' })).toBeEnabled()

      await user.click(screen.getByRole('button', { name: 'OK' }))
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
      expect(onConfirm).toHaveBeenCalledTimes(2)
    })

    describe('errorMessage', () => {
      const failing = () => Promise.reject(new Error('boom'))

      it('shows the message as an alert inside the dialog when onConfirm rejects', async () => {
        const user = userEvent.setup()
        render(
          <Controlled onConfirm={failing} onError={() => {}} errorMessage="Could not delete." />,
        )
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
        await user.click(screen.getByRole('button', { name: 'OK' }))
        const alert = await screen.findByRole('alert')
        expect(alert).toHaveTextContent('Could not delete.')
        expect(screen.getByRole('dialog')).toContainElement(alert)
      })

      it('shows nothing when no errorMessage is given', async () => {
        const user = userEvent.setup()
        render(<Controlled onConfirm={failing} onError={() => {}} />)
        await user.click(screen.getByRole('button', { name: 'OK' }))
        await waitFor(() => expect(screen.getByRole('button', { name: 'OK' })).toBeEnabled())
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
      })

      it('closes when the retry succeeds after a failure', async () => {
        const onConfirm = vi
          .fn()
          .mockRejectedValueOnce(new Error('boom'))
          .mockResolvedValueOnce(undefined)
        const user = userEvent.setup()
        render(
          <Controlled onConfirm={onConfirm} onError={() => {}} errorMessage="Could not delete." />,
        )
        await user.click(screen.getByRole('button', { name: 'OK' }))
        await screen.findByRole('alert')
        await user.click(screen.getByRole('button', { name: 'OK' }))
        await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
      })

      it('removes the message as soon as the retry starts', async () => {
        const { promise, resolve } = deferred()
        const onConfirm = vi
          .fn()
          .mockRejectedValueOnce(new Error('boom'))
          .mockReturnValueOnce(promise)
        const user = userEvent.setup()
        render(
          <Controlled onConfirm={onConfirm} onError={() => {}} errorMessage="Could not delete." />,
        )
        await user.click(screen.getByRole('button', { name: 'OK' }))
        await screen.findByRole('alert')
        await user.click(screen.getByRole('button', { name: 'OK' }))
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
        resolve()
        await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
      })

      it('does not show a stale message when the dialog is closed and opened again', async () => {
        const user = userEvent.setup()
        render(
          <WithOpener onConfirm={failing} onError={() => {}} errorMessage="Could not delete." />,
        )
        await user.click(screen.getByRole('button', { name: 'Open' }))
        await user.click(screen.getByRole('button', { name: 'OK' }))
        await screen.findByRole('alert')
        await user.click(screen.getByRole('button', { name: 'Cancel' }))
        await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
        await user.click(screen.getByRole('button', { name: 'Open' }))
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
      })
    })

    it('logs to console.error when it throws and no onError is given', async () => {
      const failure = new Error('boom')
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
      const user = userEvent.setup()
      try {
        render(
          <Controlled
            onConfirm={() => {
              throw failure
            }}
          />,
        )
        await user.click(screen.getByRole('button', { name: 'OK' }))
        await waitFor(() => expect(consoleError).toHaveBeenCalledWith(failure))
        expect(screen.getByRole('dialog')).toBeInTheDocument()
      } finally {
        consoleError.mockRestore()
      }
    })
  })

  describe('while pending and after a failure', () => {
    it('parks focus on the dialog frame while pending, so Tab has nowhere to leave to', async () => {
      const { promise, resolve } = deferred()
      const user = userEvent.setup()
      render(<Controlled onConfirm={() => promise} />)
      await user.click(screen.getByRole('button', { name: 'OK' }))
      expect(screen.getByRole('dialog')).toHaveFocus()
      resolve()
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    })

    it('puts focus back on Cancel after a failure, even when it was on the confirm button', async () => {
      const onConfirm = vi.fn().mockRejectedValue(new Error('boom'))
      const user = userEvent.setup()
      render(<WithOpener onConfirm={onConfirm} onError={() => {}} errorMessage="Failed." />)
      await user.tab()
      await user.keyboard('{Enter}')
      await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus())
      await user.tab()
      await user.tab()
      expect(screen.getByRole('button', { name: 'OK' })).toHaveFocus()
      await user.keyboard('{Enter}')
      await screen.findByRole('alert')
      await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus())
      expect(document.activeElement).not.toBe(document.body)
    })

    it('does not run the action again when Enter is pressed right after a failure', async () => {
      const onConfirm = vi.fn().mockRejectedValue(new Error('boom'))
      const user = userEvent.setup()
      render(<WithOpener onConfirm={onConfirm} onError={() => {}} />)
      await user.tab()
      await user.keyboard('{Enter}')
      await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus())
      await user.tab()
      await user.tab()
      await user.keyboard('{Enter}')
      await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus())
      expect(onConfirm).toHaveBeenCalledTimes(1)
      await user.keyboard('{Enter}')
      expect(onConfirm).toHaveBeenCalledTimes(1)
    })
  })

  describe('when the parent closes the dialog while onConfirm is pending', () => {
    // The parent flips `isOpen` from outside, as a route change would.
    function setup(onConfirm: () => Promise<void>, extra: Partial<ConfirmDialogProps> = {}) {
      const handle: { setOpen: (next: boolean) => void } = { setOpen: () => {} }
      const onOpenChange = vi.fn()
      render(
        <ExternallyControlled
          handle={handle}
          onOpenChange={onOpenChange}
          onConfirm={onConfirm}
          {...extra}
        />,
      )
      return {
        onOpenChange,
        close: () => act(() => handle.setOpen(false)),
        reopen: () => act(() => handle.setOpen(true)),
      }
    }

    async function startPending() {
      const user = userEvent.setup()
      await user.click(screen.getByRole('button', { name: 'OK' }))
      expect(document.querySelector('.st-dialog__action')).toHaveAttribute('aria-busy', 'true')
    }

    it('shows no spinner in the next opening and lets the user confirm again', async () => {
      const first = deferred()
      const second = deferred()
      const onConfirm = vi
        .fn()
        .mockReturnValueOnce(first.promise)
        .mockReturnValueOnce(second.promise)
      const { close, reopen } = setup(onConfirm)
      await startPending()
      close()
      reopen()
      const action = document.querySelector('.st-dialog__action')
      expect(action).not.toHaveAttribute('aria-busy', 'true')
      expect(screen.getByRole('button', { name: 'OK' })).toBeEnabled()
      await userEvent.setup().click(screen.getByRole('button', { name: 'OK' }))
      expect(onConfirm).toHaveBeenCalledTimes(2)
      second.resolve()
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    })

    it('does not close the next opening when the old run resolves', async () => {
      const first = deferred()
      const { close, reopen, onOpenChange } = setup(() => first.promise)
      await startPending()
      close()
      reopen()
      onOpenChange.mockClear()
      await act(async () => {
        first.resolve()
        await first.promise
      })
      expect(onOpenChange).not.toHaveBeenCalled()
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('shows no alert and calls no onError in the next opening when the old run rejects', async () => {
      const first = deferred()
      const onError = vi.fn()
      const { close, reopen } = setup(() => first.promise, { onError })
      await startPending()
      close()
      reopen()
      await act(async () => {
        first.reject(new Error('late'))
        await first.promise.catch(() => {})
      })
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
      expect(onError).not.toHaveBeenCalled()
      expect(screen.getByRole('button', { name: 'OK' })).toBeEnabled()
    })
  })

  describe('when the old run ends after the dialog was reopened', () => {
    it('keeps the spinner of the new run when the old run ends first', async () => {
      const first = deferred()
      const second = deferred()
      const onConfirm = vi
        .fn()
        .mockReturnValueOnce(first.promise)
        .mockReturnValueOnce(second.promise)
      const handle: { setOpen: (next: boolean) => void } = { setOpen: () => {} }
      render(<ExternallyControlled handle={handle} onConfirm={onConfirm} />)
      const user = userEvent.setup()
      await user.click(screen.getByRole('button', { name: 'OK' }))
      act(() => handle.setOpen(false))
      act(() => handle.setOpen(true))
      await user.click(screen.getByRole('button', { name: 'OK' }))
      const action = () => document.querySelector('.st-dialog__action')
      expect(action()).toHaveAttribute('aria-busy', 'true')
      await act(async () => {
        first.resolve()
        await first.promise
      })
      expect(action()).toHaveAttribute('aria-busy', 'true')
      await user.click(action() as Element)
      expect(onConfirm).toHaveBeenCalledTimes(2)
      second.resolve()
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    })

    it('does not close a new instance when the old, unmounted one resolves', async () => {
      const first = deferred()
      const onOpenChange = vi.fn()
      render(<RemountHost onOpenChange={onOpenChange} first={first.promise} />)
      const user = userEvent.setup()
      await user.click(screen.getByRole('button', { name: 'OK' }))
      act(() => screen.getByRole('button', { name: 'Unmount', hidden: true }).click())
      act(() => screen.getByRole('button', { name: 'Mount again', hidden: true }).click())
      await act(async () => {
        first.resolve()
        await first.promise
      })
      expect(onOpenChange).not.toHaveBeenCalled()
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })
  })

  describe('focus', () => {
    async function openWithKeyboard(props: Overrides = {}) {
      const user = userEvent.setup()
      render(<WithOpener {...props} />)
      await user.tab()
      await user.keyboard('{Enter}')
      await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus())
      return user
    }

    it('starts on Cancel, not on the confirm button', async () => {
      await openWithKeyboard()
    })

    it('starts on Cancel for a destructive dialog too', async () => {
      await openWithKeyboard({ variant: 'destructive' })
    })

    it('does not confirm when Enter is pressed right after opening', async () => {
      const onConfirm = vi.fn()
      const user = await openWithKeyboard({ onConfirm })
      await user.keyboard('{Enter}')
      expect(onConfirm).not.toHaveBeenCalled()
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    })

    it('keeps Tab inside the dialog and wraps from the last control to the first', async () => {
      const user = await openWithKeyboard()
      await user.tab()
      expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
      await user.tab()
      expect(screen.getByRole('button', { name: 'OK' })).toHaveFocus()
      await user.tab()
      expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus()
    })

    it('returns focus to the opener after Cancel', async () => {
      const user = await openWithKeyboard()
      await user.keyboard('{Enter}')
      await waitFor(() => expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus())
    })

    it('returns focus to the opener after Escape', async () => {
      const user = await openWithKeyboard()
      await user.keyboard('{Escape}')
      await waitFor(() => expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus())
    })

    it('returns focus to the opener after a confirmed async action', async () => {
      const { promise, resolve } = deferred()
      const user = await openWithKeyboard({ onConfirm: () => promise })
      await user.tab()
      await user.tab()
      expect(screen.getByRole('button', { name: 'OK' })).toHaveFocus()
      await user.keyboard('{Enter}')
      resolve()
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
      await waitFor(() => expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus())
    })
  })
})
