import { cleanup, render, within } from '@testing-library/react'
import { Toaster as SonnerToaster, toast as sonnerToast } from 'sonner'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { dismissAll, registeredCopyCount, toast } from './Toast'
import { Toaster } from './Toaster'

// The auto-dismiss timer pauses for keyboard focus and hover, not for a mouse
// click (#747). `:focus-visible` and `:hover` come from real input, so this runs
// in a real browser: jsdom never matches `:focus-visible` for programmatic
// focus, and @testing-library/user-event never sets `:hover`.
//
// The auto-dismiss clock (`setInterval` and `Date`) is faked and `elapse()` moves
// it. A `userEvent` command can take hundreds of milliseconds on a busy CI
// runner, so a short real duration could dismiss the toast before the test had
// hovered or focused it. `click` / `hover` / `unhover` also move a faked clock,
// by the real time they take, so DURATION is far longer than any command.

const DURATION = 60_000
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))
/** Moves the auto-dismiss clock well past DURATION. */
const elapse = () => vi.advanceTimersByTime(DURATION * 2)
/** Waits until `count` auto-dismiss timers run: one per toast copy. */
const timersRunning = (count: number) => vi.waitFor(() => expect(vi.getTimerCount()).toBe(count))

/**
 * Clicks a button outside every Toaster, so that a later script focus does not
 * match `:focus-visible`. A click on the empty body is not enough: it focuses
 * nothing, and Chromium keeps matching `:focus-visible`.
 */
async function clickElsewhere() {
  const button = document.body.appendChild(document.createElement('button'))
  button.dataset.elsewhere = ''
  button.textContent = 'elsewhere'
  await userEvent.click(button)
}

beforeAll(() => {
  // A toast that is still sliding in is not "stable" to the pointer.
  const style = document.createElement('style')
  style.textContent =
    '*, *::before, *::after { transition: none !important; animation: none !important }'
  document.head.append(style)
})

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] })
})

afterEach(() => {
  dismissAll()
  cleanup()
  for (const button of document.querySelectorAll('[data-elsewhere]')) button.remove()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

async function toastByTitle(title: string) {
  await vi.waitFor(() => expect(document.body.textContent).toContain(title))
  const el = [...document.querySelectorAll<HTMLElement>('.st-toast')].find((n) =>
    n.textContent?.includes(title),
  )
  if (!el) throw new Error(`toast not found: ${title}`)
  return el
}

describe('Toast auto-dismiss pause', () => {
  it('keeps the toast past its duration while it has keyboard focus', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    toast({ title: 'kb-focus', duration: DURATION })
    await toastByTitle('kb-focus')
    await timersRunning(1)
    await userEvent.tab()
    expect(document.activeElement?.closest('[data-sonner-toaster]')).not.toBeNull()
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
  })

  it('dismisses the toast after keyboard focus leaves', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    toast({ title: 'kb-blur', duration: DURATION })
    await toastByTitle('kb-blur')
    await timersRunning(1)
    await userEvent.tab()
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
    ;(document.activeElement as HTMLElement).blur()
    elapse()
    expect(dismissSpy).toHaveBeenCalled()
  })

  it('keeps the other toasts in the viewport while one has keyboard focus', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    toast({ title: 'kb-holder', duration: DURATION })
    toast({ title: 'kb-sibling', duration: DURATION })
    await toastByTitle('kb-sibling')
    await timersRunning(2)
    await userEvent.tab()
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
  })

  it('dismisses the toast after a mouse click on its body', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    toast({ title: 'mouse-click', duration: DURATION })
    const el = await toastByTitle('mouse-click')
    await timersRunning(1)
    // The `<li>` takes focus from the click, but not `:focus-visible`.
    await userEvent.click(within(el).getByText('mouse-click'))
    const li = el.closest('[data-sonner-toast]') as HTMLElement
    expect(li.matches(':focus')).toBe(true)
    expect(li.matches(':focus-visible')).toBe(false)
    // The click leaves the pointer over the toast, so move it away: hover pauses.
    await userEvent.unhover(el)
    elapse()
    expect(dismissSpy).toHaveBeenCalled()
  })

  // Assistive technology moves focus with no key press. Chromium then does not
  // match `:focus-visible` after a pointer interaction, which is what a screen
  // reader user who also used the mouse looks like (#779).
  it('keeps the toast past its duration while focus arrives without a key or a pointer', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    toast({ title: 'sr-focus', duration: DURATION })
    const el = await toastByTitle('sr-focus')
    await timersRunning(1)
    await clickElsewhere()
    const li = el.closest('[data-sonner-toast]') as HTMLElement
    li.focus()
    expect(li.matches(':focus')).toBe(true)
    expect(li.matches(':focus-visible')).toBe(false)
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
  })

  it('dismisses the toast after a mouse click once the pointer leaves', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    toast({ title: 'mouse-then-sr', duration: DURATION })
    const el = await toastByTitle('mouse-then-sr')
    await timersRunning(1)
    await userEvent.click(within(el).getByText('mouse-then-sr'))
    await userEvent.unhover(el)
    elapse()
    expect(dismissSpy).toHaveBeenCalled()
  })

  it('dismisses a mouse-clicked toast after update() once the pointer leaves', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    const handle = toast({ title: 'click-update', duration: DURATION })
    const el = await toastByTitle('click-update')
    await timersRunning(1)
    await userEvent.click(within(el).getByText('click-update'))
    handle.update({ title: 'click-updated' })
    const updated = await toastByTitle('click-updated')
    await userEvent.unhover(updated)
    elapse()
    expect(dismissSpy).toHaveBeenCalled()
  })

  it('dismisses the toast when a touch tap focuses it after the finger lifts', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    toast({ title: 'touch-tap', duration: DURATION })
    const el = await toastByTitle('touch-tap')
    await timersRunning(1)
    const li = el.closest('[data-sonner-toast]') as HTMLElement
    // A page press first, so the script focus below does not match :focus-visible.
    await clickElsewhere()
    // Touch order: pointerdown, pointerup, then (later) the compat mousedown focuses.
    const fire = (type: string) =>
      // On the body: Sonner's own swipe handler on the toast would call
      // setPointerCapture, which throws for a synthetic pointer id.
      document.body.dispatchEvent(
        new PointerEvent(type, { bubbles: true, composed: true, pointerType: 'touch' }),
      )
    fire('pointerdown')
    fire('pointerup')
    await wait(80)
    li.focus()
    expect(li.matches(':focus-visible')).toBe(false)
    elapse()
    expect(dismissSpy).toHaveBeenCalled()
  })

  it('pauses again for focus that arrives after a pointer focus has left', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    toast({ title: 'focusout-reset', duration: DURATION })
    const el = await toastByTitle('focusout-reset')
    await timersRunning(1)
    const li = el.closest('[data-sonner-toast]') as HTMLElement
    await userEvent.click(within(el).getByText('focusout-reset'))
    expect(li.matches(':focus')).toBe(true)
    li.blur()
    // The body on purpose: `clickElsewhere()` would overwrite the pointer record
    // and hide a record that was not cleared on blur.
    await userEvent.click(document.body)
    li.focus()
    expect(li.matches(':focus-visible')).toBe(false)
    await userEvent.unhover(el)
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
  })

  it('pauses for focus that returns after the pointer record went stale while no timer ran', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    const handle = toast({ title: 'stale-record', duration: DURATION })
    const el = await toastByTitle('stale-record')
    await timersRunning(1)
    const li = el.closest('[data-sonner-toast]') as HTMLElement
    await userEvent.click(within(el).getByText('stale-record'))
    // No auto-dismiss timer runs, so no document listeners either.
    handle.update({ title: 'stale-record', duration: Number.POSITIVE_INFINITY })
    await timersRunning(0)
    li.blur()
    // The body on purpose: `clickElsewhere()` would overwrite the pointer record
    // and hide a record that was not cleared on blur.
    await userEvent.click(document.body)
    handle.update({ title: 'stale-record', duration: DURATION })
    await timersRunning(1)
    li.focus()
    expect(li.matches(':focus-visible')).toBe(false)
    await userEvent.unhover(el)
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
  })

  it('keeps the toast past its duration while the pointer hovers it', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(<Toaster />)
    toast({ title: 'hover-hold', duration: DURATION })
    const el = await toastByTitle('hover-hold')
    await timersRunning(1)
    await userEvent.hover(el)
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
  })

  it('keeps the toast past its duration while keyboard focus is inside a shadow root', async () => {
    const host = document.body.appendChild(document.createElement('div'))
    const container = host.attachShadow({ mode: 'open' }).appendChild(document.createElement('div'))
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    const { unmount } = render(<Toaster />, { container })
    try {
      toast({ title: 'kb-shadow', duration: DURATION })
      await vi.waitFor(() => expect(within(container).getByText('kb-shadow')).toBeTruthy())
      await timersRunning(1)
      await userEvent.tab()
      expect(document.activeElement).toBe(host)
      elapse()
      expect(dismissSpy).not.toHaveBeenCalled()
    } finally {
      unmount()
      host.remove()
    }
  })
})

// With two Toasters, each renders every toast and runs its own timer, so the
// pause has to be read from all of them (#746).
describe('Toast auto-dismiss pause with two Toasters', () => {
  const twin = (positions: [string, string] = ['bottom-center', 'bottom-center']) => (
    <>
      <Toaster position={positions[0] as 'bottom-center'} />
      <Toaster position={positions[1] as 'bottom-center'} />
    </>
  )

  it('keeps the toast while keyboard focus is in only one of the Toasters', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(twin())
    toast({ title: 'twin-focus', duration: DURATION })
    await toastByTitle('twin-focus')
    await timersRunning(2)
    await userEvent.tab()
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
  })

  it('keeps the toast while keyboard focus is in a Toaster at another position', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(twin(['top-right', 'bottom-left']))
    toast({ title: 'twin-position', duration: DURATION })
    await toastByTitle('twin-position')
    await timersRunning(2)
    await userEvent.tab()
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
  })

  it('keeps the toast while the pointer hovers only one of the Toasters', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    // Apart, so the pointer reaches one copy: same-position viewports overlap.
    render(twin(['top-right', 'bottom-left']))
    toast({ title: 'twin-hover', duration: DURATION })
    const el = await toastByTitle('twin-hover')
    await timersRunning(2)
    await userEvent.hover(el)
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
  })

  it('dismisses the toast after keyboard focus leaves', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    render(twin())
    toast({ title: 'twin-blur', duration: DURATION })
    await toastByTitle('twin-blur')
    await timersRunning(2)
    await userEvent.tab()
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
    ;(document.activeElement as HTMLElement).blur()
    elapse()
    expect(dismissSpy).toHaveBeenCalled()
  })
})

// A Toaster inside a shadow root and one in the document render copies of the
// same toast. The pause is read from every copy's viewport, across roots (#780).
describe('Toast auto-dismiss pause across roots', () => {
  async function renderMixed(title: string) {
    // An earlier test's pointer can still rest over a corner Toaster.
    await userEvent.hover(document.documentElement)
    const host = document.body.appendChild(document.createElement('div'))
    const container = host.attachShadow({ mode: 'open' }).appendChild(document.createElement('div'))
    const shadow = render(<Toaster position="top-right" />, { container })
    const light = render(<Toaster position="bottom-left" />)
    toast({ title, duration: DURATION })
    await vi.waitFor(() => expect(within(container).getByText(title)).toBeTruthy())
    await toastByTitle(title)
    await timersRunning(2)
    return {
      container,
      cleanupRoots: () => {
        shadow.unmount()
        light.unmount()
        host.remove()
      },
    }
  }

  it('keeps the toast while keyboard focus is only in the shadow root Toaster', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    const { cleanupRoots } = await renderMixed('mixed-focus')
    try {
      await userEvent.tab()
      elapse()
      expect(dismissSpy).not.toHaveBeenCalled()
    } finally {
      cleanupRoots()
    }
  })

  it('dismisses the toast once focus leaves the shadow root Toaster', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    const { cleanupRoots } = await renderMixed('mixed-blur')
    try {
      await userEvent.tab()
      elapse()
      expect(dismissSpy).not.toHaveBeenCalled()
      const inner = document.activeElement?.shadowRoot?.activeElement
      expect(inner).toBeTruthy()
      ;(inner as HTMLElement).blur()
      elapse()
      expect(dismissSpy).toHaveBeenCalled()
    } finally {
      cleanupRoots()
    }
  })
})

// Only the viewports that show a copy of the toast are read (#781).
describe('Toast auto-dismiss pause scope', () => {
  it('does not pause for focus in a Sonner Toaster that shows other toasts', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    // Rendered first, so the first Tab lands on its toast.
    render(
      <>
        <SonnerToaster id="app-own" position="top-right" />
        <Toaster position="bottom-left" />
      </>,
    )
    sonnerToast('app-toast', { toasterId: 'app-own', duration: Number.POSITIVE_INFINITY })
    await toastByTitleOrText('app-toast')
    const handle = toast({ title: 'scope-own', duration: DURATION })
    await toastByTitle('scope-own')
    await timersRunning(1)
    await userEvent.hover(document.documentElement)
    await userEvent.tab()
    expect(document.activeElement?.textContent).toContain('app-toast')
    elapse()
    expect(dismissSpy).toHaveBeenCalledWith(handle.id)
  })

  it('drops the copies from the registry when the Toasters unmount', async () => {
    const dismissSpy = vi.spyOn(sonnerToast, 'dismiss')
    const first = render(<Toaster position="top-right" />)
    const second = render(<Toaster position="bottom-left" />)
    const handle = toast({ title: 'scope-unmount', duration: DURATION })
    await toastByTitle('scope-unmount')
    await vi.waitFor(() => expect(registeredCopyCount(handle.id)).toBe(2))
    await timersRunning(2)
    await userEvent.hover(document.documentElement)
    await userEvent.tab()
    elapse()
    expect(dismissSpy).not.toHaveBeenCalled()
    first.unmount()
    second.unmount()
    expect(registeredCopyCount(handle.id)).toBe(0)
  })

  it('drops the copy from the registry when the toast is dismissed', async () => {
    render(<Toaster />)
    const handle = toast({ title: 'scope-dismiss', duration: Number.POSITIVE_INFINITY })
    await toastByTitle('scope-dismiss')
    await vi.waitFor(() => expect(registeredCopyCount(handle.id)).toBe(1))
    handle.dismiss()
    await vi.waitFor(() => expect(registeredCopyCount(handle.id)).toBe(0), { timeout: 3000 })
  })
})

async function toastByTitleOrText(text: string) {
  await vi.waitFor(() => expect(document.body.textContent).toContain(text))
}
