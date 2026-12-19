import { readdirSync } from 'node:fs'
import { join } from 'node:path'

// Shared by the SKILL.test.ts files of the skills that name `.claude/rules/`
// documents in prose (refinement-issue, refinement-version).

export const skillsDir = import.meta.dirname
export const repoRoot = join(skillsDir, '..', '..')
export const rulesDir = join(repoRoot, '.claude', 'rules')

/** Rule document names without the `.md` suffix, e.g. `css-api`. */
export const ruleNames = readdirSync(rulesDir)
  .filter((file) => file.endsWith('.md'))
  .map((file) => file.replace(/\.md$/, ''))

/** The body of the `## <heading>` section, up to the next `## ` heading. */
export function section(markdown: string, heading: string): string {
  const start = markdown.indexOf(`## ${heading}`)
  if (start === -1) throw new Error(`no "## ${heading}" section`)
  const rest = markdown.slice(start + heading.length + 3)
  const end = rest.search(/^## /m)
  return end === -1 ? rest : rest.slice(0, end)
}
