import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties, ReactNode } from 'react'
import { CodeBlock, Lead, PageTitle, SectionTitle, SiteLink, SubsectionTitle } from './docs-ui'

/*
 * Patterns/Layout — live samples of rows, columns and grids laid out with plain
 * CSS and the `--spacing-*` tokens. Schatten ships `Box` / `Flex` / `Grid` for
 * the common cases (#823, ADR-0011; see Components / lv1) and no Stack / HStack /
 * VStack (#102). These recipes cover what their props do not (any column
 * count, any `grid-template-areas`). How to lay out a page is on the site
 * (`guides/layout/`).
 *
 * The samples do not use Tailwind: the published package has no Tailwind
 * utilities, so a class such as `gap-2` would not work for a consumer. Each
 * recipe renders the same declarations it prints.
 *
 * Intentionally ships WITHOUT a `*.vrt.spec.ts`, matching the sibling
 * `Patterns/*` docs. The recipes are generic flex / grid arrangements, not a
 * Schatten-specific visual contract; the one real contract (the spacing scale)
 * is already pixel-pinned by `Tokens/Spacing`'s VRT. See
 * `.claude/rules/vrt-spec-guideline.md` ("docs / token stories — VRT only when
 * there's a genuine visual contract").
 */
const meta: Meta = {
  title: 'Patterns/Layout',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

const Page = ({ children }: { children: ReactNode }) => (
  <div className="max-w-3xl mx-auto px-8 py-12">{children}</div>
)

/** Neutral demo box — semantic tokens only, so it stays theme-aware in light/dark. */
const Box = ({ children }: { children?: ReactNode }) => (
  <div className="flex h-12 min-w-12 items-center justify-center rounded-md border border-border bg-surface px-3 text-sm font-medium text-foreground-muted">
    {children}
  </div>
)

const toCss = (style: Record<string, string>) =>
  Object.entries(style)
    .map(([name, value]) => `${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${value};`)
    .join('\n')

/** A recipe: the declarations above, the live result of the same declarations below. */
const Recipe = ({
  style,
  items,
}: {
  style: CSSProperties & Record<string, string>
  items: string[]
}) => (
  <div className="mb-6">
    <CodeBlock>{toCss(style)}</CodeBlock>
    <div className="rounded-lg border border-dashed border-border p-4">
      <div style={style}>
        {items.map((item) => (
          <Box key={item}>{item}</Box>
        ))}
      </div>
    </div>
  </div>
)

export const FlexRecipes: Story = {
  name: 'Flex (Row & Column)',
  render: () => (
    <Page>
      <PageTitle>Layout</PageTitle>
      <Lead>
        Schatten ships <code>Box</code>, <code>Flex</code> and <code>Grid</code> for padding, rows,
        columns and equal-column grids. These samples arrange boxes with plain CSS and the{' '}
        <code>--spacing-*</code> tokens, for the arrangements those props do not cover.
      </Lead>
      <SiteLink path="guides/layout/">Layout</SiteLink>

      <SectionTitle>Rows</SectionTitle>

      <SubsectionTitle>Centered, with gap</SubsectionTitle>
      <Recipe
        style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}
        items={['A', 'B', 'C']}
      />

      <SubsectionTitle>Space between</SubsectionTitle>
      <Recipe
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--spacing-2)',
        }}
        items={['Logo', 'Nav', 'Profile']}
      />

      <SubsectionTitle>Wrap</SubsectionTitle>
      <Recipe
        style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2)' }}
        items={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14']}
      />

      <SectionTitle>Columns</SectionTitle>

      <SubsectionTitle>Stacked, with gap</SubsectionTitle>
      <Recipe
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}
        items={['First', 'Second', 'Third']}
      />

      <SubsectionTitle>Centered column</SubsectionTitle>
      <Recipe
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--spacing-4)',
        }}
        items={['First', 'Second']}
      />
    </Page>
  ),
}

export const GridRecipes: Story = {
  name: 'Grid',
  render: () => (
    <Page>
      <PageTitle>Grid</PageTitle>

      <SubsectionTitle>Two columns</SubsectionTitle>
      <Recipe
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 'var(--spacing-4)',
        }}
        items={['1', '2', '3', '4']}
      />

      <SubsectionTitle>As many columns as fit</SubsectionTitle>
      <Lead>Resize the preview to watch the column count change. There is no media query.</Lead>
      <Recipe
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 10rem), 1fr))',
          gap: 'var(--spacing-4)',
        }}
        items={['A', 'B', 'C', 'D', 'E']}
      />
    </Page>
  ),
}
