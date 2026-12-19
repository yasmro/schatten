import { useMemo } from 'react'
import { Toaster as SonnerToaster } from 'sonner'
import './Toast.css'
import type { ToastPosition } from '../../../variants/toast'
import { ToasterContext } from './Toast'

export interface ToasterProps {
  /**
   * Where the toast viewport sits on screen.
   * @default 'bottom-center'
   */
  position?: ToastPosition
  /**
   * Default auto-dismiss duration in ms applied when a toast does not
   * specify its own. Per-toast `duration` always wins. Does not apply to a
   * loading toast until `update()` or `toast.promise()` resolves it.
   * @default 5000
   */
  duration?: number
  /**
   * Show the remaining time until auto-dismiss as a thin bar along the bottom
   * edge of each toast. The bar stops while the timer is paused (hover, keyboard focus,
   * swipe, hidden document) and is not rendered on a toast that does not
   * auto-dismiss. Under `prefers-reduced-motion: reduce` it shrinks in four
   * steps instead of continuously. It is hidden from assistive technology.
   * @default true
   */
  showTimer?: boolean
  /** Optional class applied to the viewport container. */
  className?: string
  /**
   * Render stacked toasts expanded (all spread out, gap-separated) instead of
   * Sonner's collapsed card stack. Schatten defaults this to `true`: the
   * collapsed stack mis-positions toasts of very different heights (a short
   * toast in front of a tall one), and an expanded list is more predictable
   * for a design system. Pass `expand={false}` for the card-stack look.
   * @default true
   */
  expand?: boolean
  /**
   * Maximum number of toasts visible at once; older toasts collapse behind.
   * @default 3
   */
  visibleToasts?: number
}

/**
 * Mount once at the app root. Renders Sonner's toast viewport — Sonner owns
 * stacking / swipe / enter-exit (auto-dismiss is Schatten's, see Toast.tsx), while
 * each toast's body is rendered by Schatten via `toast.custom()` (see Toast.tsx) using real
 * `<Icon>` / `<Spinner>` / `<Button>` and the `.st-toast*` class API, mirroring
 * `Callout`. `toastOptions.unstyled` strips Sonner's own visual CSS so the
 * `.st-toast` skin in Toast.css is the only styling that applies.
 *
 * @example
 *   <App>
 *     ...
 *     <Toaster position="bottom-center" />
 *   </App>
 *
 *   // Anywhere in the app:
 *   import { toast } from '@yasmro/schatten/components/lv1'
 *   toast({ title: 'Saved', variant: 'success' })
 */
export function Toaster({
  position = 'bottom-center',
  duration,
  showTimer = true,
  className,
  expand = true,
  visibleToasts,
}: ToasterProps) {
  const context = useMemo(() => ({ duration, showTimer }), [duration, showTimer])
  return (
    <ToasterContext.Provider value={context}>
      <SonnerToaster
        position={position}
        duration={duration}
        className={className}
        expand={expand}
        visibleToasts={visibleToasts}
        toastOptions={{ unstyled: true }}
      />
    </ToasterContext.Provider>
  )
}

Toaster.displayName = 'Toaster'
