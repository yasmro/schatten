// TypeScript declarations for scripts/check-vrt-roster.mjs.

export interface RosterProblem {
  file: string
  line: number
  id: string
  message: string
}

export function loadedIds(source: string): { id: string; line: number }[]
export function rosterIds(source: string): { id: string; line: number }[]
export function rosterProblems(componentDir: string): RosterProblem[]
export function allRosterProblems(root: string): RosterProblem[]
