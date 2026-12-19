import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight } from 'lucide-react'
import { Button } from '../components/lv1/Button/Button'
import { Text } from '../components/lv1/Text/Text'
import { buttonVariants } from '../variants/button'
import { textVariants } from '../variants/text'
import { Lead, Note, PageTitle, SectionTitle, SiteLink } from './docs-ui'

/*
 * Patterns: asChild / *Variants() / as の見本。使い分けの説明は site の
 * `guides/composition/` にあり、`Overview` からリンクする。
 */
const meta: Meta = {
  title: 'Patterns/Composition with asChild',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="border border-border rounded-lg p-4">
    <h3 className="text-xs font-semibold text-foreground-muted uppercase tracking-wide mb-3">
      {title}
    </h3>
    <div className="flex flex-wrap items-center gap-3">{children}</div>
  </div>
)

/** Entry page: the site link and the contributor contract. */
export const Overview: Story = {
  name: 'Overview',
  render: () => (
    <div className="mx-auto max-w-3xl px-8 py-12">
      <PageTitle>Composition with asChild</PageTitle>
      <Lead>
        Three ways to render a component&apos;s styling on a different element:{' '}
        <code className="text-xs">asChild</code> on Button, the{' '}
        <code className="text-xs">*Variants()</code> functions exported from{' '}
        <code className="text-xs">@yasmro/schatten/variants</code>, and{' '}
        <code className="text-xs">as</code> on Text. The other stories in this section render each
        one.
      </Lead>
      <SiteLink path="guides/composition/">Rendering as another element</SiteLink>

      <SectionTitle>Contributor contract</SectionTitle>
      <Note>
        Which component may expose which of the three is decided in{' '}
        <code className="text-xs">
          .claude/rules/component-api-conventions.md §"asChild vs *Variants()"
        </code>{' '}
        and <code className="text-xs">.claude/rules/component-architecture.md</code>.
      </Note>
    </div>
  ),
}

/**
 * `asChild` — make a non-`<button>` element behave as a Button. Radix
 * `Slot` merges Button's `className` and forwards its props / ref onto the
 * single child. The child authors its own inner content (including any
 * icon), because Button renders only `children` in `asChild` mode.
 */
export const ButtonAsLink: Story = {
  name: 'asChild — Button as a link',
  render: () => (
    <div className="p-8">
      <SectionTitle>asChild — Button as a link</SectionTitle>
      <Note>
        {'<Button asChild><a href="…">…</a></Button>'} — the anchor receives Button styling and
        forwarded props / ref. The icon is authored inside the anchor;{' '}
        <code className="text-xs">asChild</code> does not project Button's{' '}
        <code className="text-xs">icon</code> prop.
      </Note>
      <Block title="Rendered">
        <Button asChild>
          <a href="#button-as-link">Primary link</a>
        </Button>
        <Button asChild variant="secondary">
          <a href="#button-as-link">Secondary link</a>
        </Button>
        <Button asChild>
          <a href="#button-as-link">
            With icon <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </Block>
    </div>
  ),
}

/**
 * `buttonVariants()` — only the class string. The consumer's element keeps
 * its full native typing, and it works in any context (SSR HTML, email,
 * framework Link) because nothing React-specific is involved.
 */
export const LinkWithButtonVariants: Story = {
  name: 'buttonVariants() — class only',
  render: () => (
    <div className="p-8">
      <SectionTitle>buttonVariants() — class only</SectionTitle>
      <Note>
        {'<a className={buttonVariants({ variant })}>…</a>'} — identical DOM, no prop forwarding,
        fully typed. Works outside React too (server-rendered HTML, email).
      </Note>
      <Block title="Rendered">
        <a href="#link-variants" className={buttonVariants({ variant: 'primary' })}>
          Primary
        </a>
        <a href="#link-variants" className={buttonVariants({ variant: 'secondary' })}>
          Secondary
        </a>
        <a href="#link-variants" className={buttonVariants({ variant: 'destructive', size: 'sm' })}>
          Destructive sm
        </a>
      </Block>
    </div>
  ),
}

/**
 * `Text` polymorphism — `as` swaps the semantic tag; `textVariants()` puts
 * Text styling on an arbitrary element. `Text` does **not** expose
 * `asChild` (removed in v0.11.0).
 */
export const TextPolymorphism: Story = {
  name: 'Text — as vs textVariants()',
  render: () => (
    <div className="p-8">
      <SectionTitle>Text — as vs textVariants()</SectionTitle>
      <Note>`as` for a semantic tag swap; `textVariants()` for an arbitrary element.</Note>
      <div className="flex flex-col gap-4">
        <Block title="as — semantic tag swap">
          <Text as="h2" variant="heading" size="lg">
            Heading rendered as &lt;h2&gt;
          </Text>
          <Text as="span" color="muted">
            Body rendered as &lt;span&gt;
          </Text>
        </Block>
        <Block title="textVariants() — styling on an arbitrary element">
          <a href="#text-variants" className={textVariants({ variant: 'body', color: 'info' })}>
            An anchor styled with textVariants()
          </a>
        </Block>
      </div>
    </div>
  ),
}
