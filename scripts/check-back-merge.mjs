#!/usr/bin/env node
// Detect a forgotten `main → develop` back-merge after a release (#395).
//
// The release flow is develop → main (release PR, versioning on main), then
// main → develop so develop picks up the version bump, consumed changesets and
// CHANGELOG. When the second step is forgotten, develop's version drifts from
// what was published (v0.11.0). "main has a commit develop lacks" is exactly
// "main is not an ancestor of develop".
//
// Usage: node scripts/check-back-merge.mjs [--main origin/main] [--develop origin/develop]
// Exit code is 1 while a back-merge is pending; CI runs it as an observe-only
// job (continue-on-error) and the markdown summary goes to $GITHUB_STEP_SUMMARY.
//
// Pure `node:*` imports only.

import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { isCliEntry } from './is-cli-entry.mjs'

/**
 * @param {string[]} args
 * @param {string} cwd
 * @param {number[]} [okCodes]  exit codes that are answers, not failures
 */
function git(args, cwd, okCodes = [0]) {
  try {
    return { code: 0, out: execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) }
  } catch (error) {
    const status = /** @type {{ status?: number, stdout?: string }} */ (error).status
    if (status !== undefined && okCodes.includes(status)) {
      return { code: status, out: /** @type {{ stdout?: string }} */ (error).stdout ?? '' }
    }
    throw error
  }
}

/**
 * @param {{ cwd?: string, main?: string, develop?: string }} [options]
 * @returns {{ pending: boolean, commits: string[], summary: string }}
 */
export function backMergeReport({ cwd = process.cwd(), main = 'origin/main', develop = 'origin/develop' } = {}) {
  // `--is-ancestor` exits 1 for "no" and 128 for an unknown ref; only 1 is an answer.
  const isAncestor = git(['merge-base', '--is-ancestor', main, develop], cwd, [0, 1]).code === 0
  if (isAncestor) {
    return { pending: false, commits: [], summary: `✓ ${develop} contains every commit of ${main}. No back-merge is pending.\n` }
  }
  const commits = git(['log', '--oneline', `${develop}..${main}`], cwd)
    .out.split('\n')
    .filter(Boolean)
  const summary = [
    '## BACK-MERGE PENDING',
    '',
    `${main} has ${commits.length} commit(s) that ${develop} does not. After a release, \`main\` must be merged back into \`develop\` so its version, consumed changesets and CHANGELOG match what was published.`,
    '',
    '```',
    ...commits,
    '```',
    '',
    '### What to do',
    '',
    '1. Open the back-merge PR: `gh pr create --base develop --head main --title "chore: back-merge main into develop"`.',
    '2. Merge it with a merge commit (not squash), so `main` becomes an ancestor of `develop`.',
    '3. Check that `package.json` on develop equals the published version (`npm view @yasmro/schatten version`).',
    '',
  ].join('\n')
  return { pending: true, commits, summary }
}

if (isCliEntry(import.meta.url)) {
  const args = process.argv.slice(2)
  const option = (/** @type {string} */ name, /** @type {string} */ fallback) => {
    const i = args.indexOf(name)
    return i === -1 ? fallback : (args[i + 1] ?? fallback)
  }
  const report = backMergeReport({
    main: option('--main', 'origin/main'),
    develop: option('--develop', 'origin/develop'),
  })
  console.log(report.summary)
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${report.summary}\n`)
  if (report.pending) {
    console.log('::warning title=Back-merge pending::main has commits that develop does not. See the job summary.')
    process.exit(1)
  }
}
