import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button } from '../Button'
import { Field } from '../Field'
import { Text } from '../Text'
import { TagsInput } from './TagsInput'

/**
 * TagsInput — one field that holds a list of tags and an input. Press Enter or
 * type a delimiter (`,` by default) to turn the typed word into a `Tag`. Remove a
 * tag with its × button, or with Backspace in an empty input. The value is a
 * `string[]`.
 *
 * Every tag's remove button is in the Tab order. After a tag is removed, focus
 * returns to the input. Enter with an empty input does not stop the form from
 * submitting.
 *
 * A word that is not added (a duplicate, over `maxTags`, refused by `validate`)
 * stays in the input.
 */
const meta: Meta<typeof TagsInput> = {
  title: 'Components/lv1/TagsInput',
  component: TagsInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: '24rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    value: {
      description: 'The tags (controlled).',
      control: false,
      table: { type: { summary: 'string[]' } },
    },
    defaultValue: {
      description: 'The initial tags (uncontrolled). A form reset returns to it.',
      control: 'object',
      table: { type: { summary: 'string[]' } },
    },
    onValueChange: {
      description: 'Called with the new tags when a tag is added or removed.',
      control: false,
      table: { type: { summary: '(value: string[]) => void' } },
    },
    delimiters: {
      description:
        'Characters that turn the typed text into a tag as soon as they are typed. Enter always does. Pasted text is split on these, a newline and a tab. The first one joins the refused words that stay in the input.',
      control: 'object',
      table: { type: { summary: 'string[]' }, defaultValue: { summary: "[',']" } },
    },
    maxTags: {
      description:
        'Maximum number of tags. A tag over the limit is not added and stays in the input.',
      control: 'number',
      table: { type: { summary: 'number' } },
    },
    allowDuplicates: {
      description: 'Allow the same tag twice.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    validate: {
      description: 'Return false to keep a tag out.',
      control: false,
      table: { type: { summary: '(tag: string) => boolean' } },
    },
    onReject: {
      description:
        'Called for each tag that is not added, with the reason. The refused text stays in the input.',
      control: false,
      table: {
        type: { summary: "(tag: string, reason: 'duplicate' | 'max' | 'invalid') => void" },
      },
    },
    addOnBlur: {
      description: 'Turn the typed text into a tag when the input loses focus.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
    },
    size: {
      description: 'Size of the field.',
      control: 'select',
      options: ['sm', 'md', 'lg'],
      table: { type: { summary: '"sm" | "md" | "lg"' }, defaultValue: { summary: 'md' } },
    },
    isError: {
      description: 'Displays the field in an error state.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    labels: {
      description: 'Overrides for the English wording read out by assistive technology.',
      control: false,
      table: { type: { summary: 'Partial<TagsInputLabels>' } },
    },
    name: {
      description: 'Name submitted with the form data, once per tag.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    disabled: {
      description: 'Disables the input and the remove buttons.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    readOnly: {
      description: 'Shows the tags without remove buttons and ignores typing.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    required: {
      description:
        'Sets aria-required and blocks form submission while there is no tag. The typed text is never submitted.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    placeholder: {
      description: 'Placeholder of the input.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof TagsInput>

const SIZES = ['sm', 'md', 'lg'] as const
const MANY = [
  'Design systems',
  'Accessibility',
  'Typography',
  'Color',
  'Motion',
  'Tokens',
  'Storybook',
  'Playwright',
]

/** Interactive single instance — always the first export (storybook-guideline.md). */
export const Playground: Story = {
  name: 'Playground',
  args: {
    'aria-label': 'Keywords',
    placeholder: 'Add a keyword',
    defaultValue: ['design', 'a11y'],
    size: 'md',
  },
}

/** All size options side by side. */
export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-4">
      {SIZES.map((size) => (
        <TagsInput
          key={size}
          size={size}
          aria-label={`Keywords ${size}`}
          placeholder={`Add a keyword (${size})`}
          defaultValue={['design', 'a11y']}
        />
      ))}
    </div>
  ),
}

/** Tags wrap onto further lines and the field grows; the input keeps the rest of the last line. */
export const Wrapping: Story = {
  name: 'Wrapping',
  render: () => <TagsInput aria-label="Keywords" placeholder="Add a keyword" defaultValue={MANY} />,
}

/** Error state, from `isError` or from a `Field`. */
export const ErrorState: Story = {
  name: 'Error',
  render: () => (
    <Field label="Keywords" error="Add at least one keyword.">
      <TagsInput placeholder="Add a keyword" />
    </Field>
  ),
}

/** Disabled: the tags are dimmed and the remove buttons are off. */
export const Disabled: Story = {
  name: 'Disabled',
  render: () => (
    <TagsInput aria-label="Keywords" disabled defaultValue={['design', 'a11y']} placeholder="Add" />
  ),
}

/** Read-only: the tags are shown without remove buttons. */
export const ReadOnly: Story = {
  name: 'Read Only',
  render: () => <TagsInput aria-label="Keywords" readOnly defaultValue={['design', 'a11y']} />,
}

/** Inside a `Field`: the label names the input and the tag list, and the description is read with the input. */
export const InField: Story = {
  name: 'In Field',
  render: () => (
    <Field label="Keywords" description="Press Enter or comma to add.">
      <TagsInput placeholder="Add a keyword" defaultValue={['design']} maxTags={10} />
    </Field>
  ),
}

/**
 * Controlled, with `maxTags`, `validate` and `onReject`. Try a duplicate, a 12-letter word, or a fourth
 * tag: the refused word stays in the input.
 */
export const Validation: Story = {
  name: 'Validation',
  render: () => {
    const [value, setValue] = useState<string[]>(['design'])
    const [note, setNote] = useState('')
    return (
      <div className="flex flex-col gap-2">
        <Field label="Keywords" description="Up to 3 tags, 11 letters each.">
          <TagsInput
            value={value}
            onValueChange={(next) => {
              setValue(next)
              setNote('')
            }}
            maxTags={3}
            validate={(tag) => tag.length <= 11}
            onReject={(tag, reason) => setNote(`Not added: "${tag}" (${reason})`)}
          />
        </Field>
        <Text color="muted">{note || `Value: ${JSON.stringify(value)}`}</Text>
      </div>
    )
  },
}

/** In a form: each tag is submitted under the same name, and `required` blocks an empty submit. */
export const InForm: Story = {
  name: 'In Form',
  render: () => {
    const [submitted, setSubmitted] = useState<string[] | null>(null)
    return (
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(new FormData(event.currentTarget).getAll('keywords').map(String))
        }}
      >
        <Field label="Keywords">
          <TagsInput name="keywords" required defaultValue={['design']} />
        </Field>
        <div className="flex gap-2">
          <Button type="submit">Submit</Button>
          <Button type="reset" variant="secondary">
            Reset
          </Button>
        </div>
        <Text color="muted">{submitted ? `Submitted: ${JSON.stringify(submitted)}` : ''}</Text>
      </form>
    )
  },
}
