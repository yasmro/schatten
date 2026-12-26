import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Text, type TextProps } from '../Text'
import { Code } from './Code'

// `.st-code` must not grow the line it sits in: the mono face has other metrics
// than the text around it. jsdom loads no stylesheet and does no layout, so
// this runs in a real browser (#865).

type Pairing = Pick<TextProps, 'variant' | 'size'>

const BODY_AND_LABEL = ['xs', 'sm', 'md', 'lg'] as const
const HEADING = ['sm', 'md', 'lg', 'xl', '2xl'] as const

function height(pairing: Pairing, family: TextProps['family'], withCode: boolean): number {
  const { container, unmount } = render(
    <Text {...pairing} family={family} style={{ whiteSpace: 'nowrap' }}>
      日本語 Ag {withCode ? <Code>Ag_{'{設定}'}</Code> : 'Ag'} の本文
    </Text>,
  )
  const measured = (container.firstElementChild as HTMLElement).getBoundingClientRect().height
  unmount()
  return measured
}

function expectSameLineHeight(pairings: Pairing[]) {
  for (const family of ['sans', 'serif'] as const) {
    for (const pairing of pairings) {
      expect(height(pairing, family, true), `${family} ${pairing.variant} ${pairing.size}`).toBe(
        height(pairing, family, false),
      )
    }
  }
}

describe('Code', () => {
  it('keeps the line height of body Text at every size', () => {
    expectSameLineHeight(BODY_AND_LABEL.map((size) => ({ variant: 'body', size })))
  })

  it('keeps the line height of label Text at every size', () => {
    expectSameLineHeight(BODY_AND_LABEL.map((size) => ({ variant: 'label', size })))
  })

  it('keeps the line height of heading Text at every size', () => {
    expectSameLineHeight(HEADING.map((size) => ({ variant: 'heading', size })))
  })
})
