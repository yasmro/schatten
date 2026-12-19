import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactNode, useState } from 'react'
import { Button } from '../components/lv1/Button/Button'
import { Dialog } from '../components/lv1/Dialog/Dialog'
import { Field } from '../components/lv1/Field/Field'
import { Input } from '../components/lv1/Input/Input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/lv1/Select/Select'
import { toast } from '../components/lv1/Toast/Toast'
import { Toaster } from '../components/lv1/Toast/Toaster'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../components/lv1/Tooltip/Tooltip'
import { Lead, Note, PageTitle, SectionTitle, SiteLink, SubsectionTitle } from './docs-ui'

/*
 * Patterns/Testing — live demos of the contract in
 * `.claude/rules/component-testid-guideline.md` (#106): `...props` pass-through,
 * the compound path (Select), the trigger caveat (Tooltip), Portal-rendered
 * content, and the curated-props exceptions (Dialog / Toast). How a consumer
 * writes the tests is on the site (`guides/testing/`).
 *
 * Prose is rendered INLINE in each story (the `Patterns/*` convention), NOT via
 * `parameters.docs.description.*`. These hand-built pages run in Canvas with
 * `layout: 'fullscreen'` and carry no `autodocs` tag, so there is no Docs page
 * for `description.*` to render on — inline JSX is the only reliably-visible
 * surface. See storybook-guideline.md "Hand-built docs pages — render prose
 * inline".
 *
 * Ships WITHOUT a `*.vrt.spec.ts` by design: this page composes components whose
 * visual contract is already pinned by their own VRT, and every `Patterns/*`
 * sibling (Form States / Accessibility / Form Composition) is VRT-less too. The
 * subject of this page is the testid plumbing, not a new visual. See
 * vrt-spec-guideline.md "docs / token stories — VRT only when there is a genuine
 * visual contract".
 */
const meta: Meta = {
  title: 'Patterns/Testing',
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj

const Page = ({ children }: { children: ReactNode }) => (
  <div className="max-w-3xl mx-auto px-8 py-12">{children}</div>
)

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded bg-surface px-1 py-0.5 font-mono text-[0.85em] text-foreground">
    {children}
  </code>
)

const Demo = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="border border-border rounded-lg p-4 mb-4">
    <h3 className="text-xs font-semibold text-foreground-muted uppercase tracking-wide mb-3">
      {label}
    </h3>
    <div className="flex flex-wrap items-center gap-4">{children}</div>
  </div>
)

/** Entry page: the site link and the contributor contract. */
export const Overview: Story = {
  name: 'Overview',
  render: () => (
    <Page>
      <PageTitle>Testing</PageTitle>
      <Lead>
        Live demos of where a <Code>data-testid</Code> lands on Schatten components. Open DevTools
        and inspect each one.
      </Lead>
      <SiteLink path="guides/testing/">Testing</SiteLink>

      <SectionTitle>Contributor contract</SectionTitle>
      <Note>
        The implementer-facing source of truth is{' '}
        <Code>.claude/rules/component-testid-guideline.md</Code>: forward{' '}
        <Code>{'{...props}'}</Code> to the root element, and never emit a <Code>data-testid</Code>{' '}
        from inside the library. These demos follow it; when the two disagree, the rule wins.
      </Note>
    </Page>
  ),
}

/**
 * §1 — Root pass-through. Every component spreads `...props` onto its root, so
 * `data-testid` (and `data-cy`, `data-test`, …) ride straight through.
 */
export const RootPassThrough: Story = {
  name: '1. data-testid on the root',
  render: () => (
    <Page>
      <PageTitle>1. data-testid on the root</PageTitle>
      <Lead>
        The component spreads <Code>{'{...props}'}</Code> onto its root, so the attribute is on the
        native <Code>&lt;button&gt;</Code>. <Code>data-cy</Code> and any other attribute work the
        same way.
      </Lead>

      <Demo label="A button with a testid">
        <Button data-testid="submit-btn">Save</Button>
      </Demo>
    </Page>
  ),
}

/**
 * §2 — Compound components. Each named sub-component forwards its own props, so
 * every part can carry an independent testid. Select is the canonical example.
 */
export const CompoundComponents: Story = {
  name: '2. Compound components',
  render: () => (
    <Page>
      <PageTitle>2. Compound components</PageTitle>
      <Lead>Each part forwards its own props, so every part takes its own testid.</Lead>

      <Demo label="Select with a testid on every part (open it)">
        <Select>
          <SelectTrigger aria-label="Country" data-testid="country-trigger" className="w-56">
            <SelectValue placeholder="Country" />
          </SelectTrigger>
          <SelectContent data-testid="country-content">
            <SelectItem value="jp" data-testid="country-item-jp">
              Japan
            </SelectItem>
            <SelectItem value="us" data-testid="country-item-us">
              United States
            </SelectItem>
          </SelectContent>
        </Select>
      </Demo>
    </Page>
  ),
}

/**
 * §3 — asChild caveat. A Trigger whose child is an element merges its props onto
 * that child (Radix Slot), so the testid lands on the child, not on a wrapper.
 */
export const AsChildCaveat: Story = {
  name: '3. asChild trigger caveat',
  render: () => (
    <Page>
      <PageTitle>3. asChild trigger caveat</PageTitle>
      <Lead>
        When the child of <Code>TooltipTrigger</Code> is an element, the trigger merges its props
        onto that child, so the testid lands on <em>your</em> element. When the child is text, the
        trigger renders a <Code>&lt;button&gt;</Code> and the testid is on it.
      </Lead>

      <Demo label="Text child → Schatten renders the button → testid on it (hover)">
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger data-testid="help-text">Hover for help</TooltipTrigger>
            <TooltipContent>Saved drafts stay for 30 days.</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </Demo>

      <Demo label="Element child → asChild merges testid onto your Button (hover)">
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger data-testid="help-element">
              <Button variant="secondary">Help</Button>
            </TooltipTrigger>
            <TooltipContent>Saved drafts stay for 30 days.</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </Demo>
    </Page>
  ),
}

/**
 * §4 — Portal content. SelectContent / TooltipContent render into document.body,
 * outside the component subtree. Put the testid on the Content, scope from page.
 */
export const PortalContent: Story = {
  name: '4. Portal-rendered content',
  render: () => (
    <Page>
      <PageTitle>4. Portal-rendered content</PageTitle>
      <Lead>
        The listbox is added to the end of <Code>document.body</Code>, outside the trigger and
        outside <Code>#storybook-root</Code>. Its testid goes on <Code>SelectContent</Code>, and a
        query has to start from the page.
      </Lead>

      <Demo label="Open the select — the listbox is portaled to body">
        <Select>
          <SelectTrigger aria-label="Fruit" data-testid="fruit-trigger" className="w-56">
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent data-testid="fruit-content">
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
          </SelectContent>
        </Select>
      </Demo>
    </Page>
  ),
}

function DialogTestidDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button data-testid="delete-open" onClick={() => setOpen(true)}>
        Delete account
      </Button>
      <Dialog
        isOpen={open}
        onOpenChange={setOpen}
        title="Delete account"
        description="This action cannot be undone."
        actionButton={{
          label: 'Delete',
          variant: 'destructive',
          onClick: () => setOpen(false),
        }}
        cancelButton={{ label: 'Cancel' }}
      >
        <p data-testid="delete-message">Are you sure you want to delete your account?</p>
      </Dialog>
    </>
  )
}

function ToastTestidDemo() {
  return (
    <>
      <Button onClick={() => toast({ title: 'Saved successfully', variant: 'success' })}>
        Save
      </Button>
      <Toaster />
    </>
  )
}

/**
 * §5 — Curated-props exceptions. Dialog and Toast expose a curated prop surface
 * (no `...rest` pass-through). Address their children / their role instead.
 */
export const CuratedPropsExceptions: Story = {
  name: '5. Curated-props components',
  render: () => (
    <Page>
      <PageTitle>5. Curated-props components</PageTitle>
      <Lead>
        Dialog and Toast do <strong>not</strong> forward unknown attributes, and neither do Field
        and FieldSet.
      </Lead>

      <SubsectionTitle>Dialog — put the testid on your children</SubsectionTitle>
      <Note>
        The testid is on the paragraph passed as <Code>children</Code>. The frame is found with{' '}
        <Code>{"getByRole('dialog', { name })"}</Code>.
      </Note>
      <Demo label="Open the dialog (rendered into a Portal)">
        <DialogTestidDemo />
      </Demo>

      <SubsectionTitle>Toast — imperative, so query by text</SubsectionTitle>
      <Note>
        <Code>{'toast({ … })'}</Code> takes no JSX, so there is no element to put a testid on, and
        the toast element has <strong>no role</strong>: Sonner announces its content through a
        separate live region. Query by the text, or by <Code>li[data-sonner-toast]</Code> for the
        element itself.
      </Note>
      <Demo label="Fire a toast">
        <ToastTestidDemo />
      </Demo>
    </Page>
  ),
}

/** §6 — Form fields. The testid goes on the input passed as a child. */
export const FormFields: Story = {
  name: '6. Form fields',
  render: () => (
    <Page>
      <PageTitle>6. Form fields</PageTitle>
      <Lead>Field does not forward a testid, so it goes on the input passed as a child.</Lead>

      <Demo label="Field + Input with a testid">
        <Field label="Email" error="Enter a valid email address." className="w-72">
          <Input type="email" data-testid="email-input" defaultValue="not-an-email" />
        </Field>
      </Demo>
    </Page>
  ),
}
