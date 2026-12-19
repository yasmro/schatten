import { describe, expect, it } from 'vitest'
import { shouldRunManifestCheck } from '../manifest-gate.mjs'

// The `manifest` CI job skips Dependabot PRs, except one that changes
// `lightningcss`, which builds dist/schatten.css and so can change the
// manifest with no source change (#667). A wrong answer here either hides a
// manifest change until release (false) or runs a build on every Dependabot
// PR (true), so the cases pin both directions.

const pkg = (dependencies: Record<string, string>, devDependencies: Record<string, string> = {}) =>
  JSON.stringify({ dependencies, devDependencies })

describe('shouldRunManifestCheck', () => {
  it('runs for a pull request that a person opened', () => {
    expect(
      shouldRunManifestCheck({
        author: 'y-ohno',
        basePackageJson: pkg({}),
        headPackageJson: pkg({}),
      }),
    ).toBe(true)
  })

  it('skips a Dependabot pull request that leaves lightningcss alone', () => {
    const base = pkg({}, { lightningcss: '1.32.0', vite: '7.3.3' })
    const head = pkg({}, { lightningcss: '1.32.0', vite: '7.3.4' })
    expect(
      shouldRunManifestCheck({
        author: 'dependabot[bot]',
        basePackageJson: base,
        headPackageJson: head,
      }),
    ).toBe(false)
  })

  it('runs for a Dependabot pull request that bumps lightningcss', () => {
    const base = pkg({}, { lightningcss: '1.32.0' })
    const head = pkg({}, { lightningcss: '1.33.0' })
    expect(
      shouldRunManifestCheck({
        author: 'dependabot[bot]',
        basePackageJson: base,
        headPackageJson: head,
      }),
    ).toBe(true)
  })

  it('skips when lightningcss only moves between dependencies and devDependencies', () => {
    const base = pkg({}, { lightningcss: '1.32.0' })
    const head = pkg({ lightningcss: '1.32.0' })
    expect(
      shouldRunManifestCheck({
        author: 'dependabot[bot]',
        basePackageJson: base,
        headPackageJson: head,
      }),
    ).toBe(false)
  })

  it('runs when a group update bumps lightningcss together with other packages', () => {
    const base = pkg({}, { lightningcss: '1.32.0', vite: '7.3.3' })
    const head = pkg({}, { lightningcss: '1.33.0', vite: '7.3.4' })
    expect(
      shouldRunManifestCheck({
        author: 'dependabot[bot]',
        basePackageJson: base,
        headPackageJson: head,
      }),
    ).toBe(true)
  })

  it('runs for Dependabot when package.json cannot be compared', () => {
    // Failing open: a missing base copy must not hide a manifest change.
    expect(
      shouldRunManifestCheck({
        author: 'dependabot[bot]',
        basePackageJson: '',
        headPackageJson: pkg({}),
      }),
    ).toBe(true)
  })
})
