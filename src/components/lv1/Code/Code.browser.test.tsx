import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import '../../../docs/__fixtures__/brandFonts.css'
import { Text, type TextProps } from '../Text'
import { Code } from './Code'

// `.st-code` must not grow the line it sits in: the mono face has other metrics
// than the text around it. jsdom loads no stylesheet and does no layout, so
// this runs in a real browser (#865).
//
// The brand fonts are loaded on purpose: the height depends on the metrics of the
// faces, and without them the OS fallbacks would be measured (on Linux, `label`
// xs grows by 2px there).

type Pairing = Pick<TextProps, 'variant' | 'size'>

const BODY_AND_LABEL = ['xs', 'sm', 'md', 'lg'] as const
const HEADING = ['sm', 'md', 'lg', 'xl', '2xl'] as const

async function height(
  pairing: Pairing,
  family: TextProps['family'],
  withCode: boolean,
): Promise<number> {
  const { container, unmount } = render(
    <Text {...pairing} family={family} style={{ whiteSpace: 'nowrap' }}>
      日本語 Ag {withCode ? <Code>Ag_{'{設定}'}</Code> : 'Ag'} の本文
    </Text>,
  )
  const text = container.firstElementChild as HTMLElement
  // The first layout requests the faces; measure again once they have arrived.
  text.getBoundingClientRect()
  await document.fonts.ready
  const measured = text.getBoundingClientRect().height
  unmount()
  return measured
}

async function expectSameLineHeight(pairings: Pairing[]) {
  for (const family of ['sans', 'serif'] as const) {
    for (const pairing of pairings) {
      expect(
        await height(pairing, family, true),
        `${family} ${pairing.variant} ${pairing.size}`,
      ).toBe(await height(pairing, family, false))
    }
  }
}

describe('Code', () => {
  it('is measured with the brand mono face', async () => {
    const faces = await document.fonts.load('16px "Fira Code"')
    expect(faces.length).toBeGreaterThan(0)
  })

  it('keeps the line height of body Text at every size', async () => {
    await expectSameLineHeight(BODY_AND_LABEL.map((size) => ({ variant: 'body', size })))
  })

  it('keeps the line height of label Text at every size', async () => {
    await expectSameLineHeight(BODY_AND_LABEL.map((size) => ({ variant: 'label', size })))
  })

  it('keeps the line height of heading Text at every size', async () => {
    await expectSameLineHeight(HEADING.map((size) => ({ variant: 'heading', size })))
  })
})
