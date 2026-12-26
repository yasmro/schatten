import { createColorReader } from './color'
import { createRenderer, type Lab, type Renderer } from './renderer'
import { STILL_PHASE } from './shader'

export interface MotionOptions {
  soft: boolean
  paused: boolean
  /** Seconds for one loop. */
  duration: number
}

export interface MotionState {
  /** The canvas is showing frames, so there is motion to stop. */
  live: boolean
  reducedMotion: boolean
}

export interface Motion {
  update(options: MotionOptions): void
  destroy(): void
}

/** Where the CSS shows a flat colour instead of the gradient (backdrop.css). */
const LOW_FIDELITY =
  '(forced-colors: active), (prefers-contrast: more), (prefers-reduced-transparency: reduce), print'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
const FRAME_MS = 1000 / 30
/** The folds are smooth and the grain is CSS, so half the CSS size is enough. */
const SCALE = 0.5
const MAX_EDGE = 1280

/**
 * Runs the WebGL layer on `canvas`, a child of the backdrop `root`. The context
 * is created once the backdrop is on screen. Without the browser APIs it needs,
 * it does nothing and the CSS background stays.
 */
export function startMotion(
  root: HTMLElement,
  canvas: HTMLCanvasElement,
  initial: MotionOptions,
  onState: (state: MotionState) => void,
): Motion | null {
  if (typeof IntersectionObserver !== 'function' || typeof matchMedia !== 'function') return null

  const lowFidelity = matchMedia(LOW_FIDELITY)
  const reducedMotion = matchMedia(REDUCED_MOTION)
  let options = initial
  let renderer: Renderer | null = null
  let gl: WebGLRenderingContext | null = null
  let readColor: ReturnType<typeof createColorReader> = null
  let visible = false
  let lost = false
  let failed = false
  let shown = false
  let phase = STILL_PHASE
  let frame = 0
  let last = 0

  const still = () => options.paused || reducedMotion.matches

  const report = () =>
    onState({ live: canvas.dataset.state !== 'pending', reducedMotion: reducedMotion.matches })

  const hide = () => {
    shown = false
    canvas.dataset.state = 'pending'
    report()
  }

  /** Reads the colours backdrop.css resolved onto the canvas. */
  const readColors = () => {
    if (!renderer) return false
    readColor ??= createColorReader()
    const style = getComputedStyle(canvas)
    const count = options.soft ? 5 : 4
    const colors: Lab[] = []
    for (let i = 0; i < count; i++) {
      // Soft reads the base and four mixes (0 to 4), vivid the four stops (1 to 4).
      const name = `--schatten-backdrop-live-${options.soft ? i : i + 1}`
      const color = readColor?.(style.getPropertyValue(name).trim())
      if (!color) return false
      colors.push(color)
    }
    renderer.setColors({ soft: options.soft, colors })
    return true
  }

  const resize = () => {
    const scale = Math.min(SCALE, MAX_EDGE / Math.max(canvas.clientWidth, canvas.clientHeight, 1))
    const width = Math.max(1, Math.round(canvas.clientWidth * scale))
    const height = Math.max(1, Math.round(canvas.clientHeight * scale))
    if (canvas.width === width && canvas.height === height) return false
    canvas.width = width
    canvas.height = height
    return true
  }

  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
  }

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    const elapsed = now - last
    if (elapsed < FRAME_MS - 1) return
    last = now
    // A long gap (a busy tab) must not jump the folds.
    phase =
      (phase + (Math.min(elapsed, 100) / 1000 / options.duration) * Math.PI * 2) % (Math.PI * 2)
    renderer?.draw(phase)
  }

  const create = () => {
    gl ??= canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      powerPreference: 'low-power',
    })
    if (!gl || gl.isContextLost()) return
    renderer = createRenderer(gl)
    failed = !renderer
  }

  /** Brings the canvas and the loop in line with the current conditions. */
  const sync = () => {
    stop()
    if (lowFidelity.matches) {
      if (shown) hide()
      else report()
      return
    }
    if (!visible || lost || failed) return report()
    if (!renderer) create()
    if (!renderer || !readColors()) return report()
    if (reducedMotion.matches) phase = STILL_PHASE
    resize()
    renderer.draw(phase)
    if (!shown) {
      shown = true
      // `still` appears without the cross-fade.
      canvas.dataset.state = still() ? 'still' : 'ready'
    }
    report()
    if (!still()) {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }

  const redraw = () => {
    if (renderer && shown && !frame) renderer.draw(phase)
  }

  // The colours are registered `<color>` properties with a 1ms transition, so
  // any change of `data-theme`, `.dark`, the system theme or an override ends
  // in this event.
  const onTransition = (event: TransitionEvent) => {
    if (event.target !== canvas || !event.propertyName.startsWith('--schatten-')) return
    // Private properties: `onTransitionEnd` of the page has no use for them.
    event.stopPropagation()
    if (readColors()) redraw()
  }
  const onLost = (event: Event) => {
    // Without this the browser never restores the context.
    event.preventDefault()
    lost = true
    renderer = null
    stop()
    hide()
  }
  const onRestored = () => {
    lost = false
    sync()
  }

  const onScreen = new IntersectionObserver((entries) => {
    const next = entries[entries.length - 1].isIntersecting
    if (next === visible) return
    visible = next
    sync()
  })
  const onResize = new ResizeObserver(() => {
    if (renderer && shown && resize()) renderer.draw(phase)
  })

  canvas.addEventListener('transitionend', onTransition)
  canvas.addEventListener('webglcontextlost', onLost)
  canvas.addEventListener('webglcontextrestored', onRestored)
  lowFidelity.addEventListener('change', sync)
  reducedMotion.addEventListener('change', sync)
  onScreen.observe(root)
  onResize.observe(canvas)
  report()

  return {
    update(next) {
      options = next
      sync()
    },
    destroy() {
      stop()
      onScreen.disconnect()
      onResize.disconnect()
      canvas.removeEventListener('transitionend', onTransition)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      lowFidelity.removeEventListener('change', sync)
      reducedMotion.removeEventListener('change', sync)
      renderer?.dispose()
      // StrictMode runs this and mounts again on the same canvas, which must
      // keep its context. Only a canvas that left the document gives it back,
      // so navigating does not pile up contexts towards the browser's limit.
      queueMicrotask(() => {
        if (!canvas.isConnected) gl?.getExtension('WEBGL_lose_context')?.loseContext()
      })
    },
  }
}
