import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button } from '../Button'
import { Dialog } from '../Dialog'
import { Field } from '../Field'
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectEmpty,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectLabel,
  MultiSelectList,
  MultiSelectTrigger,
} from './MultiSelect'

const FRUITS = ['Apple', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Mango', 'Orange', 'Peach']

const meta: Meta<typeof MultiSelectTrigger> = {
  title: 'Components/lv1/MultiSelect',
  component: MultiSelectTrigger,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: [
          'Pick several values from a list. The selected values are shown as `Tag`s in the field, and the panel stays open while you pick.',
          '',
          '**MultiSelect, Combobox or TagsInput?** `Combobox` picks one value. `MultiSelect` picks several from a given list. `TagsInput` takes words typed freely.',
          '',
          'Name the field with a `<Field label>` or an `aria-label`.',
          '',
          'Keyboard: ArrowDown / ArrowUp open the panel and move the highlight, Enter selects or removes it, Esc closes, Tab closes and moves on, Backspace in an empty input removes the last value. The × buttons of the tags are not in the Tab order.',
        ].join('\n'),
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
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
    placeholder: {
      description: 'Shown while nothing is selected.',
      control: 'text',
      table: { type: { summary: 'string' } },
    },
    searchable: {
      description: 'Type in the field to narrow the options.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    clearable: {
      description: 'Show a button that removes every value.',
      control: 'boolean',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof MultiSelectTrigger>

const Panel = () => (
  <MultiSelectContent>
    <MultiSelectList>
      {FRUITS.map((fruit) => (
        <MultiSelectItem key={fruit} value={fruit.toLowerCase()}>
          {fruit}
        </MultiSelectItem>
      ))}
    </MultiSelectList>
    <MultiSelectEmpty>No results</MultiSelectEmpty>
  </MultiSelectContent>
)

export const Playground: Story = {
  name: 'Playground',
  args: {
    size: 'md',
    isError: false,
    placeholder: 'Select fruits',
    searchable: true,
    clearable: true,
    'aria-label': 'Fruits',
  },
  render: (args) => (
    <MultiSelect>
      <MultiSelectTrigger {...args} />
      <Panel />
    </MultiSelect>
  ),
}

/** All size options. */
export const Sizes: Story = {
  name: 'Sizes',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <MultiSelect key={size} defaultValue={['apple', 'cherry']}>
          <MultiSelectTrigger size={size} clearable aria-label={`${size} multi select`} />
          <Panel />
        </MultiSelect>
      ))}
    </div>
  ),
}

/** Empty, error and disabled, through `Field`. */
export const States: Story = {
  name: 'States',
  render: () => (
    <div className="flex flex-col gap-4">
      <Field label="Empty">
        <MultiSelect>
          <MultiSelectTrigger placeholder="Select fruits" />
          <Panel />
        </MultiSelect>
      </Field>
      <Field label="Error" error="Pick at least one fruit.">
        <MultiSelect defaultValue={['apple']}>
          <MultiSelectTrigger />
          <Panel />
        </MultiSelect>
      </Field>
      <Field label="Disabled" disabled>
        <MultiSelect defaultValue={['apple', 'banana']}>
          <MultiSelectTrigger clearable />
          <Panel />
        </MultiSelect>
      </Field>
    </div>
  ),
}

/** The field grows with its tags. */
export const Wrapping: Story = {
  name: 'Wrapping',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md'] as const).map((size) => (
        <MultiSelect key={size} defaultValue={FRUITS.map((fruit) => fruit.toLowerCase())}>
          <MultiSelectTrigger size={size} clearable aria-label={`${size} wrapping`} />
          <Panel />
        </MultiSelect>
      ))}
    </div>
  ),
}

/**
 * Open panel with labelled groups, selected options and a disabled one. The labels and the
 * spacing already divide the groups, so there is no `MultiSelectSeparator` between them.
 */
export const OpenContent: Story = {
  name: 'Open Content',
  render: () => (
    <MultiSelect defaultOpen defaultValue={['apple', 'cherry']}>
      <MultiSelectTrigger aria-label="Fruits" />
      <MultiSelectContent>
        <MultiSelectList>
          <MultiSelectGroup>
            <MultiSelectLabel>Pome</MultiSelectLabel>
            <MultiSelectItem value="apple">Apple</MultiSelectItem>
            <MultiSelectItem value="pear" disabled>
              Pear
            </MultiSelectItem>
          </MultiSelectGroup>
          <MultiSelectGroup>
            <MultiSelectLabel>Stone</MultiSelectLabel>
            <MultiSelectItem value="cherry">Cherry</MultiSelectItem>
            <MultiSelectItem value="peach">Peach</MultiSelectItem>
          </MultiSelectGroup>
        </MultiSelectList>
        <MultiSelectEmpty>No results</MultiSelectEmpty>
      </MultiSelectContent>
    </MultiSelect>
  ),
}

/** Search, a limit and the clear button, inside a `Field`. */
export const Searchable: Story = {
  name: 'Searchable',
  render: () => (
    <Field label="Fruits" description="Pick up to three.">
      <MultiSelect max={3}>
        <MultiSelectTrigger placeholder="Select fruits" searchable clearable />
        <Panel />
      </MultiSelect>
    </Field>
  ),
}

/** A `required` field in a form. Only for the interaction spec. */
export const InForm: Story = {
  name: 'In Form',
  render: () => (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const output = event.currentTarget.querySelector('output')
        if (output) output.textContent = `sent: ${data.getAll('fruits').join(',')}`
      }}
    >
      <Field label="Fruits">
        <MultiSelect name="fruits" required>
          <MultiSelectTrigger placeholder="Select fruits" />
          <Panel />
        </MultiSelect>
      </Field>
      <div className="flex gap-2">
        <Button type="submit">Submit</Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </div>
      <output />
    </form>
  ),
}

/** Inside a `Dialog`. Opened by the button, so the docs page does not stack a modal. */
export const InDialog: Story = {
  name: 'In Dialog',
  render: () => <DialogDemo />,
}

function DialogDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Edit basket</Button>
      <Dialog
        isOpen={open}
        onOpenChange={setOpen}
        title="Edit basket"
        actionButton={{ label: 'Save', onClick: () => setOpen(false) }}
        cancelButton={{ label: 'Cancel' }}
      >
        <Field label="Fruits">
          <MultiSelect>
            <MultiSelectTrigger placeholder="Select fruits" searchable />
            <Panel />
          </MultiSelect>
        </Field>
      </Dialog>
    </>
  )
}
