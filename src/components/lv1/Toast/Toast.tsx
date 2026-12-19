import { CircleAlert, CircleCheck, Info, type LucideIcon, TriangleAlert, X } from 'lucide-react'
import { createContext, type ReactNode, type RefObject, useContext, useEffect, useRef } from 'react'
import { toast as sonnerToast } from 'sonner'
import { cn } from '../../../lib/utils'
import { toastVariants } from '../../../variants/toast'
import { Button } from '../Button'
import { Spinner } from '../Spinner'

export type ToastVariant = 'neutral' | 'success' | 'error' | 'warning' | 'info'
export type ToastAppearance = 'subtle' | 'solid'

export interface ToastAction {
  /** Action button label. */
  label: ReactNode
  /** Invoked when the action button is clicked. The toast is also dismissed automatically. */
  onClick: () => void
  /** Screen reader text. Used as the button's `aria-label` when `label` is not a string. */
  altText?: string
}

export interface ToastInput {
  /** Optional bold heading shown at the top of the toast. */
  title?: ReactNode
  /** Body text rendered below the title. */
  description?: ReactNode
  /**
   * Tone / state variant. Drives the icon, color treatment, and accent.
   * Shares the state semantic tokens with `Callout` and `Badge`.
   * @default 'neutral'
   */
  variant?: ToastVariant
  /**
   * Visual appearance — `subtle` for soft tinted background, `solid` for filled.
   * Value names align 1:1 with the underlying token suffix.
   * @default 'subtle'
   */
  appearance?: ToastAppearance
  /**
   * Auto-dismiss after this many milliseconds. The timer pauses while the toast
   * viewport is hovered or has focus, and while the document is hidden. Focus
   * pauses it unless a mouse or touch press caused it, so keyboard and screen
   * reader focus both pause it. A mouse click does not pause it: a toast that stays after
   * a click, such as a toggle action, resumes counting once the pointer leaves.
   * `Infinity` never auto-dismisses and runs no timer.
   * Defaults to `<Toaster duration>`, or 5000 when that is not set either. A
   * loading toast does not auto-dismiss unless it sets its own `duration`.
   * @default 5000
   */
  duration?: number
  /**
   * Optional action button rendered on the right. When present, the close (✕) button is
   * suppressed — clicking the action also dismisses the toast.
   */
  action?: ToastAction
  /**
   * Accessible name of the close (✕) button. Pass the wording in your app's
   * language, e.g. `'閉じる'`. An empty string falls back to the default.
   * @default 'Close'
   */
  closeLabel?: string
}

export interface ToastHandle {
  id: string | number
  /** Dismiss the toast (runs the exit animation). */
  dismiss: () => void
  /** Merge new fields into the toast and re-render it in place. */
  update: (input: Partial<ToastInput>) => void
}

/** Handle returned by {@link ToastFn.promise}. */
export interface ToastPromiseHandle<T> {
  id: string | number
  /** Dismiss the toast. */
  dismiss: () => void
  /** The original promise — `await` it (or `.then`) to run side effects after settle. */
  unwrap: () => Promise<T>
}

/** Options for {@link ToastFn.promise}. */
export interface ToastPromiseOptions<T> {
  /** Shown while the promise is pending. Rendered with a spinner. */
  loading: ToastInput | string
  /** Shown when the promise resolves. A function receives the resolved value. */
  success: ToastInput | string | ((data: T) => ToastInput | string)
  /** Shown when the promise rejects. A function receives the rejection reason. */
  error: ToastInput | string | ((err: unknown) => ToastInput | string)
  /** Runs after the promise settles, regardless of outcome. */
  finally?: () => void | Promise<void>
}

/** The imperative `toast` API: a callable plus `loading` / `promise` helpers. */
export interface ToastFn {
  (input: ToastInput): ToastHandle
  /**
   * Show a loading toast: a spinner replaces the variant icon, the close button is
   * suppressed, and it does not auto-dismiss. Resolve it via the returned handle's
   * `update()` / `dismiss()`. A `title` is required for screen-reader announcement.
   */
  loading: (input: ToastInput) => ToastHandle
  /**
   * Drive a toast from a promise: a loading toast is shown while pending, then it
   * transitions to `success` on resolve or `error` on reject. The returned handle's
   * `.unwrap()` yields the original promise so side effects (e.g. navigation) can run
   * after success.
   */
  promise: <T>(
    promise: Promise<T> | (() => Promise<T>),
    opts: ToastPromiseOptions<T>,
  ) => ToastPromiseHandle<T>
}

const DEFAULT_DURATION = 5000

/**
 * `<Toaster duration>` / `<Toaster showTimer>`, read by the toast bodies Sonner
 * renders inside it. They cannot go through Sonner: its timer is off (see
 * `useAutoDismiss`), and the remaining-time bar is ours.
 */
export const ToasterContext = createContext<{ duration?: number; showTimer: boolean }>({
  showTimer: true,
})

/**
 * The element a pointer press just focused, if any (#779).
 *
 * `:focus-visible` alone cannot tell a screen reader's focus from a mouse
 * click's: assistive technology moves focus without a key press, and Chromium
 * then may not match `:focus-visible`. So the question is asked the other way
 * round: focus is "from the pointer" only when a pointer press led to it, and
 * every other focus pauses the timer. Written by the listeners below, which run
 * while at least one auto-dismiss timer is mounted.
 */
interface PointerFocusState {
  /** The element a press focused. Weak, so a removed toast is not kept alive. */
  focused: WeakRef<EventTarget> | null
  /** Timers asking for the press listeners. */
  listeners: number
  start(): void
  stop(): void
}

/** How long after a touch lifts the browser may still focus the tapped element. */
const TOUCH_FOCUS_GRACE_MS = 600

// One state per document, so a Toaster in an iframe does not read the press of
// another document.
const pointerStates = new WeakMap<Document, PointerFocusState>()

/**
 * The press state of `doc`, made on first use.
 *
 * The record of the focused element outlives the press listeners on purpose:
 * `update()` restarts every timer, which removes and re-adds them when the toast
 * is the only one, and the record of a clicked toast has to survive that (#747).
 * Its own `focusout` listener stays until the record is cleared, so the record
 * cannot go stale while the others are off.
 */
function pointerState(doc: Document): PointerFocusState {
  const existing = pointerStates.get(doc)
  if (existing) return existing
  let pending = false
  let clear = 0
  const onFocusOut = (event: FocusEvent) => {
    if (event.composedPath()[0] !== state.focused?.deref()) return
    state.focused = null
    doc.removeEventListener('focusout', onFocusOut, true)
  }
  const onPointerDown = () => {
    pending = true
    clearTimeout(clear)
  }
  const onPointerEnd = (event: PointerEvent) => {
    // A mouse press focuses at `mousedown`, before `pointerup`. A touch tap focuses
    // later, from the compatibility `mousedown` after the finger lifts. Until then
    // (or the grace), a focus is the press's. A press on something that cannot take
    // focus produces no `focusin`, so the flag must not outlive this window.
    clearTimeout(clear)
    clear = window.setTimeout(
      () => {
        pending = false
      },
      event.pointerType === 'mouse' ? 0 : TOUCH_FOCUS_GRACE_MS,
    )
  }
  const onFocusIn = (event: FocusEvent) => {
    if (!pending) return
    pending = false
    const target = event.composedPath()[0]
    if (!target) return
    state.focused = new WeakRef(target)
    // The same function is not added twice.
    doc.addEventListener('focusout', onFocusOut, true)
  }
  const state: PointerFocusState = {
    focused: null,
    listeners: 0,
    start() {
      if (state.listeners++ > 0) return
      doc.addEventListener('pointerdown', onPointerDown, true)
      doc.addEventListener('pointerup', onPointerEnd, true)
      doc.addEventListener('pointercancel', onPointerEnd, true)
      doc.addEventListener('focusin', onFocusIn, true)
    },
    stop() {
      if (--state.listeners > 0) return
      doc.removeEventListener('pointerdown', onPointerDown, true)
      doc.removeEventListener('pointerup', onPointerEnd, true)
      doc.removeEventListener('pointercancel', onPointerEnd, true)
      doc.removeEventListener('focusin', onFocusIn, true)
      pending = false
    },
  }
  pointerStates.set(doc, state)
  return state
}

/**
 * Whether focus is inside `viewport` and did not come from a mouse or touch
 * press (#747, #779).
 *
 * Sonner's `<li>` has `tabIndex=0`, so a mouse click on a toast focuses it too.
 * Pausing for that focus would hold the toast, and every toast beside it, until
 * the user clicks elsewhere. Keyboard focus matches `:focus-visible`; focus
 * moved by a screen reader may not, so any focus that no pointer press caused
 * also pauses. Known limit: after a mouse click focused a toast, a screen reader
 * moving to that same toast fires no event, so the timer still resumes.
 */
function hasKeyboardFocus(viewport: Element | null | undefined): boolean {
  if (!viewport) return false
  // Read from the viewport's own root: inside a shadow root,
  // `document.activeElement` is the shadow host.
  const active = (viewport.getRootNode() as Document | ShadowRoot).activeElement
  if (!active || !viewport.contains(active)) return false
  const fromPointer = pointerStates.get(viewport.ownerDocument)?.focused?.deref() === active
  return active.matches(':focus-visible') || !fromPointer
}

/**
 * The mounted copies of each toast, by toast id (#780, #781). Each Toaster
 * renders its own copy of every toast and runs its own timer; the timers read
 * the pause from the viewports of these copies, so the roots they sit in do not
 * matter and a viewport that shows no copy of the toast is never read.
 */
const copies = new Map<string | number, Set<HTMLElement>>()

/**
 * How many copies of toast `id` are registered. For tests only; not exported
 * from the package entry points.
 * @internal
 */
export function registeredCopyCount(id: string | number): number {
  return copies.get(id)?.size ?? 0
}

/** How often a running auto-dismiss timer samples the pause conditions. */
const TIMER_TICK_MS = 100

/**
 * Dismiss the toast after `duration` ms of unpaused time (#719).
 *
 * Schatten owns this timer and hands Sonner `duration: Infinity`: Sonner's own
 * timer pauses on hover but not on focus, and it has no API to pause it. The
 * conditions are read from the DOM on each tick rather than tracked through
 * events, because a focused element that is removed (another toast's close
 * button) fires no `focusout` in every browser. As with Sonner's hover pause,
 * hovering or focusing one toast pauses every toast in the same viewport, and
 * the copies of that toast in every other Toaster (#746). That includes a Toaster
 * at another `position`, Sonner's own `<Toaster>` placed by the app, and a
 * Toaster in another shadow root (#780). The copies are found by toast id (#781),
 * so the pause reaches only the viewports that show this toast. Schatten's
 * `toast()` and `<Toaster>` take no Sonner `toasterId`, so every Schatten
 * Toaster shows every Schatten toast. The pause narrows only when the app also
 * mounts its own Sonner `<Toaster id>` and shows other toasts there: hovering or
 * focusing those does not hold a Schatten toast.
 *
 * `revision` changes on every `toast()` / `update()`, which restarts the timer.
 * A change to `duration` alone (the Toaster's `duration` prop, while the toast is
 * shown) does not: the time already counted stays counted, and the toast closes
 * when it reaches the new `duration`. A shorter one closes the toast at the next
 * tick if enough time has passed. Restarting would hold a toast for up to the old
 * time plus the new one.
 *
 * The remaining-time bar (`timerRef`, #765) is drawn from the same `remaining`
 * the dismissal is decided by, so it stops and restarts with the timer. Only the
 * ratio is written here; Toast.css turns it into a width and smooths one tick.
 */
function useAutoDismiss(
  ref: RefObject<HTMLElement | null>,
  timerRef: RefObject<HTMLElement | null>,
  id: string | number,
  duration: number,
  revision: object,
) {
  // The effect reads the latest `duration` through this ref, so a change to it
  // (`<Toaster duration>` while the toast is shown, #751) does not restart the
  // timer. The time already counted stays counted against the new duration.
  const durationRef = useRef(duration)
  durationRef.current = duration
  // An `Infinity` duration never dismisses, so no interval runs for it. The flag
  // is a dependency, so `<Toaster duration>` crossing between Infinity and a
  // finite value starts or stops the timer; a change between finite values does
  // not restart it.
  const finite = Number.isFinite(duration)
  // Registered whatever the duration: a copy with no timer still holds focus
  // or the pointer for the copies that have one.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const set = copies.get(id) ?? new Set<HTMLElement>()
    set.add(el)
    copies.set(id, set)
    return () => {
      set.delete(el)
      if (set.size === 0 && copies.get(id) === set) copies.delete(id)
    }
  }, [ref, id])
  // biome-ignore lint/correctness/useExhaustiveDependencies: `revision` is not read; it restarts the timer on update()
  useEffect(() => {
    if (!finite) return
    const doc = ref.current?.ownerDocument ?? document
    const press = pointerState(doc)
    press.start()
    let counted = 0
    let last = Date.now()
    const bar = timerRef.current
    if (bar) {
      // A restart jumps back to full: without this the bar would visibly refill.
      bar.style.transition = 'none'
      bar.style.setProperty('--schatten-toast-timer-remaining', '1')
      void bar.offsetWidth
      bar.style.removeProperty('transition')
      bar.style.setProperty('--schatten-toast-timer-tick', `${TIMER_TICK_MS}ms`)
    }
    const interval = setInterval(() => {
      const now = Date.now()
      const duration = durationRef.current
      // Capped, so time spent in a throttled background tab is not counted
      // against the toast on the first tick after the tab becomes visible.
      const elapsed = Math.min(now - last, TIMER_TICK_MS * 2)
      last = now
      const node = ref.current
      // Every copy of this toast, in any root: with two Toasters mounted, each
      // renders the toast and runs its own timer, so the copy whose viewport has
      // no focus would dismiss the toast for both. Looked up by toast id in a
      // registry, not by a DOM query, so a Toaster inside a shadow root counts.
      const viewports = Array.from(copies.get(id) ?? [], (copy) =>
        copy.closest('[data-sonner-toaster]'),
      )
      const paused =
        document.hidden ||
        viewports.some((viewport) => viewport?.matches(':hover') || hasKeyboardFocus(viewport)) ||
        node?.closest('[data-sonner-toast]')?.getAttribute('data-swiping') === 'true'
      if (!paused) counted += elapsed
      const remaining = duration - counted
      // Written while paused too: a bar mounted by `showTimer` turning on has no
      // value yet and would show full. A negative duration would give a ratio
      // above 1, so an expired timer is empty whatever the division says.
      timerRef.current?.style.setProperty(
        '--schatten-toast-timer-remaining',
        String(remaining <= 0 ? 0 : Math.min(remaining / duration, 1)),
      )
      if (paused) return
      if (remaining <= 0) {
        clearInterval(interval)
        sonnerToast.dismiss(id)
      }
    }, TIMER_TICK_MS)
    return () => {
      clearInterval(interval)
      press.stop()
    }
  }, [ref, timerRef, id, revision, finite])
}

const iconByVariant: Record<ToastVariant, LucideIcon> = {
  neutral: Info,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleAlert,
}

interface ToastItemProps extends ToastInput {
  id: string | number
  loading?: boolean
  revision: object
}

/**
 * The toast body. Rendered via Sonner's `toast.custom()` so the markup is fully
 * ours — real `<Icon>` / `<Spinner>` / `<Button>` and the `.st-toast__*` classes —
 * mirroring `Callout`. Sonner's own `[data-title]` / `[data-close-button]` styles
 * never apply because we don't use its slots. Sonner wraps custom content in its
 * own `<div>`, so the `.st-toast` block is rendered here as the wrapper element
 * (NOT on Sonner's `<li>`) — that keeps icon / content / action as its direct
 * children, which `:has(.st-toast__description)` in Toast.css relies on.
 */
function ToastBody({
  id,
  title,
  description,
  variant = 'neutral',
  appearance = 'subtle',
  action,
  closeLabel,
  duration,
  loading,
  revision,
}: ToastItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const timerRef = useRef<HTMLSpanElement>(null)
  const toaster = useContext(ToasterContext)
  // `||`, not `??`: a duration of 0 has never meant "dismiss immediately".
  const autoDismissAfter =
    duration || (loading ? Number.POSITIVE_INFINITY : toaster.duration || DEFAULT_DURATION)
  useAutoDismiss(ref, timerRef, id, autoDismissAfter, revision)

  const Icon = iconByVariant[variant]
  const buttonVariant = appearance === 'solid' ? 'inverted' : 'tertiary'

  return (
    <div ref={ref} className={cn(toastVariants({ variant, appearance }))}>
      {loading ? (
        <Spinner
          size="sm"
          variant={appearance === 'solid' ? 'inverted' : 'default'}
          className="st-toast__icon"
          label=""
          aria-hidden="true"
        />
      ) : (
        <Icon className="st-toast__icon" aria-hidden="true" />
      )}
      <div className="st-toast__content">
        {title && <div className="st-toast__title">{title}</div>}
        {description && <div className="st-toast__description">{description}</div>}
        {action && (
          <Button
            variant={buttonVariant}
            size="sm"
            className="st-toast__action"
            aria-label={typeof action.label === 'string' ? undefined : action.altText}
            onClick={() => {
              action.onClick()
              sonnerToast.dismiss(id)
            }}
          >
            {action.label}
          </Button>
        )}
      </div>

      {!action && !loading && (
        <button
          type="button"
          className="st-toast__close"
          aria-label={closeLabel || 'Close'}
          onClick={() => sonnerToast.dismiss(id)}
        >
          <X aria-hidden="true" />
        </button>
      )}

      {toaster.showTimer && Number.isFinite(autoDismissAfter) && (
        <span ref={timerRef} className="st-toast__timer" aria-hidden="true" />
      )}
    </div>
  )
}

/** Render (or re-render, when `id` is given) a toast via Sonner's custom renderer. */
function render(input: ToastInput, opts: { id?: string | number; loading?: boolean } = {}) {
  const { id, loading } = opts
  const revision = {}
  return sonnerToast.custom(
    (sid) => <ToastBody id={sid} loading={loading} revision={revision} {...input} />,
    {
      // Only include `id` when re-rendering. Sonner computes `data?.id || counter++`
      // then spreads `...data` over it — so passing `id: undefined` for a NEW toast
      // would clobber the computed id back to undefined, and dismiss(id) would never
      // match. Omitting it lets Sonner keep its generated id.
      ...(id !== undefined ? { id } : {}),
      // Auto-dismiss is run by `useAutoDismiss` in the body; Sonner's timer stays off.
      duration: Number.POSITIVE_INFINITY,
      // Sonner's content wrapper should fill the toast width so our block does too.
      style: { width: '100%' },
    },
  )
}

function makeHandle(id: string | number, initial: ToastInput): ToastHandle {
  let current = initial
  return {
    id,
    dismiss: () => sonnerToast.dismiss(id),
    update: (next) => {
      current = { ...current, ...next }
      // Re-render in place as a normal (non-loading) toast so a loading→done
      // transition swaps the spinner for the tone icon and restores auto-dismiss.
      render(current, { id })
    },
  }
}

function normalizeInput(spec: ToastInput | string): ToastInput {
  return typeof spec === 'string' ? { title: spec } : spec
}

function resolveInput(
  spec: ToastInput | string | ((arg: unknown) => ToastInput | string),
  arg: unknown,
  fallbackVariant: ToastVariant,
): ToastInput {
  const resolved = typeof spec === 'function' ? spec(arg) : spec
  if (typeof resolved === 'string') return { title: resolved, variant: fallbackVariant }
  return { variant: fallbackVariant, ...resolved }
}

export const toast: ToastFn = Object.assign(
  (input: ToastInput): ToastHandle => makeHandle(render(input), input),
  {
    loading: (input: ToastInput): ToastHandle =>
      makeHandle(render(input, { loading: true }), input),
    promise: <T,>(
      promise: Promise<T> | (() => Promise<T>),
      opts: ToastPromiseOptions<T>,
    ): ToastPromiseHandle<T> => {
      const p = typeof promise === 'function' ? promise() : promise
      const id = render(normalizeInput(opts.loading), { loading: true })
      p.then(
        (data) => render(resolveInput(opts.success as never, data, 'success'), { id }),
        (err) => render(resolveInput(opts.error as never, err, 'error'), { id }),
      )
      if (opts.finally) p.finally(opts.finally)
      return { id, dismiss: () => sonnerToast.dismiss(id), unwrap: () => p }
    },
  },
)

/** Dismiss a single toast by id. */
export function dismiss(id: string | number) {
  sonnerToast.dismiss(id)
}

/** Dismiss every visible toast. */
export function dismissAll() {
  sonnerToast.dismiss()
}
