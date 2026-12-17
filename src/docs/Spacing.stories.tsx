import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../components/lv1/Button/Button'
import { Field } from '../components/lv1/Field/Field'
import { Input } from '../components/lv1/Input/Input'
import { Lead, Note, PageTitle, SectionTitle, SiteLink, SubsectionTitle } from './docs-ui'

const meta: Meta = {
  title: 'Tokens/Spacing',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

/**
 * The 4px-base spacing scale, sourced verbatim from `src/core/tokens/spacing.css`.
 *
 * `tier` records whether the token is registered in the public-token
 * registrar (`src/styles/public-tokens.css`). `public` tokens are listed in the
 * published manifest and are the ones to use. `not public` tokens (the half
 * steps and some intermediate values) are declared in the CSS, but no component
 * uses them and the manifest does not list them.
 */
const SPACING_TOKENS = [
  { token: 'px', value: '1px', px: '1px', tier: 'public' },
  { token: '0', value: '0', px: '0px', tier: 'public' },
  { token: '0-5', value: '0.125rem', px: '2px', tier: 'not public' },
  { token: '1', value: '0.25rem', px: '4px', tier: 'public' },
  { token: '1-5', value: '0.375rem', px: '6px', tier: 'not public' },
  { token: '2', value: '0.5rem', px: '8px', tier: 'public' },
  { token: '2-5', value: '0.625rem', px: '10px', tier: 'not public' },
  { token: '3', value: '0.75rem', px: '12px', tier: 'public' },
  { token: '3-5', value: '0.875rem', px: '14px', tier: 'not public' },
  { token: '4', value: '1rem', px: '16px', tier: 'public' },
  { token: '5', value: '1.25rem', px: '20px', tier: 'public' },
  { token: '6', value: '1.5rem', px: '24px', tier: 'public' },
  { token: '7', value: '1.75rem', px: '28px', tier: 'not public' },
  { token: '8', value: '2rem', px: '32px', tier: 'public' },
  { token: '9', value: '2.25rem', px: '36px', tier: 'not public' },
  { token: '10', value: '2.5rem', px: '40px', tier: 'public' },
  { token: '12', value: '3rem', px: '48px', tier: 'public' },
  { token: '14', value: '3.5rem', px: '56px', tier: 'not public' },
  { token: '16', value: '4rem', px: '64px', tier: 'public' },
  { token: '20', value: '5rem', px: '80px', tier: 'public' },
  { token: '24', value: '6rem', px: '96px', tier: 'public' },
] as const

const TierBadge = ({ tier }: { tier: 'public' | 'not public' }) =>
  tier === 'public' ? (
    <span className="rounded-full bg-success-subtle px-2 py-0.5 text-xs font-medium text-success-emphasis">
      public
    </span>
  ) : (
    <span className="rounded-full bg-warning-subtle px-2 py-0.5 text-xs font-medium text-warning-emphasis">
      not public
    </span>
  )

const SpacingRow = ({
  token,
  value,
  px,
  tier,
}: {
  token: string
  value: string
  px: string
  tier: 'public' | 'not public'
}) => (
  <div className="flex items-center gap-4 py-3 border-b border-border last:border-b-0">
    <div className="w-32 shrink-0">
      <p className="text-sm font-medium text-foreground font-mono">--spacing-{token}</p>
    </div>
    <div className="w-24 shrink-0 text-xs text-foreground-muted font-mono">
      {px} / {value}
    </div>
    <div className="w-20 shrink-0">
      <TierBadge tier={tier} />
    </div>
    <div className="flex-1">
      <div className="h-4 bg-theme-500" style={{ width: px }} />
    </div>
  </div>
)

export const SpacingScale: Story = {
  name: 'Spacing Scale',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Spacing</PageTitle>
      <Lead>
        The spacing scale on a 4px base, defined in <code>src/core/tokens/spacing.css</code>.
      </Lead>
      <SiteLink path="foundations/spacing/">Spacing</SiteLink>

      <SectionTitle>Full scale</SectionTitle>
      <Note>
        <strong>public</strong> tokens are the ones to use. <strong>not public</strong> tokens are
        declared in the CSS, but the manifest does not list them and no component uses them.
      </Note>
      <div className="border border-border rounded-xl px-5">
        {SPACING_TOKENS.map((t) => (
          <SpacingRow key={t.token} {...t} />
        ))}
      </div>
    </div>
  ),
}

const RecommendBlock = ({
  heading,
  note,
  values,
}: {
  heading: string
  note: string
  values: { step: string; px: string }[]
}) => (
  <div className="mb-6">
    <SubsectionTitle>{heading}</SubsectionTitle>
    <Note>{note}</Note>
    <div className="flex flex-wrap items-end gap-4">
      {values.map((v) => (
        <div key={v.step} className="flex flex-col items-center gap-1">
          <div className="h-6 bg-theme-500" style={{ width: v.px }} />
          <span className="text-xs font-mono text-foreground">--spacing-{v.step}</span>
          <span className="text-[10px] font-mono text-foreground-muted">{v.px}</span>
        </div>
      ))}
    </div>
  </div>
)

export const RecommendedScale: Story = {
  name: 'Recommended Scale',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Recommended scale</PageTitle>
      <Lead>The steps to reach for inside a component, and between components.</Lead>

      <RecommendBlock
        heading="Inner spacing — gap, padding"
        note="Spacing between elements inside a component or a tight group."
        values={[
          { step: '1', px: '4px' },
          { step: '2', px: '8px' },
          { step: '3', px: '12px' },
          { step: '4', px: '16px' },
          { step: '6', px: '24px' },
          { step: '8', px: '32px' },
        ]}
      />

      <RecommendBlock
        heading="Outer spacing — margin, section gaps"
        note="Spacing between components and between page sections."
        values={[
          { step: '4', px: '16px' },
          { step: '6', px: '24px' },
          { step: '8', px: '32px' },
          { step: '12', px: '48px' },
          { step: '16', px: '64px' },
        ]}
      />

      <SectionTitle>Live example</SectionTitle>
      <Note>The same Button row at three inner-spacing steps.</Note>
      <div className="flex flex-col gap-6">
        {(['2', '4', '6'] as const).map((step) => (
          <div key={step}>
            <p className="text-xs font-mono text-foreground-muted mb-2">--spacing-{step}</p>
            <div className="flex" style={{ gap: `var(--spacing-${step})` }}>
              <Button>Save</Button>
              <Button variant="secondary">Cancel</Button>
              <Button variant="tertiary">Reset</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
}

export const Examples: Story = {
  name: 'Examples',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Do &amp; Don't</PageTitle>
      <Lead>
        Both rows render, so nothing stops an off-scale value. The left column stays on the scale;
        the right column does not.
      </Lead>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <SubsectionTitle>✅ On the scale</SubsectionTitle>
          <Note>
            <code>--spacing-2</code> / <code>--spacing-4</code>
          </Note>
          <div className="flex gap-2 p-4 rounded-lg border border-success bg-success-subtle">
            <Button>OK</Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        </div>

        <div>
          <SubsectionTitle>❌ Off-scale</SubsectionTitle>
          <Note>
            <code>28px</code> / <code>36px</code>
          </Note>
          <div className="flex gap-7 p-9 rounded-lg border border-warning bg-warning-subtle">
            <Button>OK</Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        </div>
      </div>

      <SectionTitle>Form layout</SectionTitle>
      <Note>
        <code>--spacing-4</code> between the fields and <code>--spacing-2</code> inside the action
        row.
      </Note>
      <div className="flex flex-col gap-4 rounded-lg border border-border p-6">
        <Field label="Email" description="We'll never share it.">
          <Input type="email" placeholder="you@example.com" />
        </Field>
        <Field label="Password">
          <Input type="password" placeholder="••••••••" />
        </Field>
        <div className="flex gap-2">
          <Button>Sign in</Button>
          <Button variant="tertiary">Cancel</Button>
        </div>
      </div>
    </div>
  ),
}

const HALF_STEPS = [
  { token: '0-5', value: '0.125rem', px: '2px' },
  { token: '1-5', value: '0.375rem', px: '6px' },
  { token: '2-5', value: '0.625rem', px: '10px' },
  { token: '3-5', value: '0.875rem', px: '14px' },
] as const

export const HalfSteps: Story = {
  name: 'Half Steps',
  render: () => (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <PageTitle>Half steps</PageTitle>
      <Lead>
        <code>--spacing-0-5</code> through <code>--spacing-3-5</code> are{' '}
        <strong>not public</strong>: the manifest does not list them, and no component uses them. Do
        not use them in application code.
      </Lead>

      <div className="border border-border rounded-xl px-5">
        {HALF_STEPS.map((h) => (
          <SpacingRow key={h.token} token={h.token} value={h.value} px={h.px} tier="not public" />
        ))}
      </div>
    </div>
  ),
}
