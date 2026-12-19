// Decide whether CI's `manifest` job has work to do (#667).
//
// The job rebuilds dist/ and diffs the manifest against the committed
// snapshot. It skips pull requests by Dependabot because they carry no
// changeset, which the diff check asks for when the manifest drifts. But
// `lightningcss` compiles dist/schatten.css, so a version bump alone can change
// the manifest (api-stability §Visual-contract-affecting dependencies). So the
// job runs for every pull request by a person, and for a Dependabot pull
// request only when its package.json changes the `lightningcss` version.
//
// Usage (CI): node scripts/manifest-gate.mjs <author> <base-ref>
// Writes `run=true|false` to $GITHUB_OUTPUT (and stdout).
//
// Pure `node:*` imports only — it runs before `pnpm install`.

import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync } from 'node:fs'
import { isCliEntry } from './is-cli-entry.mjs'

const DEPENDABOT = 'dependabot[bot]'
const WATCHED = 'lightningcss'

/**
 * @param {string} json  package.json text; '' when it could not be read
 * @returns {string | null}  the declared lightningcss version, `null` if absent. Throws on invalid JSON.
 */
function declaredVersion(json) {
  const pkg = JSON.parse(json)
  return pkg.dependencies?.[WATCHED] ?? pkg.devDependencies?.[WATCHED] ?? null
}

/**
 * @param {{ author: string, basePackageJson: string, headPackageJson: string }} input
 * @returns {boolean}
 */
export function shouldRunManifestCheck({ author, basePackageJson, headPackageJson }) {
  if (author !== DEPENDABOT) return true
  try {
    return declaredVersion(basePackageJson) !== declaredVersion(headPackageJson)
  } catch {
    // Cannot compare: run the check rather than hide a manifest change.
    return true
  }
}

if (isCliEntry(import.meta.url)) {
  const [author = '', baseRef = 'develop'] = process.argv.slice(2)
  let basePackageJson = ''
  try {
    basePackageJson = execFileSync('git', ['show', `origin/${baseRef}:package.json`], {
      encoding: 'utf8',
    })
  } catch {
    // leave empty: shouldRunManifestCheck fails open
  }
  const run = shouldRunManifestCheck({
    author,
    basePackageJson,
    headPackageJson: readFileSync('package.json', 'utf8'),
  })
  console.log(`manifest-gate: author=${author} run=${run}`)
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `run=${run}\n`)
}
