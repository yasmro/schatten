import type { Lab } from './renderer'

const linear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)

export function srgbToOklab(r: number, g: number, b: number): Lab {
  const [lr, lg, lb] = [r, g, b].map((v) => linear(v / 255))
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

/**
 * Turns computed CSS colours (`oklch()`, `oklab()`, `rgb()`, …) into OKLab by
 * letting the browser paint them, so no colour syntax is parsed here. Returns
 * `null` when the browser cannot read a colour.
 */
export function createColorReader(): ((color: string) => Lab | null) | null {
  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return null
  return (color) => {
    // An unreadable value leaves `fillStyle` as it was, so two different
    // sentinels tell it apart from a colour that equals one of them.
    context.fillStyle = '#000'
    context.fillStyle = color
    const first = context.fillStyle
    context.fillStyle = '#fff'
    context.fillStyle = color
    if (context.fillStyle !== first) return null
    context.clearRect(0, 0, 1, 1)
    context.fillRect(0, 0, 1, 1)
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data
    return srgbToOklab(r, g, b)
  }
}
