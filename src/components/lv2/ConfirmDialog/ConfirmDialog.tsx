import { useEffect, useRef, useState } from 'react'
import { Dialog } from '../../lv1/Dialog'
import { Text } from '../../lv1/Text'

export interface ConfirmDialogProps {
  /** Controlled open state. */
  isOpen: boolean
  /**
   * Called when the dialog should open or close: cancel, close ✕, ESC, overlay
   * click, and `false` once `onConfirm` has finished. Dismissal is blocked while
   * `onConfirm` is pending.
   */
  onOpenChange: (isOpen: boolean) => void
  /** Dialog heading. It is the accessible name of the dialog. */
  title: string
  /** Supporting text below the title — say what happens and whether it can be undone. */
  description?: string
  /**
   * Text of the confirm button. Name the action ("Delete project"), not "OK",
   * when the dialog is destructive.
   * @default 'OK'
   */
  confirmLabel?: string
  /**
   * Text of the cancel button.
   * @default 'Cancel'
   */
  cancelLabel?: string
  /**
   * Role of the confirm button.
   * - `primary` — an ordinary confirmation
   * - `destructive` — the action deletes or removes something
   * @default 'primary'
   */
  variant?: 'primary' | 'destructive'
  /**
   * Runs when the user confirms. The dialog closes (`onOpenChange(false)`) when
   * it returns, or when the promise it returns resolves. While the promise is
   * pending the confirm button shows a spinner and every other way to dismiss
   * the dialog is blocked. If it throws or rejects, the dialog stays open.
   */
  onConfirm: () => void | Promise<void>
  /**
   * Called with the error when `onConfirm` throws or rejects. The dialog stays
   * open so the user can retry or cancel. Without it the error goes to
   * `console.error`. After a failure, focus goes back to Cancel. It must not throw: `onConfirm` runs inside a click handler,
   * so an error thrown here is an unhandled rejection (the dialog still stays
   * open and the failure state is still set).
   */
  onError?: (error: unknown) => void
  /**
   * Message shown inside the dialog, below the description, when `onConfirm`
   * throws or rejects. It is announced as an alert, and it goes away when the
   * user retries, confirms successfully or closes the dialog. Without it the
   * dialog shows nothing on failure, and the user sees only that the button
   * is enabled again: say what happened here, because anything `onError` shows
   * outside the dialog sits behind the modal and is hidden from assistive
   * technology.
   */
  errorMessage?: string
}

/**
 * The confirmation pattern: a modal with a confirm and a cancel button, built on
 * `Dialog`.
 *
 * What it freezes, so each screen does not decide it again:
 * - **Focus starts on Cancel**, so a stray Enter or Space does not confirm.
 * - **Async confirm is owned here.** Return a promise from `onConfirm`: the
 *   spinner, the blocked dismissal, the close on success and the stay-open on
 *   failure are handled. Pass `errorMessage` to tell the user why it failed.
 * - **Destructive intent is `variant="destructive"`**, the same role as
 *   `Button`'s.
 *
 * While `onConfirm` is pending, focus sits on the dialog frame (every button is
 * disabled, so Tab cannot leave); after a failure it returns to Cancel.
 *
 * If the parent closes the dialog while `onConfirm` is pending, that run is dropped:
 * when it finishes it does not close, report or show anything in a later opening.
 *
 * It is a `role="dialog"`, not an `alertdialog`, and an outside click closes it:
 * the dialog stays dismissable by an outside click or Escape (both blocked only
 * while `onConfirm` is pending). APG's `alertdialog` is for a message that needs a
 * response, and conventionally does not close on an outside click (Radix's
 * `AlertDialog` does not either). `Dialog`, the lv1 this is built on, has neither
 * the role switch nor the option to ignore outside clicks, and ConfirmDialog adds
 * no primitive of its own (lv2-composition-guideline §4.4, component-architecture
 * §1), so it keeps `dialog`. Starting focus on Cancel is a rule of this component,
 * not something `role="alertdialog"` would add. If a screen must not close on an
 * outside click, wrap `onOpenChange` and ignore `false` until the user picks a
 * button; a role and dismiss option on `Dialog` is a separate decision.
 *
 * The root is `Dialog`, which takes no `...rest`, so `data-testid` cannot be
 * passed here. Find the frame with `getByRole('dialog', { name })` and the
 * buttons with `getByRole('button', { name })`.
 *
 * lv2 — React only.
 */
export const ConfirmDialog = ({
  isOpen,
  onOpenChange,
  title,
  description,
  confirmLabel = 'OK',
  cancelLabel = 'Cancel',
  variant = 'primary',
  onConfirm,
  onError,
  errorMessage,
}: ConfirmDialogProps) => {
  const [isPending, setIsPending] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)
  // A second activation must not start a second `onConfirm`, whatever the
  // render timing: the side effect is usually a delete.
  const isPendingRef = useRef(false)

  // Dev-only: a destructive dialog whose button says "OK" leaves the colour as the
  // only sign of the intent. Same habit as Dialog's missing-`onClick` warning.
  useEffect(() => {
    if (
      process.env.NODE_ENV !== 'production' &&
      isOpen &&
      variant === 'destructive' &&
      confirmLabel === 'OK'
    ) {
      console.warn(
        'ConfirmDialog: `variant="destructive"` with the confirm label "OK". ' +
          'Name the action in `confirmLabel` (e.g. "Delete project") so the intent does not rest on colour alone.',
      )
    }
  }, [isOpen, variant, confirmLabel])

  // Which run of `onConfirm` is current. Closing the dialog starts a new epoch, so a
  // run that finishes after a close (and maybe a reopen) belongs to an opening that
  // is gone: it must not close, spin, alert or report on the new one.
  const runRef = useRef(0)
  // Set when a failure has to put focus back, once the buttons are enabled again.
  const refocusRef = useRef(false)
  // The dialog frame the user confirmed in, taken from the clicked button
  // (`Dialog` exposes no ref), so a second dialog on the page is never mistaken for it.
  const frameRef = useRef<HTMLElement | null>(null)

  // An older run must not outlive this instance: when the parent unmounts the dialog
  // and mounts a new one, a late `onConfirm` would otherwise close the new instance.
  useEffect(
    () => () => {
      runRef.current += 1
    },
    [],
  )

  // A pending run and a failure belong to one opening: closing the dialog drops them.
  useEffect(() => {
    if (isOpen) return
    runRef.current += 1
    isPendingRef.current = false
    refocusRef.current = false
    frameRef.current = null
    setIsPending(false)
    setHasFailed(false)
  }, [isOpen])

  // While pending every button is disabled, so the dialog has nothing tabbable and
  // Tab would walk out of it into the page behind. Park focus on the dialog frame
  // (Radix's focus scope holds Tab there), and after a failure put it on Cancel —
  // the same safe default as on open, so a stray Enter does not run a destructive
  // action again. Pending blocks every other way to move focus, so nothing the
  // user chose is overridden.
  useEffect(() => {
    const frame = frameRef.current
    if (isPending) {
      frame?.focus()
      return
    }
    const cancel = frame?.querySelector<HTMLElement>('.st-dialog__cancel')
    if (!refocusRef.current) return
    refocusRef.current = false
    cancel?.focus()
  }, [isPending])

  const handleConfirm = async (event?: { currentTarget: EventTarget | null }) => {
    if (isPendingRef.current) return
    const target = event?.currentTarget
    frameRef.current =
      target instanceof Element ? target.closest<HTMLElement>('[role="dialog"]') : null
    const run = ++runRef.current
    const isCurrent = () => run === runRef.current
    isPendingRef.current = true
    setIsPending(true)
    setHasFailed(false)
    try {
      await onConfirm()
    } catch (error) {
      if (!isCurrent()) return
      setHasFailed(true)
      refocusRef.current = true
      if (onError) onError(error)
      else console.error(error)
      return
    } finally {
      if (isCurrent()) {
        isPendingRef.current = false
        setIsPending(false)
      }
    }
    if (isCurrent()) onOpenChange(false)
  }

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      initialFocus="cancel"
      actionButton={{
        label: confirmLabel,
        variant,
        isLoading: isPending,
        onClick: handleConfirm,
      }}
      cancelButton={{ label: cancelLabel }}
    >
      {/* Inserted on failure, not mounted ahead: an alert is read out when it appears. */}
      {hasFailed && errorMessage && (
        <Text role="alert" size="sm" color="error">
          {errorMessage}
        </Text>
      )}
    </Dialog>
  )
}

ConfirmDialog.displayName = 'ConfirmDialog'
