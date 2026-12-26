import { Pause, Play } from 'lucide-react'
import { forwardRef, type HTMLAttributes, useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '../components/lv1/Button'
import { mergeRefs } from '../lib/merge-refs'
import { cn } from '../lib/utils'
import { type Motion, type MotionState, startMotion } from './motion'

const DEFAULT_DURATION = 20
const MIN_DURATION = 6

export interface BackdropProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * How the season's four colours are laid out.
   * - `soft` — the base colour at the top and colour towards the bottom. Text
   *   in `--color-foreground` and `--color-foreground-muted` keeps AA contrast
   *   in the top 40%, as long as the season's own colours are used
   *   (`--st-backdrop-base` and `--st-backdrop-stop-*` not overridden).
   * - `vivid` — dark to light over the whole region. No text contrast is
   *   guaranteed, so put text on a Card or another opaque panel.
   * @default 'soft'
   */
  variant?: 'soft' | 'vivid'
  /**
   * Seconds for one loop of the motion. Values under 6 are treated as 6.
   * @default 20
   */
  duration?: number
  /**
   * Stops the motion (controlled). The button cannot change it by itself: update
   * it in `onPausedChange`, or use `defaultPaused` to only set where it starts.
   * `prefers-reduced-motion` always stops the motion.
   */
  paused?: boolean
  /**
   * Whether the motion starts stopped (uncontrolled).
   * @default false
   */
  defaultPaused?: boolean
  /** Called when the pause button is pressed, with the next value. */
  onPausedChange?: (paused: boolean) => void
  /**
   * Shows the button that stops and starts the motion. Moving content needs a
   * way to stop it (WCAG 2.2.2): with `false`, provide one yourself.
   * @default true
   */
  showPauseButton?: boolean
  /** Accessible names of the button. */
  labels?: {
    /** @default 'Pause background animation' */
    pause?: string
    /** @default 'Play background animation' */
    play?: string
  }
}

/**
 * A decorative background whose gradient folds and moves like cloth, drawn with
 * WebGL over the CSS background `st-backdrop--soft` or `--vivid`. Where WebGL
 * is missing, in server output, and under forced colors, more contrast, reduced
 * transparency and print, only the CSS background shows. Colours follow
 * `data-theme` and `--st-backdrop-stop-1` to `-4`. Needs `schatten.css`.
 *
 * This is not the dimming layer behind a Dialog.
 *
 * @example
 * <Backdrop className="hero">
 *   <h1>Write it down, calmly</h1>
 * </Backdrop>
 */
export const Backdrop = forwardRef<HTMLDivElement, BackdropProps>(function Backdrop(
  {
    variant = 'soft',
    duration = DEFAULT_DURATION,
    paused: pausedProp,
    defaultPaused = false,
    onPausedChange,
    showPauseButton = true,
    labels,
    className,
    children,
    ...props
  },
  ref,
) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const motionRef = useRef<Motion | null>(null)
  const mergedRef = useMemo(() => mergeRefs(ref, rootRef), [ref])
  const [state, setState] = useState<MotionState>({ live: false, reducedMotion: false })
  const [ownPaused, setOwnPaused] = useState(defaultPaused)
  const paused = pausedProp ?? ownPaused
  const options = {
    soft: variant === 'soft',
    paused,
    duration: Number.isFinite(duration) ? Math.max(duration, MIN_DURATION) : DEFAULT_DURATION,
  }
  const optionsRef = useRef(options)
  optionsRef.current = options

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return
    motionRef.current = startMotion(root, canvas, optionsRef.current, (next) =>
      setState((previous) =>
        previous.live === next.live && previous.reducedMotion === next.reducedMotion
          ? previous
          : next,
      ),
    )
    return () => {
      motionRef.current?.destroy()
      motionRef.current = null
    }
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: the values are read through optionsRef; the list says when to push them.
  useEffect(() => {
    motionRef.current?.update(optionsRef.current)
  }, [options.soft, options.paused, options.duration])

  const toggle = () => {
    setOwnPaused(!paused)
    onPausedChange?.(!paused)
  }

  return (
    <div
      {...props}
      ref={mergedRef}
      className={cn('st-backdrop', `st-backdrop--${variant}`, className)}
    >
      {/* 0 × 0 so that a page without the stylesheet gets no black box. */}
      {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas without tabindex is not focusable. */}
      <canvas ref={canvasRef} width={0} height={0} aria-hidden="true" data-state="pending" />
      {children}
      {showPauseButton && state.live && !state.reducedMotion && (
        <div data-state={paused ? 'paused' : 'playing'}>
          <Button
            variant="tertiary"
            size="sm"
            icon={paused ? Play : Pause}
            aria-label={
              paused
                ? (labels?.play ?? 'Play background animation')
                : (labels?.pause ?? 'Pause background animation')
            }
            onClick={toggle}
          />
        </div>
      )}
    </div>
  )
})

Backdrop.displayName = 'Backdrop'
