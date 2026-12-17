import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { discoverLv1WithCss } from '../../../scripts/lv1-slugs.mjs'

// A `storybook build` loads a component's CSS only when its module is in the
// story's import graph. `pnpm dev` loads the whole lv1 barrel, so a missing
// import looks fine there and only breaks the page the VRT screenshots (#85).

describe('cssApiSamples', () => {
  const source = readFileSync(join(__dirname, 'cssApiSamples.tsx'), 'utf8')
  const barrelImport =
    /import \{([^}]*)\} from '\.\.\/\.\.\/components\/lv1'/.exec(source)?.[1] ?? ''
  const rendered = new Set(barrelImport.split(',').map((name) => name.trim()))

  it('loads the CSS of every lv1, through the component or a side-effect import', () => {
    const lv1 = discoverLv1WithCss(join(__dirname, '../../..'))
    const missing = lv1
      .map(({ name }) => name)
      .filter((name) => !rendered.has(name))
      // Anchored to the line start, so a commented-out import does not count.
      .filter(
        (name) =>
          !new RegExp(`^import '\\.\\./\\.\\./components/lv1/${name}/${name}\\.css'`, 'm').test(
            source,
          ),
      )

    expect(lv1.length).toBeGreaterThan(0)
    expect(missing).toEqual([])
  })
})
