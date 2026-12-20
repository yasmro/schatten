// TypeScript declarations for scripts/generate-design-md.mjs, so the unit
// test (a .ts module) gets a typed view of the exported helpers. Same
// approach as generate-manifest.d.mts.

export function collectVars(
  css: string,
  match: (node: { type: string; selector?: string; name?: string }) => boolean,
): Map<string, string>

export function resolveValue(value: string, scope: Map<string, string>, depth?: number): string

export function toYaml(value: object, indent?: number): string

export function generateDesignMd(): string

export const SPACING_STEPS: number[]
export function extractCvaAxes(source: string): {
  exportName: string
  base: string
  axes: { axis: string; values: string[]; default: string | undefined }[]
}[]

export const VARIANT_OWNERS: Record<
  string,
  { level: 'lv1' | 'lv2'; component: string; parts: string[]} | null
>

export function ownerLabel(owner: { parts: string[] }): string
