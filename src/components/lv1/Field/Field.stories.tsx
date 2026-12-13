import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '../Checkbox/Checkbox'
import { Input } from '../Input/Input'
import { Radio, RadioGroup } from '../Radio/Radio'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../Select/Select'
import { Switch } from '../Switch/Switch'
import { Textarea } from '../Textarea/Textarea'
import { TooltipProvider } from '../Tooltip/Tooltip'
import { Field } from './Field'

const meta: Meta<typeof Field> = {
  title: 'Components/lv1/Field',
  component: Field,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider delayDuration={100}>
        <Story />
      </TooltipProvider>
    ),
  ],
  argTypes: {
    label: {
      description: 'Label text for the field.',
      control: 'text',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    description: {
      description: 'Description text displayed above the input.',
      control: 'text',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    requiredLabel: {
      description:
        'Wording shown as a badge when the field is required. The * is shown when it is not given. An empty string counts as not given. Text only.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    optionalLabel: {
      description:
        'Wording shown as a badge when the field is not required. An empty string shows nothing. Text only.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    tooltip: {
      description: 'Tooltip content displayed on hover of info icon next to label.',
      control: 'text',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    error: {
      description: 'Error message to display.',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    isError: {
      description: 'Explicitly set error state. If not provided, derived from error prop presence.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
    required: {
      description: 'Show required indicator (*).',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      description: 'Disable the field. Propagates to child components via context.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    flexGrow: {
      description: 'Flex grow factor for layout within FieldSet.',
      control: 'select',
      options: [undefined, 0, 1],
      table: {
        type: { summary: '0 | 1' },
      },
    },
    flexShrink: {
      description: 'Flex shrink factor for layout within FieldSet.',
      control: 'select',
      options: [undefined, 0, 1],
      table: {
        type: { summary: '0 | 1' },
      },
    },
    flexBasis: {
      description: 'Flex basis for layout within FieldSet (CSS value).',
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Field>

export const Playground: Story = {
  name: 'Playground',
  args: {
    label: 'Email',
    description: "We'll never share your email.",
  },
  render: (args) => (
    <Field {...args}>
      <Input placeholder="you@example.com" />
    </Field>
  ),
}

export const WithInput: Story = {
  name: 'With Input',
  render: () => (
    <div className="flex flex-col gap-6 w-80">
      <Field label="Username" description="Choose a unique username.">
        <Input placeholder="johndoe" />
      </Field>
      <Field label="Email" required>
        <Input type="email" placeholder="you@example.com" />
      </Field>
    </div>
  ),
}

export const WithTextarea: Story = {
  name: 'With Textarea',
  render: () => (
    <div className="w-80">
      <Field label="Bio" description="Tell us about yourself.">
        <Textarea placeholder="Write something..." />
      </Field>
    </div>
  ),
}

export const WithSelect: Story = {
  name: 'With Select',
  render: () => (
    <div className="w-80">
      <Field label="Country" description="Select your country.">
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select a country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="uk">United Kingdom</SelectItem>
            <SelectItem value="jp">Japan</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </div>
  ),
}

export const WithCheckbox: Story = {
  name: 'With Checkbox',
  render: () => (
    <div className="w-80">
      <Field label="Interests" description="Select your interests.">
        <div className="flex flex-col gap-2">
          <Checkbox label="Technology" />
          <Checkbox label="Design" />
          <Checkbox label="Business" />
        </div>
      </Field>
    </div>
  ),
}

export const WithSwitch: Story = {
  name: 'With Switch',
  render: () => (
    <div className="w-80">
      <Field label="Notifications" description="Enable push notifications.">
        <Switch />
      </Field>
    </div>
  ),
}

export const WithRadioGroup: Story = {
  name: 'With RadioGroup',
  render: () => (
    <div className="w-80">
      <Field label="Plan" description="Choose your subscription plan.">
        <RadioGroup defaultValue="free">
          <Radio value="free" label="Free" />
          <Radio value="pro" label="Pro" />
          <Radio value="enterprise" label="Enterprise" />
        </RadioGroup>
      </Field>
    </div>
  ),
}

export const WithTooltip: Story = {
  name: 'With Tooltip',
  render: () => (
    <div className="flex flex-col gap-6 w-80">
      <Field label="Email" tooltip="Used for account recovery and important notifications.">
        <Input type="email" placeholder="you@example.com" />
      </Field>
      <Field
        label="Password"
        description="Must be at least 8 characters."
        tooltip="Use a mix of letters, numbers, and symbols for better security."
        required
      >
        <Input type="password" placeholder="Enter password" />
      </Field>
    </div>
  ),
}

export const ErrorState: Story = {
  name: 'Error',
  render: () => (
    <div className="flex flex-col gap-6 w-80">
      <Field label="Email" error="Please enter a valid email address.">
        <Input type="email" defaultValue="invalid-email" />
      </Field>
      <Field label="Password" error="Password must be at least 8 characters." required>
        <Input type="password" defaultValue="123" />
      </Field>
    </div>
  ),
}

export const Disabled: Story = {
  name: 'Disabled',
  render: () => (
    <div className="flex flex-col gap-6 w-80">
      <Field label="Username" description="This field is disabled." disabled>
        <Input placeholder="johndoe" />
      </Field>
      <Field label="Notifications" disabled>
        <Switch />
      </Field>
    </div>
  ),
}

export const Required: Story = {
  name: 'Required',
  render: () => (
    <div className="flex flex-col gap-6 w-80">
      <Field label="Full Name" required>
        <Input placeholder="John Doe" />
      </Field>
      <Field label="Email" required description="Required field.">
        <Input type="email" placeholder="you@example.com" />
      </Field>
    </div>
  ),
}

export const LabelUsagePatterns: Story = {
  name: 'Label Usage Patterns',
  render: () => (
    <div className="flex flex-col gap-8 w-96">
      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          Checkbox Group: Field.label for group, Checkbox.label for options
        </h3>
        <Field label="Notification settings" description="Select all that apply.">
          <div className="flex flex-col gap-2">
            <Checkbox label="Email notifications" />
            <Checkbox label="Push notifications" />
            <Checkbox label="SMS notifications" />
          </div>
        </Field>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          RadioGroup: Field.label for group, Radio.label for options
        </h3>
        <Field label="Subscription plan" description="Choose one plan.">
          <RadioGroup defaultValue="free">
            <Radio value="free" label="Free - Basic features" />
            <Radio value="pro" label="Pro - Advanced features" />
            <Radio value="enterprise" label="Enterprise - Custom solutions" />
          </RadioGroup>
        </Field>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          Switch: Field.label only (single toggle)
        </h3>
        <Field label="Enable dark mode" description="Apply dark theme to the interface.">
          <Switch />
        </Field>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          Checkbox: Field.label only (single option)
        </h3>
        <Field label="Accept the terms" description="Required to continue.">
          <Checkbox />
        </Field>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground-muted mb-3">
          Standalone (without Field): Use component label
        </h3>
        <div className="flex flex-col gap-2">
          <Checkbox label="Remember me" />
          <Switch label="Dark mode" />
        </div>
      </div>
    </div>
  ),
}

export const RequiredBadge: Story = {
  name: 'Required Badge',
  parameters: {
    docs: {
      description: {
        story:
          'With `required`, `requiredLabel` replaces the `*` with a red Badge. The wording comes from the caller (the second Name field shows a Japanese label). On a control that gets no `aria-required` from Field (`DateCalendar` / `DateRangeCalendar`, a custom control), swapping the `*` for the badge leaves "required" out of the name: pass the wording with `aria-describedby`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-8 w-96">
      <Field label="Full Name" required>
        <Input placeholder="Default marker (*)" />
      </Field>
      <Field label="Full Name" required requiredLabel="Required">
        <Input placeholder="requiredLabel (red)" />
      </Field>
      <Field label="Name" required requiredLabel="必須">
        <Input placeholder="requiredLabel, Japanese wording" />
      </Field>
      <Field
        label="Password"
        description="Must be at least 8 characters."
        tooltip="Use a mix of letters, numbers, and symbols."
        required
        requiredLabel="Required"
      >
        <Input type="password" placeholder="Enter password" />
      </Field>
      <Field
        label="Email"
        error="Please enter a valid email address."
        required
        requiredLabel="Required"
      >
        <Input type="email" defaultValue="invalid-email" />
      </Field>
    </div>
  ),
}

export const OptionalConvention: Story = {
  name: 'Optional Convention',
  parameters: {
    docs: {
      description: {
        story:
          'When most fields are required, mark the optional ones. Put `required` on the control itself (not on `Field`, which would show the `*`): it sets `aria-required` and native validation. Only the optional field gets `optionalLabel`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-8 w-96">
      <Field label="Name">
        <Input required placeholder="required on the control" />
      </Field>
      <Field label="Email">
        <Input required type="email" placeholder="required on the control" />
      </Field>
      <Field label="Phone" optionalLabel="Optional">
        <Input type="tel" placeholder="optional (neutral)" />
      </Field>
    </div>
  ),
}

export const RequiredAndOptionalBadges: Story = {
  name: 'Required and Optional Badges',
  parameters: {
    docs: {
      description: {
        story:
          'Use one convention per form: mark the required fields (`required` + `requiredLabel`) or the optional ones (`optionalLabel`), whichever are fewer, and never both. The badges are `aria-hidden`; required is announced through `aria-required`. This story shows both only to compare the two looks.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-8 w-96">
      <Field label="Name" required requiredLabel="Required">
        <Input placeholder="required (red)" />
      </Field>
      <Field label="Phone" optionalLabel="Optional">
        <Input type="tel" placeholder="optional (neutral)" />
      </Field>
      <Field label="Company" optionalLabel="Optional" description="Shown on your invoice.">
        <Input placeholder="optional (neutral)" />
      </Field>
    </div>
  ),
}
