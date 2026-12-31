import { cleanup, render } from '@testing-library/react'
import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { Backdrop, type BackdropProps } from './Backdrop'

// The parts of the motion layer jsdom cannot show (#878): stacking against the
// CSS grain, colours followed through CSS variables, the WebGL context across
// StrictMode, hydration and context loss, and the conditions that stop the loop.

const SEASONS = [
  '',
  'season--spring-early',
  'season--spring-late',
  'season--summer-early',
  'season--summer-peak',
  'season--autumn-early',
  'season--autumn-late',
  'season--winter-early',
  'season--winter-deep',
]

const frames = () => vi.spyOn(WebGLRenderingContext.prototype, 'drawArrays')

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  document.documentElement.classList.remove('dark')
  document.documentElement.removeAttribute('data-theme')
})

/** A computed colour as sRGB bytes, whatever syntax the browser returns it in. */
function rgba(color: string): number[] {
  const ctx = document.createElement('canvas').getContext('2d') as CanvasRenderingContext2D
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  return [...ctx.getImageData(0, 0, 1, 1).data]
}

function contrast(a: number[], b: number[]): number {
  const luminance = (color: number[]) => {
    const [r, g, bl] = color.slice(0, 3).map((byte) => {
      const v = byte / 255
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function Box(props: BackdropProps) {
  return (
    <Backdrop {...props} style={{ width: 320, height: 200, ...props.style }}>
      <h2>Title</h2>
    </Backdrop>
  )
}

async function mount(props: BackdropProps = {}) {
  const result = render(<Box {...props} />)
  const root = result.container.firstElementChild as HTMLDivElement
  const canvas = root.querySelector('canvas') as HTMLCanvasElement
  await vi.waitFor(() => expect(canvas.dataset.state).not.toBe('pending'))
  return { ...result, root, canvas }
}

/**
 * The pixel at a point (fractions from the top left). The drawing buffer is
 * cleared once composited, so draw and read in one task.
 */
function drawnPixel(canvas: HTMLCanvasElement, x: number, y: number): number[] {
  const gl = canvas.getContext('webgl') as WebGLRenderingContext
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  const copy = document.createElement('canvas')
  copy.width = canvas.width
  copy.height = canvas.height
  const ctx = copy.getContext('2d') as CanvasRenderingContext2D
  ctx.drawImage(canvas, 0, 0)
  return [...ctx.getImageData(x * (copy.width - 1), y * (copy.height - 1), 1, 1).data]
}

describe('Backdrop', () => {
  it('stacks the canvas behind the CSS grain and above the background', async () => {
    const { root, canvas } = await mount({ paused: true })
    const style = getComputedStyle(canvas)
    expect(style.position).toBe('absolute')
    expect(Number(style.zIndex)).toBeLessThan(Number(getComputedStyle(root, '::before').zIndex))
    expect(getComputedStyle(root).isolation).toBe('isolate')
    expect(root.firstElementChild).toBe(canvas)
    expect(style.pointerEvents).toBe('none')
  })

  it('follows data-theme, .dark and a stop override through CSS variables', async () => {
    const { root, canvas } = await mount({ paused: true, variant: 'vivid' })
    const bottom = () => drawnPixel(canvas, 0.5, 0.99).slice(0, 3).join()
    const ash = bottom()
    document.documentElement.dataset.theme = 'season--autumn-late'
    await vi.waitFor(() => expect(bottom()).not.toBe(ash))
    const autumn = bottom()
    root.style.setProperty('--st-backdrop-stop-4', 'rgb(0, 0, 255)')
    await vi.waitFor(() => expect(bottom()).not.toBe(autumn))
    const [r, , b] = drawnPixel(canvas, 0.5, 0.99)
    expect(b).toBeGreaterThan(r)
  })

  it('draws the colours of the new variant after the variant changes', async () => {
    const expected = await mount({ paused: true, variant: 'vivid' })
    const vivid = drawnPixel(expected.canvas, 0.5, 0.99).join()
    cleanup()
    const { canvas, rerender } = await mount({ paused: true })
    expect(drawnPixel(canvas, 0.5, 0.99).join()).not.toBe(vivid)
    rerender(<Box paused variant="vivid" />)
    await vi.waitFor(() => expect(drawnPixel(canvas, 0.5, 0.99).join()).toBe(vivid))
  })

  async function followsDarkUnder(css: string, restoreAfter?: number) {
    const { canvas } = await mount({ paused: true })
    const top = () => drawnPixel(canvas, 0.5, 0.02)[0]
    expect(top()).toBeGreaterThan(200)
    const style = document.createElement('style')
    style.textContent = css
    document.head.append(style)
    try {
      getComputedStyle(canvas).opacity
      document.documentElement.classList.add('dark')
      getComputedStyle(document.body).opacity
      if (restoreAfter !== undefined) setTimeout(() => style.remove(), restoreAfter)
      await vi.waitFor(() => expect(top()).toBeLessThan(60))
    } finally {
      style.remove()
    }
  }

  it('follows the theme when the page turns every transition off', async () => {
    await followsDarkUnder('*, *::before, *::after { transition: none !important; }')
  })

  it('follows the theme when transitions are off for the moment of the switch', async () => {
    // What `disableTransitionOnChange` of next-themes does.
    await followsDarkUnder('*, *::before, *::after { transition: none !important; }', 1)
  })

  it('follows the theme under an unlayered transition on every element', async () => {
    await followsDarkUnder('* { transition: color 0.2s, background-color 0.2s; }')
  })

  it('keeps its own colour events away from handlers of the page', async () => {
    const heard: string[] = []
    const { canvas } = await mount({
      paused: true,
      onTransitionEnd: (event) => heard.push(event.propertyName),
    })
    const top = () => drawnPixel(canvas, 0.5, 0.02)[0]
    document.documentElement.classList.add('dark')
    await vi.waitFor(() => expect(top()).toBeLessThan(60))
    await sleep(100)
    expect(heard.filter((name) => name.startsWith('--schatten-'))).toEqual([])
  })

  it('shows no canvas box when the stylesheet is missing', async () => {
    const sheets = [...document.styleSheets]
    for (const sheet of sheets) sheet.disabled = true
    try {
      const { container } = render(<Backdrop />)
      const canvas = container.querySelector('canvas') as HTMLCanvasElement
      await sleep(200)
      const { width, height } = canvas.getBoundingClientRect()
      expect([width, height]).toEqual([0, 0])
    } finally {
      for (const sheet of sheets) sheet.disabled = false
    }
  })

  it('does not take a child with its own data-state for the pause button', async () => {
    const { container } = render(
      <Backdrop showPauseButton={false}>
        <div data-state="playing">A track</div>
      </Backdrop>,
    )
    const child = container.querySelector('div[data-state="playing"]') as HTMLElement
    expect(getComputedStyle(child).position).toBe('static')
    expect(getComputedStyle(child).backgroundColor).toBe('rgba(0, 0, 0, 0)')
  })

  it('follows a switch to dark mode on the soft variant', async () => {
    const { canvas } = await mount({ paused: true })
    const top = () => drawnPixel(canvas, 0.5, 0.02)[0]
    expect(top()).toBeGreaterThan(200)
    document.documentElement.classList.add('dark')
    await vi.waitFor(() => expect(top()).toBeLessThan(60))
  })

  it('keeps a working context when StrictMode mounts twice', async () => {
    const draws = frames()
    const { container } = render(
      <StrictMode>
        <Box />
      </StrictMode>,
    )
    const canvas = container.querySelector('canvas') as HTMLCanvasElement
    await vi.waitFor(() => expect(canvas.dataset.state).toBe('ready'))
    await sleep(100)
    expect(canvas.getContext('webgl')?.isContextLost()).toBe(false)
    draws.mockClear()
    await vi.waitFor(() => expect(draws).toHaveBeenCalled())
    expect(container.querySelectorAll('canvas')).toHaveLength(1)
  })

  it('releases the context after a real unmount', async () => {
    const { canvas, unmount } = await mount()
    const gl = canvas.getContext('webgl') as WebGLRenderingContext
    unmount()
    await vi.waitFor(() => expect(gl.isContextLost()).toBe(true))
  })

  it('hydrates the server markup without a mismatch and then starts', async () => {
    const errors = vi.spyOn(console, 'error')
    const host = document.createElement('div')
    host.innerHTML = renderToString(<Box />)
    expect(host.querySelector('canvas')?.dataset.state).toBe('pending')
    expect(host.querySelector('button')).toBeNull()
    document.body.append(host)
    const recoverable = vi.fn()
    const root = hydrateRoot(host, <Box />, { onRecoverableError: recoverable })
    await vi.waitFor(() => expect(host.querySelector('canvas')?.dataset.state).toBe('ready'))
    expect(recoverable).not.toHaveBeenCalled()
    expect(errors.mock.calls.flat().join(' ')).not.toMatch(/hydrat|did not match/i)
    root.unmount()
    host.remove()
  })

  it('falls back to the CSS background on context loss and recovers', async () => {
    const { canvas, root } = await mount()
    const extension = canvas.getContext('webgl')?.getExtension('WEBGL_lose_context')
    extension?.loseContext()
    await vi.waitFor(() => expect(canvas.dataset.state).toBe('pending'))
    expect(root.querySelector('button')).toBeNull()
    expect(getComputedStyle(root).backgroundImage).toContain('gradient')
    // The browser allows a restore only after the lost event has been handled.
    await sleep(50)
    extension?.restoreContext()
    await vi.waitFor(() => expect(canvas.dataset.state).not.toBe('pending'))
    await vi.waitFor(() => expect(root.querySelector('button')).not.toBeNull())
    expect(drawnPixel(canvas, 0.5, 0.5)[3]).toBe(255)
  })

  it('stops drawing with the pause button and starts again', async () => {
    const draws = frames()
    await mount()
    await userEvent.click(page.getByRole('button', { name: 'Pause background animation' }))
    await sleep(100)
    draws.mockClear()
    await sleep(200)
    expect(draws).not.toHaveBeenCalled()
    await userEvent.click(page.getByRole('button', { name: 'Play background animation' }))
    await vi.waitFor(() => expect(draws).toHaveBeenCalled())
  })

  it('stops drawing while it is off screen', async () => {
    const draws = frames()
    const { root } = await mount()
    await vi.waitFor(() => expect(draws.mock.calls.length).toBeGreaterThan(1))
    root.style.transform = 'translateY(-10000px)'
    await sleep(200)
    draws.mockClear()
    await sleep(200)
    expect(draws).not.toHaveBeenCalled()
    root.style.transform = ''
    await vi.waitFor(() => expect(draws).toHaveBeenCalled())
  })

  it('draws one still frame without a button when the user prefers reduced motion', async () => {
    const real = window.matchMedia.bind(window)
    vi.spyOn(window, 'matchMedia').mockImplementation((query) =>
      query.includes('reduced-motion')
        ? ({
            matches: true,
            media: query,
            addEventListener: () => {},
            removeEventListener: () => {},
          } as unknown as MediaQueryList)
        : real(query),
    )
    const draws = frames()
    const { canvas, root } = await mount({ paused: false })
    expect(canvas.dataset.state).toBe('still')
    await sleep(200)
    draws.mockClear()
    await sleep(200)
    expect(draws).not.toHaveBeenCalled()
    expect(root.querySelector('button')).toBeNull()
  })

  // The calculation is in backdrop.contrast.test.ts; this measures the pixels
  // the shader really paints, at 16 phases of the loop.
  it('keeps AA text contrast in the top 40% of the soft frames in every season', async () => {
    const { canvas, root } = await mount({ paused: true, style: { width: 640, height: 360 } })
    const gl = canvas.getContext('webgl') as WebGLRenderingContext
    const time = gl.getUniformLocation(gl.getParameter(gl.CURRENT_PROGRAM), 't')
    const luminance = (r: number, g: number, b: number) => {
      const [x, y, z] = [r, g, b].map((v) => {
        const c = v / 255
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * x + 0.7152 * y + 0.0722 * z
    }
    const probe = document.createElement('canvas').getContext('2d', {
      willReadFrequently: true,
    }) as CanvasRenderingContext2D
    const textColor = (token: string) => {
      const span = document.createElement('span')
      span.style.color = `var(${token})`
      root.append(span)
      probe.fillStyle = getComputedStyle(span).color
      span.remove()
      probe.fillRect(0, 0, 1, 1)
      const [r, g, b] = probe.getImageData(0, 0, 1, 1).data
      return luminance(r, g, b)
    }
    const rows = Math.floor(canvas.height * 0.4)
    const pixels = new Uint8Array(canvas.width * rows * 4)
    let lowest = Number.POSITIVE_INFINITY
    for (const mode of ['light', 'dark']) {
      document.documentElement.classList.toggle('dark', mode === 'dark')
      for (const season of SEASONS) {
        if (season) document.documentElement.dataset.theme = season
        else document.documentElement.removeAttribute('data-theme')
        // Two frames: the style change, then `transitionend`.
        await sleep(60)
        const text = [textColor('--color-foreground'), textColor('--color-foreground-muted')]
        for (let step = 0; step < 16; step++) {
          gl.uniform1f(time, (step / 16) * Math.PI * 2)
          gl.drawArrays(gl.TRIANGLES, 0, 3)
          // GL rows count from the bottom, so the top of the region is last.
          gl.readPixels(
            0,
            canvas.height - rows,
            canvas.width,
            rows,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            pixels,
          )
          for (let i = 0; i < pixels.length; i += 4) {
            const background = luminance(pixels[i], pixels[i + 1], pixels[i + 2])
            for (const color of text) {
              const ratio =
                (Math.max(color, background) + 0.05) / (Math.min(color, background) + 0.05)
              if (ratio < lowest) lowest = ratio
            }
          }
        }
      }
    }
    // The CSS grain moves a pixel by at most 5%; the calculation covers it.
    expect(lowest).toBeGreaterThanOrEqual(4.5)
  })

  it('keeps the whole focus ring of the button on its own opaque surface', async () => {
    for (const variant of ['soft', 'vivid'] as const) {
      const { root, unmount } = await mount({ variant, paused: true })
      await vi.waitFor(() => expect(root.querySelector('button')).not.toBeNull())
      const button = root.querySelector('button') as HTMLButtonElement
      const surface = button.parentElement as HTMLElement
      await userEvent.tab()
      expect(document.activeElement).toBe(button)
      expect(getComputedStyle(button).boxShadow).not.toBe('none')
      // .st-btn draws its ring 4px outside the button.
      expect(parseFloat(getComputedStyle(surface).paddingTop)).toBeGreaterThanOrEqual(4)
      expect(getComputedStyle(surface).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      unmount()
    }
  })

  it('draws the button as one square surface with no inner border, in both variants and modes', async () => {
    for (const dark of [false, true]) {
      document.documentElement.classList.toggle('dark', dark)
      for (const variant of ['soft', 'vivid'] as const) {
        const { root, unmount } = await mount({ variant, paused: true })
        await vi.waitFor(() => expect(root.querySelector('button')).not.toBeNull())
        const button = root.querySelector('button') as HTMLButtonElement
        const surface = button.parentElement as HTMLElement
        const icon = button.querySelector('svg') as SVGElement
        const style = getComputedStyle(button)
        expect(rgba(style.borderTopColor)[3]).toBe(0)
        expect(style.borderTopLeftRadius).toBe('0px')
        expect(getComputedStyle(surface).borderTopLeftRadius).toBe('0px')
        const { width, height } = button.getBoundingClientRect()
        expect(Math.min(width, height)).toBeGreaterThanOrEqual(24)
        const face = rgba(getComputedStyle(surface).backgroundColor)
        expect(face[3]).toBe(255)
        expect(contrast(rgba(getComputedStyle(icon).color), face)).toBeGreaterThanOrEqual(3)
        await userEvent.hover(button)
        await vi.waitFor(() => expect(rgba(getComputedStyle(button).backgroundColor)[3]).toBe(255))
        await sleep(300)
        const hovered = rgba(getComputedStyle(button).backgroundColor)
        expect(hovered).not.toEqual(face)
        expect(contrast(rgba(getComputedStyle(icon).color), hovered)).toBeGreaterThanOrEqual(3)
        await userEvent.unhover(button)
        unmount()
      }
    }
  })
})
