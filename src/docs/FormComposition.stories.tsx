import type { Meta, StoryObj } from '@storybook/react-vite'
import { type FormEvent, useState } from 'react'
import { Button } from '../components/lv1/Button/Button'
import { Checkbox } from '../components/lv1/Checkbox/Checkbox'
import { Field } from '../components/lv1/Field/Field'
import { FieldSet } from '../components/lv1/FieldSet/FieldSet'
import { Input } from '../components/lv1/Input/Input'
import { Radio, RadioGroup } from '../components/lv1/Radio/Radio'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/lv1/Select/Select'
import { Switch } from '../components/lv1/Switch/Switch'
import { Note, SiteLink } from './docs-ui'

/*
 * Live samples of forms composed out of Field / FieldSet plus the lv1 form
 * controls. How to compose one, including react-hook-form, is on the site
 * (`guides/form-composition/`). Third page under the `Patterns/` group (after `Form States`
 * and `Composition with asChild`).
 *
 * Prose is rendered INLINE in each story (the `Patterns/Form States` pattern),
 * NOT via `parameters.docs.description.*`. These hand-built docs pages are
 * consumed in Canvas with `layout: 'fullscreen'` and carry no `autodocs` tag,
 * so there is no Docs page for `description.*` to render on — inline JSX is the
 * only reliably-visible surface. See storybook-guideline.md "Hand-built docs
 * pages (Patterns / Tokens) — render prose inline".
 *
 * No VRT spec by design: this page composes components whose visual contract is
 * already pinned by their own VRT, and the closest sibling (`Form States`)
 * ships without VRT too. See vrt-spec-guideline.md.
 */
const meta: Meta = {
  title: 'Patterns/Form Composition',
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj

export const BasicField: Story = {
  name: '1. Field basics',
  render: () => (
    <div className="mx-auto mt-12 flex w-96 flex-col gap-4">
      <SiteLink path="guides/form-composition/">Form composition</SiteLink>
      <Note>
        The label, the description and <code className="text-xs">aria-required</code> on the input
        all come from the Field.
      </Note>
      <Field label="Email" description="Used when you sign in" required>
        <Input type="email" placeholder="you@example.com" />
      </Field>
    </div>
  ),
}

export const FieldWithError: Story = {
  name: '2. Error state',
  render: () => (
    <div className="mx-auto mt-12 flex w-96 flex-col gap-4">
      <Note>
        <code className="text-xs">error</code> on the Field sets{' '}
        <code className="text-xs">aria-invalid="true"</code> and{' '}
        <code className="text-xs">aria-describedby</code> on the input.{' '}
        <code className="text-xs">isError={'{false}'}</code> on the input does not clear it.
      </Note>
      <Field label="Email" error="Enter a valid email address" required>
        <Input type="email" defaultValue="invalid-email" />
      </Field>
    </div>
  ),
}

export const FieldSetGrouping: Story = {
  name: '3. Grouping with FieldSet',
  render: () => (
    <div className="mx-auto mt-12 w-96">
      <Note>
        A FieldSet with a nested <code className="text-xs">direction="row"</code> FieldSet that lays
        two fields side by side.
      </Note>
      <FieldSet legend="Shipping address" description="Where we deliver">
        <Field label="Street" required>
          <Input placeholder="1-2-3 Minato" />
        </Field>
        <FieldSet direction="row">
          <Field label="City" required flexGrow={1}>
            <Input placeholder="Minato" />
          </Field>
          <Field label="Postal code" required flexShrink={0}>
            <Input placeholder="100-0001" className="w-32" />
          </Field>
        </FieldSet>
        <Field label="Country">
          <Select defaultValue="jp">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="jp">Japan</SelectItem>
              <SelectItem value="us">United States</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </FieldSet>
    </div>
  ),
}

export const CheckboxRadioSwitch: Story = {
  name: '4. Checkbox / Radio / Switch',
  render: () => (
    <div className="mx-auto mt-12 w-96">
      <Note>
        Several Checkboxes or Switches sit directly under a FieldSet, because each has its own
        label. A RadioGroup sits in one Field, which names the group.
      </Note>
      <div className="flex flex-col gap-8">
        {/* Checkbox owns its label — place under FieldSet, not Field */}
        <FieldSet legend="Notifications" description="Choose any">
          <Checkbox label="Email" defaultChecked />
          <Checkbox label="SMS" />
          <Checkbox label="Push" defaultChecked />
        </FieldSet>

        {/* Radio is wrapped in RadioGroup, then Field gives the group a label */}
        <Field label="Plan" required>
          <RadioGroup defaultValue="pro">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
            <Radio value="enterprise" label="Enterprise" />
          </RadioGroup>
        </Field>

        {/* Switch owns its label too */}
        <FieldSet legend="Display">
          <Switch label="Dark mode" />
          <Switch label="High contrast" />
        </FieldSet>
      </div>
    </div>
  ),
}

export const CompleteSignUpForm: Story = {
  name: '5. Complete sign-up form',
  render: () => {
    const [submitting, setSubmitting] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      const password = data.get('password')
      const next: Record<string, string> = {}
      if (!data.get('email')) next.email = 'Email is required'
      if (!password) next.password = 'Password is required'
      else if (password !== data.get('passwordConfirm'))
        next.passwordConfirm = 'Passwords do not match'
      setErrors(next)
      if (Object.keys(next).length === 0) {
        setSubmitting(true)
        // Simulate an async request so the loading / disabled state is visible.
        setTimeout(() => setSubmitting(false), 1200)
      }
    }

    return (
      <div className="mx-auto mt-12 w-96">
        <Note>
          Submit it empty to see the errors, then filled in to see the disabled and loading states
          while a simulated request runs.
        </Note>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Email" required error={errors.email}>
            <Input type="email" name="email" disabled={submitting} />
          </Field>
          <Field label="Password" required error={errors.password}>
            <Input type="password" name="password" disabled={submitting} />
          </Field>
          <Field label="Password (confirm)" required error={errors.passwordConfirm}>
            <Input type="password" name="passwordConfirm" disabled={submitting} />
          </Field>
          <Checkbox label="I agree to the terms" name="agree" disabled={submitting} />
          <Button type="submit" isLoading={submitting} className="self-start">
            Sign up
          </Button>
        </form>
      </div>
    )
  },
}
