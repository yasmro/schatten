import { execFileSync } from 'node:child_process'
import { defineConfig } from '@playwright/test'
import { READY_PATTERN } from './scripts/vrt-storybook-server.mjs'

// Storybook is served on a free port, so a server from another worktree can
// never supply the pages under test. Playwright evaluates this file again in
// every worker; the workers inherit the port through the environment.
process.env.VRT_STORYBOOK_PORT ||= execFileSync(process.execPath, [
  '-e',
  "const s = require('node:net').createServer().listen(0, '127.0.0.1', () => { process.stdout.write(String(s.address().port)); s.close() })",
]).toString()
const storybookUrl = `http://127.0.0.1:${process.env.VRT_STORYBOOK_PORT}`

// Playwright empties its output directory when a run starts. A local run gets a
// directory of its own, so a second run in the same worktree keeps the first
// run's diff images (#734). CI has one run per job, and vrt.yml reads
// `test-results/` directly. The workers inherit the id through the environment.
process.env.VRT_RUN_ID ||= `run-${Date.now()}-${process.pid}`

export default defineConfig({
  testDir: './src',
  testMatch: '**/*.vrt.spec.ts',
  outputDir: process.env.CI ? 'test-results' : `test-results/${process.env.VRT_RUN_ID}`,
  snapshotPathTemplate: '{snapshotDir}/{testFileDir}/__snapshots__/{arg}{ext}',
  fullyParallel: true,
  // Playwright defaults `workers` to 50% of cores. On a small CI runner that
  // can floor to 1, serialising every VRT screenshot (it did on the 3-vCPU
  // macOS runner, ~9 min for 313 shots) and making `fullyParallel` a no-op.
  // '100%' uses all cores.
  // This does NOT risk pixel flakiness: each test waits for `networkidle`
  // + a settled DOM before capturing, so the render is deterministic
  // regardless of worker count — parallelism changes speed, not pixels.
  // Local runs keep the default (undefined → 50% of the dev machine).
  workers: process.env.CI ? '100%' : undefined,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: storybookUrl,
  },
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.01,
    },
  },
  // WebKit is local-only (#567): CI runs Chromium only, in the Playwright Docker
  // image (#633), and WebKit is not wired into it. Only the interaction specs of the
  // calendars, the date pickers and Combobox run here, because focus handling is
  // where Safari differs. No screenshots.
  projects: process.env.PW_WEBKIT
    ? [
        {
          name: 'webkit',
          testMatch: '**/{Combobox,DateCalendar,DatePicker}.interaction.vrt.spec.ts',
          use: { browserName: 'webkit' },
        },
      ]
    : undefined,
  // A static `storybook build`, rebuilt on every run (#85). Never reuse a
  // running server: it could hold another build of the stories. Readiness is
  // the line our own process prints once it holds the port. A `url` check would
  // be answered by any server that took the port during the build, and the
  // tests would run against its pages (#734).
  webServer: {
    command: `node scripts/vrt-storybook-server.mjs ${process.env.VRT_STORYBOOK_PORT}`,
    wait: { stdout: READY_PATTERN },
    timeout: 120_000,
  },
})
