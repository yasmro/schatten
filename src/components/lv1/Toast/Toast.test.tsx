import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { toast as sonnerToast } from 'sonner'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { dismissAll, toast } from './Toast'
import { Toaster } from './Toaster'

// Sonner keeps a module-global store; clear it between tests so toasts from one
// test don't leak into the next. Each test also queries by a unique title and
// scopes structural assertions to the toast containing it, so any not-yet-
// removed leftover can't cross-contaminate.
afterEach(() => {
  dismissAll()
  cleanup()
})

/** Find the `.st-toast` element that contains the given (unique) title text. */
async function toastByTitle(title: string) {
  const node = await screen.findByText(title)
  const el = node.closest('.st-toast')
  expect(el).not.toBeNull()
  return el as HTMLElement
}

describe('toast()', () => {
  it('returns a handle with an id', () => {
    render(<Toaster />)
    const handle = toast({ title: 'handle-id' })
    expect(handle.id).toBeDefined()
  })

  it('issues unique ids for each call', () => {
    render(<Toaster />)
    const a = toast({ title: 'uniq-a' })
    const b = toast({ title: 'uniq-b' })
    expect(a.id).not.toBe(b.id)
  })

  it('renders title and description for an open toast', async () => {
    render(<Toaster />)
    toast({ title: 'render-title', description: 'render-desc', variant: 'success' })
    expect(await screen.findByText('render-title')).toBeInTheDocument()
    expect(screen.getByText('render-desc')).toBeInTheDocument()
  })

  it('renders an accessible close button labeled "Close" by default', async () => {
    render(<Toaster />)
    toast({ title: 'has-close' })
    const el = await toastByTitle('has-close')
    expect(within(el).getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('labels the close button with closeLabel', async () => {
    render(<Toaster />)
    toast({ title: 'ja-close', closeLabel: '閉じる' })
    const el = await toastByTitle('ja-close')
    expect(within(el).getByRole('button', { name: '閉じる' })).toBeInTheDocument()
  })

  it('falls back to "Close" when closeLabel is empty', async () => {
    render(<Toaster />)
    toast({ title: 'empty-close', closeLabel: '' })
    const el = await toastByTitle('empty-close')
    expect(within(el).getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('keeps closeLabel through update()', async () => {
    render(<Toaster />)
    const handle = toast({ title: 'update-close', closeLabel: '閉じる' })
    await screen.findByText('update-close')
    handle.update({ title: 'update-close-done' })
    const el = await toastByTitle('update-close-done')
    expect(within(el).getByRole('button', { name: '閉じる' })).toBeInTheDocument()
  })
})

describe('class API', () => {
  it('emits the canonical st-toast modifier chain on the toast li', async () => {
    render(<Toaster />)
    toast({ title: 'chain-toast', variant: 'error', appearance: 'solid' })
    const li = await toastByTitle('chain-toast')
    expect(li).toHaveClass('st-toast', 'st-toast--error', 'st-toast--solid')
  })

  it('uses the subtle appearance by default', async () => {
    render(<Toaster />)
    toast({ title: 'default-shape', variant: 'success' })
    const li = await toastByTitle('default-shape')
    expect(li).toHaveClass('st-toast--success', 'st-toast--subtle')
    expect(li).not.toHaveClass('st-toast--solid')
  })

  it('names the sub-element slots with st-toast__* classes', async () => {
    render(<Toaster />)
    toast({ title: 'slots-title', description: 'slots-desc' })
    const li = await toastByTitle('slots-title')
    expect(li.querySelector('.st-toast__title')).not.toBeNull()
    expect(li.querySelector('.st-toast__description')).not.toBeNull()
    expect(li.querySelector('.st-toast__icon')).not.toBeNull()
  })
})

describe('action', () => {
  it('renders an action button that fires the provided callback', async () => {
    const onAction = vi.fn()
    const user = userEvent.setup()
    render(<Toaster />)
    toast({ title: 'act-fire', action: { label: 'Undo', onClick: onAction } })
    await screen.findByText('act-fire')
    await user.click(screen.getByRole('button', { name: 'Undo' }))
    expect(onAction).toHaveBeenCalledOnce()
  })

  it('hides the close button when an action is provided', async () => {
    render(<Toaster />)
    toast({ title: 'act-no-close', action: { label: 'Undo', onClick: () => {} } })
    await screen.findByText('act-no-close')
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument()
  })

  it('dismisses the toast when the close button is clicked', async () => {
    // Regression: the id passed to ToastBody must match the toast's stored id,
    // otherwise dismiss(id) silently no-ops (the id-clobber bug, #318).
    const user = userEvent.setup()
    render(<Toaster />)
    toast({ title: 'close-dismiss' })
    await screen.findByText('close-dismiss')
    await user.click(screen.getByRole('button', { name: /close/i }))
    await waitFor(() => expect(screen.queryByText('close-dismiss')).not.toBeInTheDocument())
  })

  it('dismisses the toast when the action button is clicked', async () => {
    const user = userEvent.setup()
    render(<Toaster />)
    toast({ title: 'action-dismiss', action: { label: 'Undo', onClick: () => {} } })
    await screen.findByText('action-dismiss')
    await user.click(screen.getByRole('button', { name: 'Undo' }))
    await waitFor(() => expect(screen.queryByText('action-dismiss')).not.toBeInTheDocument())
  })

  it('applies altText as aria-label when the label is not a string', async () => {
    render(<Toaster />)
    toast({
      title: 'act-alt',
      action: {
        label: <span data-testid="icon-label">★</span>,
        altText: 'Open',
        onClick: () => {},
      },
    })
    await screen.findByText('act-alt')
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument()
  })
})

describe('handle.update()', () => {
  it('changes the appearance mid-life and the toast re-renders', async () => {
    render(<Toaster />)
    const handle = toast({ title: 'upd-shape', variant: 'success', appearance: 'subtle' })
    let li = await toastByTitle('upd-shape')
    expect(li).toHaveClass('st-toast--subtle')

    handle.update({ appearance: 'solid' })
    await waitFor(() => {
      li = document.querySelector('.st-toast') as HTMLElement
      expect(li).toHaveClass('st-toast--solid')
    })
    expect(li).not.toHaveClass('st-toast--subtle')
  })
})

describe('toast.loading()', () => {
  it('renders a spinner and no close button (loading state)', async () => {
    render(<Toaster />)
    toast.loading({ title: 'loading-toast' })
    const li = await toastByTitle('loading-toast')
    // Loading is conveyed by the rendered <Spinner> in the icon slot.
    expect(li.querySelector('.st-spinner')).not.toBeNull()
    expect(li.querySelector('.st-toast__icon')).not.toBeNull()
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument()
  })
})

describe('toast.promise()', () => {
  it('transitions a resolving promise from loading to success', async () => {
    render(<Toaster />)
    toast.promise(Promise.resolve({ name: 'Ada' }), {
      loading: 'promise-loading',
      success: (data) => ({ title: `welcome ${data.name}`, variant: 'success' }),
      error: 'promise-error',
    })
    expect(await screen.findByText('promise-loading')).toBeInTheDocument()
    expect(await screen.findByText('welcome Ada')).toBeInTheDocument()
  })

  it('transitions a rejecting promise to the error toast', async () => {
    render(<Toaster />)
    toast.promise(Promise.reject(new Error('boom')), {
      loading: 'promise-loading-2',
      success: 'promise-success-2',
      error: 'promise-failed',
    })
    expect(await screen.findByText('promise-failed')).toBeInTheDocument()
  })
})

describe('Toaster', () => {
  it('renders the Sonner viewport region once a toast is fired', async () => {
    render(<Toaster position="top-right" />)
    toast({ title: 'viewport-probe' })
    await screen.findByText('viewport-probe')
    expect(document.querySelector('[data-sonner-toaster]')).not.toBeNull()
  })
})

describe('auto-dismiss', () => {
  const DURATION = 300
  const wait = (ms: number) => act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)))
  const waitUntilGone = (title: string) =>
    waitFor(() => expect(screen.queryByText(title)).not.toBeInTheDocument(), { timeout: 2000 })

  // "Still there" is asserted on the dismiss call, not on the DOM: React holds
  // the removal until `act()` returns, so a DOM assertion right after `wait()`
  // passes even when the timer has fired.
  const spyOnDismiss = () => vi.spyOn(sonnerToast, 'dismiss')

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('dismisses the toast once its duration has elapsed', async () => {
    render(<Toaster />)
    toast({ title: 'auto-basic', duration: DURATION })
    await screen.findByText('auto-basic')
    await waitUntilGone('auto-basic')
  })

  it('leaves Sonner with no timer of its own', () => {
    const spy = vi.spyOn(sonnerToast, 'custom')
    toast({ title: 'auto-infinite', duration: DURATION })
    expect(spy).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({ duration: Number.POSITIVE_INFINITY }),
    )
  })

  describe('while focus is inside the viewport', () => {
    it('keeps the toast past its duration', async () => {
      const dismissSpy = spyOnDismiss()
      render(<Toaster />)
      toast({ title: 'auto-focus', duration: DURATION })
      const el = await toastByTitle('auto-focus')
      act(() => within(el).getByRole('button', { name: 'Close' }).focus())
      await wait(DURATION * 3)
      expect(dismissSpy).not.toHaveBeenCalled()
    })

    it('dismisses the toast after focus leaves', async () => {
      render(<Toaster />)
      toast({ title: 'auto-blur', duration: DURATION })
      const close = within(await toastByTitle('auto-blur')).getByRole('button', { name: 'Close' })
      act(() => close.focus())
      await wait(DURATION * 2)
      act(() => close.blur())
      await waitUntilGone('auto-blur')
    })

    it('keeps the other toasts in the same viewport', async () => {
      const dismissSpy = spyOnDismiss()
      render(<Toaster />)
      toast({ title: 'auto-holder', duration: DURATION })
      toast({ title: 'auto-sibling', duration: DURATION })
      const el = await toastByTitle('auto-holder')
      await screen.findByText('auto-sibling')
      act(() => within(el).getByRole('button', { name: 'Close' }).focus())
      await wait(DURATION * 3)
      expect(dismissSpy).not.toHaveBeenCalled()
    })
  })

  describe('with two Toasters mounted', () => {
    // Both Toasters render every toast, and each copy runs its own timer.
    // (`:hover` is not testable here: jsdom never matches it.)
    const closeButtonOfFirstCopy = async (title: string) => {
      await waitFor(() => expect(screen.getAllByText(title)).toHaveLength(2))
      const [first] = screen.getAllByText(title)
      return within(first.closest('[data-sonner-toast]') as HTMLElement).getByRole('button', {
        name: 'Close',
      })
    }

    it('keeps the toast in both viewports while focus is in only one of them', async () => {
      const dismissSpy = spyOnDismiss()
      render(
        <>
          <Toaster />
          <Toaster />
        </>,
      )
      toast({ title: 'auto-twin', duration: DURATION })
      const close = await closeButtonOfFirstCopy('auto-twin')
      act(() => close.focus())
      await wait(DURATION * 3)
      expect(dismissSpy).not.toHaveBeenCalled()
      expect(screen.getAllByText('auto-twin')).toHaveLength(2)
    })

    it('keeps the toast while focus is in a Toaster at another position', async () => {
      const dismissSpy = spyOnDismiss()
      render(
        <>
          <Toaster position="top-right" />
          <Toaster position="bottom-left" />
        </>,
      )
      toast({ title: 'auto-position', duration: DURATION })
      const close = await closeButtonOfFirstCopy('auto-position')
      act(() => close.focus())
      await wait(DURATION * 3)
      expect(dismissSpy).not.toHaveBeenCalled()
    })

    it('dismisses the toast from both viewports after focus leaves', async () => {
      render(
        <>
          <Toaster />
          <Toaster />
        </>,
      )
      toast({ title: 'auto-twin-blur', duration: DURATION })
      const close = await closeButtonOfFirstCopy('auto-twin-blur')
      act(() => close.focus())
      await wait(DURATION * 2)
      act(() => close.blur())
      await waitUntilGone('auto-twin-blur')
    })

    it('still dismisses the toast in the Toaster left after the other unmounts', async () => {
      const { rerender } = render(
        <>
          <Toaster />
          <Toaster />
        </>,
      )
      toast({ title: 'auto-unmount', duration: DURATION })
      await waitFor(() => expect(screen.getAllByText('auto-unmount')).toHaveLength(2))
      // Focus goes to the copy in the Toaster that is about to unmount.
      const [, second] = screen.getAllByText('auto-unmount')
      const close = within(second.closest('[data-sonner-toast]') as HTMLElement).getByRole(
        'button',
        { name: 'Close' },
      )
      act(() => close.focus())
      rerender(<Toaster />)
      await waitUntilGone('auto-unmount')
    })
  })

  describe('when the Toaster is inside a shadow root', () => {
    it('keeps the toast past its duration while focus is inside', async () => {
      const host = document.body.appendChild(document.createElement('div'))
      const container = host
        .attachShadow({ mode: 'open' })
        .appendChild(document.createElement('div'))
      const dismissSpy = spyOnDismiss()
      const { unmount } = render(<Toaster />, { container })
      try {
        toast({ title: 'auto-shadow', duration: DURATION })
        const close = await waitFor(() => within(container).getByRole('button', { name: 'Close' }))
        act(() => close.focus())
        expect(document.activeElement).toBe(host)
        await wait(DURATION * 3)
        expect(dismissSpy).not.toHaveBeenCalled()
      } finally {
        unmount()
        host.remove()
      }
    })
  })

  describe('while the document is hidden', () => {
    it('keeps the toast past its duration', async () => {
      vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
      const dismissSpy = spyOnDismiss()
      render(<Toaster />)
      toast({ title: 'auto-hidden', duration: DURATION })
      await screen.findByText('auto-hidden')
      await wait(DURATION * 3)
      expect(dismissSpy).not.toHaveBeenCalled()
    })
  })

  describe('<Toaster duration>', () => {
    const LONG = 60_000

    it('dismisses a toast without its own duration after the Toaster duration', async () => {
      render(<Toaster duration={DURATION} />)
      toast({ title: 'auto-toaster' })
      await screen.findByText('auto-toaster')
      await waitUntilGone('auto-toaster')
    })

    it('prefers a shorter per-toast duration', async () => {
      render(<Toaster duration={LONG} />)
      toast({ title: 'auto-toaster-shorter', duration: DURATION })
      await screen.findByText('auto-toaster-shorter')
      await waitUntilGone('auto-toaster-shorter')
    })

    it('prefers a longer per-toast duration', async () => {
      const dismissSpy = spyOnDismiss()
      render(<Toaster duration={DURATION} />)
      toast({ title: 'auto-toaster-longer', duration: LONG })
      await screen.findByText('auto-toaster-longer')
      await wait(DURATION * 3)
      expect(dismissSpy).not.toHaveBeenCalled()
    })

    it('does not time out a loading toast', async () => {
      const dismissSpy = spyOnDismiss()
      render(<Toaster duration={DURATION} />)
      toast.loading({ title: 'auto-toaster-loading' })
      await screen.findByText('auto-toaster-loading')
      await wait(DURATION * 3)
      expect(dismissSpy).not.toHaveBeenCalled()
    })

    it('applies once update() resolves a loading toast', async () => {
      render(<Toaster duration={DURATION} />)
      const handle = toast.loading({ title: 'auto-toaster-pending' })
      await screen.findByText('auto-toaster-pending')
      handle.update({ title: 'auto-toaster-done' })
      await screen.findByText('auto-toaster-done')
      await waitUntilGone('auto-toaster-done')
    })
  })

  describe('loading', () => {
    it('starts the timer when update() resolves a loading toast', async () => {
      render(<Toaster />)
      const handle = toast.loading({ title: 'auto-loading' })
      await screen.findByText('auto-loading')
      handle.update({ title: 'auto-loaded', duration: DURATION })
      await screen.findByText('auto-loaded')
      await waitUntilGone('auto-loaded')
    })

    it('honours an explicit duration on the loading toast', async () => {
      render(<Toaster />)
      toast.loading({ title: 'auto-loading-timed', duration: DURATION })
      await screen.findByText('auto-loading-timed')
      await waitUntilGone('auto-loading-timed')
    })
  })
})

describe('remaining-time bar', () => {
  const remainingOf = (el: HTMLElement) =>
    Number(
      el
        .querySelector<HTMLElement>('.st-toast__timer')
        ?.style.getPropertyValue('--schatten-toast-timer-remaining'),
    )

  it('renders a bar hidden from assistive technology on an auto-dismissing toast', async () => {
    render(<Toaster />)
    toast({ title: 'bar-default' })
    const el = await toastByTitle('bar-default')
    expect(el.querySelector('.st-toast__timer')).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders no bar when duration is Infinity', async () => {
    render(<Toaster />)
    toast({ title: 'bar-infinite', duration: Number.POSITIVE_INFINITY })
    const el = await toastByTitle('bar-infinite')
    expect(el.querySelector('.st-toast__timer')).toBeNull()
  })

  it('renders no bar on a loading toast', async () => {
    render(<Toaster />)
    toast.loading({ title: 'bar-loading' })
    const el = await toastByTitle('bar-loading')
    expect(el.querySelector('.st-toast__timer')).toBeNull()
  })

  it('renders the bar once update() resolves a loading toast', async () => {
    render(<Toaster />)
    const handle = toast.loading({ title: 'bar-pending' })
    await screen.findByText('bar-pending')
    handle.update({ title: 'bar-resolved' })
    const el = await toastByTitle('bar-resolved')
    expect(el.querySelector('.st-toast__timer')).not.toBeNull()
  })

  it('renders no bar when <Toaster showTimer={false}>', async () => {
    render(<Toaster showTimer={false} />)
    toast({ title: 'bar-off' })
    const el = await toastByTitle('bar-off')
    expect(el.querySelector('.st-toast__timer')).toBeNull()
  })

  it('shrinks as the timer runs', async () => {
    render(<Toaster />)
    toast({ title: 'bar-shrink', duration: 3000 })
    const el = await toastByTitle('bar-shrink')
    await waitFor(() => expect(remainingOf(el)).toBeLessThan(0.95))
    expect(remainingOf(el)).toBeGreaterThan(0)
  })

  it('never draws the bar past empty when the duration is negative', async () => {
    render(<Toaster />)
    toast({ title: 'bar-negative', duration: -1 })
    const el = await toastByTitle('bar-negative')
    const bar = el.querySelector<HTMLElement>('.st-toast__timer')
    const written = () => bar?.style.getPropertyValue('--schatten-toast-timer-remaining')
    await waitFor(() => expect(written()).toBe('0'))
  })

  it('draws the paused remaining time when showTimer is turned on while paused', async () => {
    const { rerender } = render(<Toaster />)
    toast({ title: 'bar-late', duration: 3000 })
    const el = await toastByTitle('bar-late')
    await waitFor(() => expect(remainingOf(el)).toBeLessThan(0.9))
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
    try {
      rerender(<Toaster showTimer={false} />)
      await waitFor(() => expect(el.querySelector('.st-toast__timer')).toBeNull())
      rerender(<Toaster showTimer />)
      await waitFor(() => {
        expect(remainingOf(el)).toBeGreaterThan(0)
        expect(remainingOf(el)).toBeLessThan(0.9)
      })
    } finally {
      hidden.mockRestore()
    }
  })

  it('returns to full when update() restarts the timer', async () => {
    render(<Toaster />)
    const handle = toast({ title: 'bar-restart', duration: 3000 })
    const el = await toastByTitle('bar-restart')
    await waitFor(() => expect(remainingOf(el)).toBeLessThan(0.9))
    handle.update({ title: 'bar-restarted', duration: 600_000 })
    const next = await toastByTitle('bar-restarted')
    await waitFor(() => expect(remainingOf(next)).toBeGreaterThan(0.99))
  })
})
