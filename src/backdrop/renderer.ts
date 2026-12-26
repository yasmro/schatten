import { FRAGMENT_SHADER, VERTEX_SHADER } from './shader'

/** An OKLab colour. */
export type Lab = [number, number, number]

export interface Colors {
  /** `true` for the soft variant: `colors` holds five, otherwise four. */
  soft: boolean
  colors: Lab[]
}

export interface Renderer {
  setColors(colors: Colors): void
  draw(phase: number): void
  dispose(): void
}

/** Builds the program on `gl`. `null` when the shader does not compile. */
export function createRenderer(gl: WebGLRenderingContext): Renderer | null {
  const program = gl.createProgram()
  const buffer = gl.createBuffer()
  if (!program || !buffer) return null
  const shaders = (
    [
      [gl.VERTEX_SHADER, VERTEX_SHADER],
      [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
    ] as const
  ).map(([type, source]) => {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    return shader
  })
  gl.bindAttribLocation(program, 0, 'a')
  gl.linkProgram(program)
  const dispose = () => {
    for (const shader of shaders) gl.deleteShader(shader)
    gl.deleteProgram(program)
    gl.deleteBuffer(buffer)
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose()
    return null
  }
  // biome-ignore lint/correctness/useHookAtTopLevel: WebGL `useProgram`, not a React hook.
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  // One triangle that covers the viewport.
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const at = (name: string) => gl.getUniformLocation(program, name)
  const size = at('r')
  const time = at('t')
  const soft = at('soft')
  const vivid = at('c')
  const five = at('k')

  return {
    setColors(next) {
      gl.uniform1f(soft, next.soft ? 1 : 0)
      gl.uniform3fv(next.soft ? five : vivid, next.colors.flat())
    },
    draw(phase) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.uniform2f(size, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.uniform1f(time, phase)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose,
  }
}
