// TypeScript declarations for scripts/manifest-gate.mjs.

export function shouldRunManifestCheck(input: {
  /** Login of the pull request's author. */
  author: string
  /** package.json text on the base branch; '' when it could not be read. */
  basePackageJson: string
  /** package.json text on the pull request. */
  headPackageJson: string
}): boolean
