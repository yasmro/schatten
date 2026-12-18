import { useEffect, useRef, useState } from 'react'
import { Dialog } from '../../lv1/Dialog'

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
   * `console.error`.
   */
  onError?: (error: unknown) => void
}

/**
 * The confirmation pattern: a modal with a confirm and a cancel button, built on
 * `Dialog`.
 *
 * What it freezes, so each screen does not decide it again:
 * - **Focus starts on Cancel**, so a stray Enter or Space does not confirm.
 * - **Async confirm is owned here.** Return a promise from `onConfirm`: the
 *   spinner, the blocked dismissal, the close on success and the stay-open on
 *   failure are handled.
 * - **Destructive intent is `variant="destructive"`**, the same role as
 *   `Button`'s.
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
}: ConfirmDialogProps) => {
  const [isPending, setIsPending] = useState(false)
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

  const handleConfirm = async () => {
    if (isPendingRef.current) return
    isPendingRef.current = true
    setIsPending(true)
    try {
      await onConfirm()
    } catch (error) {
      if (onError) onError(error)
      else console.error(error)
      return
    } finally {
      isPendingRef.current = false
      setIsPending(false)
    }
    onOpenChange(false)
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
    />
  )
}

ConfirmDialog.displayName = 'ConfirmDialog'
