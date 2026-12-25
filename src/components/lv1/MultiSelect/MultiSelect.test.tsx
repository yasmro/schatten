import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, Fragment, type ReactNode, type RefAttributes } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { Field } from '../Field'
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectEmpty,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectLabel,
  MultiSelectList,
  type MultiSelectProps,
  MultiSelectSeparator,
  MultiSelectTrigger,
  type MultiSelectTriggerProps,
} from './MultiSelect'

function Fruits({
  trigger,
  ...props
}: MultiSelectProps & { trigger?: MultiSelectTriggerProps & RefAttributes<HTMLDivElement> }) {
  return (
    <MultiSelect {...props}>
      <MultiSelectTrigger aria-label="Fruits" placeholder="Pick fruits" {...trigger} />
      <MultiSelectContent>
        <MultiSelectList>
          <MultiSelectGroup>
            <MultiSelectLabel>Common</MultiSelectLabel>
            <MultiSelectItem value="apple">Apple</MultiSelectItem>
            <MultiSelectItem value="banana">Banana</MultiSelectItem>
          </MultiSelectGroup>
          <MultiSelectSeparator />
          <MultiSelectItem value="cherry">Cherry</MultiSelectItem>
          <MultiSelectItem value="durian" disabled>
            Durian
          </MultiSelectItem>
        </MultiSelectList>
        <MultiSelectEmpty>No results</MultiSelectEmpty>
      </MultiSelectContent>
    </MultiSelect>
  )
}

const input = () => screen.getByRole('combobox')
const option = (name: string) => screen.getByRole('option', { name })
const tags = () =>
  Array.from(document.querySelectorAll('.st-tag__label')).map((label) => label.textContent)
const highlighted = () => document.querySelector('[data-highlighted]')?.textContent
const announced = () => document.querySelector('.st-multi-select__status')?.textContent
const hidden = (name: string) =>
  Array.from(document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)).map(
    (el) => el.value,
  )

describe('MultiSelect', () => {
  describe('rendering', () => {
    it('exposes a combobox named by aria-label', () => {
      render(<Fruits />)
      expect(screen.getByRole('combobox', { name: 'Fruits' })).toBeInTheDocument()
    })

    it('shows the placeholder only while nothing is selected', () => {
      render(<Fruits />)
      expect(input()).toHaveAttribute('placeholder', 'Pick fruits')
    })

    it('shows a tag with the item text for each value while closed', () => {
      render(<Fruits defaultValue={['cherry', 'apple']} />)
      expect(tags()).toEqual(['Cherry', 'Apple'])
      expect(input()).not.toHaveAttribute('placeholder')
    })

    it('falls back to the value when no option has it', () => {
      render(<Fruits defaultValue={['kiwi']} />)
      expect(tags()).toEqual(['kiwi'])
    })

    it('forwards ref, className and data-testid to the field', () => {
      const ref = createRef<HTMLDivElement>()
      const testId = { 'data-testid': 'field' }
      render(<Fruits trigger={{ ref, className: 'custom', ...testId }} />)
      expect(ref.current).toBe(screen.getByTestId('field'))
      expect(ref.current).toHaveClass('custom', 'st-multi-select__trigger')
    })

    it('applies a distinct class for each size and passes it to the tags', () => {
      render(<Fruits defaultValue={['apple']} trigger={{ size: 'lg' }} />)
      expect(document.querySelector('.st-multi-select__trigger')).toHaveClass(
        'st-multi-select__trigger--lg',
      )
      expect(document.querySelector('.st-tag')).toHaveClass('st-tag--lg')
    })
  })

  describe('selecting', () => {
    it('adds and removes values and keeps the panel open', async () => {
      const onValueChange = vi.fn()
      const user = userEvent.setup()
      render(<Fruits onValueChange={onValueChange} />)
      await user.click(input())
      await user.click(option('Apple'))
      await user.click(option('Cherry'))
      expect(onValueChange).toHaveBeenLastCalledWith(['apple', 'cherry'])
      await user.click(option('Apple'))
      expect(onValueChange).toHaveBeenLastCalledWith(['cherry'])
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })

    it('marks every option with aria-selected in a multiselectable listbox', async () => {
      const user = userEvent.setup()
      render(<Fruits defaultValue={['apple']} />)
      await user.click(input())
      expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true')
      expect(option('Apple')).toHaveAttribute('aria-selected', 'true')
      expect(option('Banana')).toHaveAttribute('aria-selected', 'false')
    })

    it('follows a controlled value', () => {
      const { rerender } = render(<Fruits value={['apple']} />)
      expect(tags()).toEqual(['Apple'])
      rerender(<Fruits value={['banana']} />)
      expect(tags()).toEqual(['Banana'])
    })

    it('does not select a disabled option', async () => {
      const onValueChange = vi.fn()
      const user = userEvent.setup()
      render(<Fruits defaultOpen onValueChange={onValueChange} />)
      await user.click(option('Durian'))
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it('announces a selection and a removal', () => {
      vi.useFakeTimers()
      render(<Fruits defaultOpen />)
      fireEvent.click(option('Apple'))
      act(() => vi.runAllTimers())
      expect(announced()).toBe('Apple selected')
      fireEvent.click(option('Apple'))
      act(() => vi.runAllTimers())
      expect(announced()).toBe('Apple removed')
      vi.useRealTimers()
    })
  })

  describe('max', () => {
    it('makes the unselected options unavailable and keeps the selected ones removable', async () => {
      const onValueChange = vi.fn()
      const user = userEvent.setup()
      render(<Fruits max={1} onValueChange={onValueChange} />)
      await user.click(input())
      await user.click(option('Apple'))
      expect(option('Banana')).toHaveAttribute('aria-disabled', 'true')
      expect(option('Apple')).not.toHaveAttribute('aria-disabled')
      await user.click(option('Banana'))
      expect(onValueChange).toHaveBeenCalledTimes(1)
      await user.click(option('Apple'))
      expect(onValueChange).toHaveBeenLastCalledWith([])
      expect(option('Banana')).not.toHaveAttribute('aria-disabled')
    })

    it('announces why when the limit is reached', () => {
      vi.useFakeTimers()
      render(<Fruits defaultOpen max={1} />)
      fireEvent.click(option('Apple'))
      act(() => vi.runAllTimers())
      expect(announced()).toBe('Apple selected. Maximum of 1 selected')
      fireEvent.click(option('Banana'))
      act(() => vi.runAllTimers())
      expect(announced()).toBe('Maximum of 1 selected')
      vi.useRealTimers()
    })
  })

  describe('search', () => {
    it('narrows the options, ignoring width and case', async () => {
      const user = userEvent.setup()
      render(<Fruits trigger={{ searchable: true }} />)
      await user.type(input(), 'ＡＰ')
      expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Apple'])
    })

    it('shows the empty message when nothing matches', async () => {
      const user = userEvent.setup()
      render(<Fruits trigger={{ searchable: true }} />)
      await user.type(input(), 'zzz')
      expect(screen.getByText('No results')).toBeInTheDocument()
    })

    it('reports the search text and clears it when the panel closes', async () => {
      const onSearchChange = vi.fn()
      const user = userEvent.setup()
      render(<Fruits onSearchChange={onSearchChange} trigger={{ searchable: true }} />)
      await user.type(input(), 'a')
      await user.keyboard('{Escape}')
      expect(onSearchChange).toHaveBeenLastCalledWith('')
      expect(input()).toHaveValue('')
    })

    const names = () => screen.getAllByRole('option').map((o) => o.textContent)
    const all = ['Apple', 'Banana', 'Cherry', 'Durian']

    it('clears the search text and keeps the panel open after Enter', async () => {
      const onSearchChange = vi.fn()
      const user = userEvent.setup()
      render(<Fruits onSearchChange={onSearchChange} trigger={{ searchable: true }} />)
      await user.type(input(), 'che')
      await user.keyboard('{Enter}')
      expect(tags()).toEqual(['Cherry'])
      expect(input()).toHaveValue('')
      expect(onSearchChange).toHaveBeenLastCalledWith('')
      expect(names()).toEqual(all)
      expect(highlighted()).toBe('Cherry')
    })

    it('clears the search text and keeps the panel open after a click', async () => {
      const user = userEvent.setup()
      render(<Fruits trigger={{ searchable: true }} />)
      await user.type(input(), 'ban')
      await user.click(option('Banana'))
      expect(tags()).toEqual(['Banana'])
      expect(input()).toHaveValue('')
      expect(names()).toEqual(all)
      expect(highlighted()).toBe('Banana')
    })

    it('clears the search text when a selected option is deselected', async () => {
      const user = userEvent.setup()
      render(<Fruits defaultValue={['cherry']} trigger={{ searchable: true }} />)
      await user.type(input(), 'che')
      await user.keyboard('{Enter}')
      expect(tags()).toEqual([])
      expect(input()).toHaveValue('')
    })

    it('keeps the search text on Enter when nothing matches', async () => {
      const user = userEvent.setup()
      render(<Fruits trigger={{ searchable: true }} />)
      await user.type(input(), 'zzz')
      await user.keyboard('{Enter}')
      expect(tags()).toEqual([])
      expect(input()).toHaveValue('zzz')
      expect(screen.getByText('No results')).toBeInTheDocument()
    })

    it('keeps the search text when max rejects the option', async () => {
      const user = userEvent.setup()
      render(<Fruits max={1} defaultValue={['apple']} trigger={{ searchable: true }} />)
      await user.type(input(), 'che')
      await user.click(option('Cherry'))
      expect(tags()).toEqual(['Apple'])
      expect(input()).toHaveValue('che')
    })

    it('is read-only without searchable', () => {
      render(<Fruits />)
      expect(input()).toHaveAttribute('readonly')
      expect(input()).not.toHaveAttribute('aria-autocomplete')
    })
  })

  describe('keyboard', () => {
    it('opens with ArrowDown and points aria-activedescendant at the highlight', () => {
      render(<Fruits />)
      fireEvent.keyDown(input(), { key: 'ArrowDown' })
      expect(input()).toHaveAttribute('aria-expanded', 'true')
      expect(input()).toHaveAttribute('aria-controls', screen.getByRole('listbox').id)
      expect(input()).toHaveAttribute('aria-activedescendant', option('Apple').id)
    })

    it('moves the highlight and stops at both ends', () => {
      render(<Fruits defaultOpen />)
      fireEvent.keyDown(input(), { key: 'ArrowUp' })
      expect(highlighted()).toBe('Apple')
      for (let i = 0; i < 5; i++) fireEvent.keyDown(input(), { key: 'ArrowDown' })
      expect(highlighted()).toBe('Cherry')
    })

    it('toggles the highlighted option with Enter and stays open', () => {
      render(<Fruits defaultOpen />)
      fireEvent.keyDown(input(), { key: 'Enter' })
      expect(tags()).toEqual(['Apple'])
      fireEvent.keyDown(input(), { key: 'Enter' })
      expect(tags()).toEqual([])
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })

    it('ignores Enter while an IME is composing', () => {
      render(<Fruits defaultOpen />)
      fireEvent.keyDown(input(), { key: 'Enter', keyCode: 229 })
      fireEvent.keyDown(input(), { key: 'Enter', isComposing: true })
      expect(tags()).toEqual([])
    })

    it('closes with Escape', async () => {
      const user = userEvent.setup()
      render(<Fruits />)
      await user.click(input())
      await user.keyboard('{Escape}')
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })

    it('closes with Tab and moves focus to the next control', async () => {
      const user = userEvent.setup()
      render(
        <>
          <Fruits defaultValue={['apple']} />
          <button type="button">Next</button>
        </>,
      )
      await user.click(input())
      await user.tab()
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus()
    })

    it('leaves Enter to the form while closed and searchable', () => {
      render(<Fruits trigger={{ searchable: true }} />)
      expect(fireEvent.keyDown(input(), { key: 'Enter' })).toBe(true)
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })

    it('removes the last value with Backspace in an empty input', () => {
      render(<Fruits defaultValue={['apple', 'banana']} />)
      fireEvent.keyDown(input(), { key: 'Backspace' })
      expect(tags()).toEqual(['Apple'])
    })

    it('keeps the values for a held Backspace or while there is search text', async () => {
      const user = userEvent.setup()
      render(<Fruits defaultValue={['apple']} trigger={{ searchable: true }} />)
      fireEvent.keyDown(input(), { key: 'Backspace', repeat: true })
      await user.type(input(), 'ab{Backspace}')
      expect(tags()).toEqual(['Apple'])
    })
  })

  describe('removing', () => {
    it('removes a value with its tag button, which is not in the Tab order', async () => {
      const user = userEvent.setup()
      render(<Fruits defaultValue={['apple', 'banana']} />)
      const remove = screen.getByRole('button', { name: 'Remove Apple' })
      expect(remove).toHaveAttribute('tabindex', '-1')
      await user.click(remove)
      expect(tags()).toEqual(['Banana'])
      expect(input()).toHaveFocus()
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })

    it('removes every value with the clear button', async () => {
      const onValueChange = vi.fn()
      const user = userEvent.setup()
      render(
        <Fruits
          defaultValue={['apple', 'banana']}
          onValueChange={onValueChange}
          trigger={{ clearable: true }}
        />,
      )
      await user.click(screen.getByRole('button', { name: 'Clear' }))
      expect(onValueChange).toHaveBeenLastCalledWith([])
      expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
      expect(input()).toHaveFocus()
    })

    it('takes translated wording from labels and keeps the default for undefined', () => {
      render(
        <Fruits
          defaultValue={['apple']}
          trigger={{ clearable: true, labels: { remove: (t) => `${t} を外す`, clear: undefined } }}
        />,
      )
      expect(screen.getByRole('button', { name: 'Apple を外す' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument()
    })
  })

  describe('inside <Field>', () => {
    const inField = (
      field: { isError?: boolean; disabled?: boolean; required?: boolean },
      props: MultiSelectProps = {},
      trigger: MultiSelectTriggerProps = {},
    ) =>
      render(
        <Field
          label="Favorite"
          description="Pick some"
          disabled={field.disabled}
          required={field.required}
          error={field.isError ? 'Required' : undefined}
        >
          <Fruits {...props} trigger={{ 'aria-label': undefined, ...trigger }} />
        </Field>,
      )

    it('names the input, the listbox and the tag list with the Field label', () => {
      inField({}, { defaultOpen: true, defaultValue: ['apple'] })
      expect(screen.getByRole('combobox', { name: 'Favorite' })).toBeInTheDocument()
      expect(screen.getByRole('listbox', { name: 'Favorite' })).toBeInTheDocument()
      expect(screen.getByRole('list', { name: 'Favorite' })).toBeInTheDocument()
    })

    it('takes the error, disabled, required and description from Field', () => {
      inField({ isError: true, disabled: true, required: true })
      expect(input()).toHaveAttribute('aria-invalid', 'true')
      expect(input()).toBeDisabled()
      expect(input()).toHaveAttribute('aria-required', 'true')
      expect(input()).toHaveAccessibleDescription(/Pick some/)
    })

    it('keeps its own disabled, isError and description inside a Field without them', () => {
      inField({}, { disabled: true }, { isError: true, 'aria-describedby': 'own' })
      expect(input()).toBeDisabled()
      expect(input()).toHaveAttribute('aria-invalid', 'true')
      expect(input().getAttribute('aria-describedby')).toMatch(/ own$/)
    })

    it('does not let its own false clear the Field values', () => {
      inField({ isError: true, disabled: true }, { disabled: false }, { isError: false })
      expect(input()).toBeDisabled()
      expect(input()).toHaveAttribute('aria-invalid', 'true')
    })

    it('sends an aria-invalid given to the trigger to the input', () => {
      inField({}, {}, { 'aria-invalid': true })
      expect(input()).toHaveAttribute('aria-invalid', 'true')
    })

    it('does not open while disabled', async () => {
      const user = userEvent.setup()
      inField({ disabled: true }, { defaultOpen: true, defaultValue: ['apple'] })
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeDisabled()
      await user.click(input())
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })
  })

  describe('form', () => {
    it('submits one entry per value', () => {
      render(
        <form data-testid="form">
          <Fruits name="fruits" defaultValue={['apple', 'cherry']} />
        </form>,
      )
      const data = new FormData(screen.getByTestId('form') as HTMLFormElement)
      expect(data.getAll('fruits')).toEqual(['apple', 'cherry'])
    })

    it('blocks submission with required only while nothing is selected', () => {
      render(
        <form data-testid="form">
          <Fruits required />
        </form>,
      )
      const form = screen.getByTestId('form') as HTMLFormElement
      expect(form.checkValidity()).toBe(false)
      fireEvent.keyDown(input(), { key: 'ArrowDown' })
      fireEvent.keyDown(input(), { key: 'Enter' })
      expect(form.checkValidity()).toBe(true)
    })

    it('returns to defaultValue on a form reset', () => {
      render(
        <form data-testid="form">
          <Fruits name="fruits" defaultValue={['apple']} />
        </form>,
      )
      fireEvent.keyDown(input(), { key: 'Backspace' })
      expect(hidden('fruits')).toEqual([])
      act(() => (screen.getByTestId('form') as HTMLFormElement).reset())
      expect(hidden('fruits')).toEqual(['apple'])
    })
  })

  it('throws outside <MultiSelect>', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<MultiSelectTrigger />)).toThrow(/inside <MultiSelect>/)
    vi.restoreAllMocks()
  })
})

function Countries({ children, ...props }: MultiSelectProps & { children?: ReactNode }) {
  return (
    <MultiSelect {...props}>
      <MultiSelectTrigger aria-label="Countries" />
      <MultiSelectContent>
        <MultiSelectList>{children}</MultiSelectList>
      </MultiSelectContent>
    </MultiSelect>
  )
}

function WrappedItem({ code, name }: { code: string; name: string }) {
  return <MultiSelectItem value={code}>{name}</MultiSelectItem>
}

/** A component that takes a `children` React cannot render, as `<Trans>` does. */
const Trans = (_: { children: unknown }) => null

describe('MultiSelect server rendering', () => {
  /** The server markup, parsed so it can be queried. */
  const serverRender = (node: ReactNode) => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(node)
    return container
  }
  const tagTexts = (container: HTMLElement) =>
    Array.from(container.querySelectorAll('.st-tag__label')).map((label) => label.textContent)
  const removeNames = (container: HTMLElement) =>
    Array.from(container.querySelectorAll('.st-tag__remove')).map((button) =>
      button.getAttribute('aria-label'),
    )

  const everyShape = (
    <Countries defaultValue={['jp', 'fr', 'de', 'it', 'br']}>
      <MultiSelectItem value="jp">Japan</MultiSelectItem>
      <MultiSelectItem value="fr" textValue="France">
        <svg aria-hidden="true" />
      </MultiSelectItem>
      <MultiSelectGroup>
        <MultiSelectItem value="de">
          <b>Germany</b>
        </MultiSelectItem>
      </MultiSelectGroup>
      <Fragment key="rest">
        <MultiSelectItem value="it">Italy</MultiSelectItem>
        {[['br', 'Brazil']].map(([code, name]) => (
          <MultiSelectItem key={code} value={code as string}>
            {name}
          </MultiSelectItem>
        ))}
      </Fragment>
    </Countries>
  )
  const everyName = ['Japan', 'France', 'Germany', 'Italy', 'Brazil']

  it('writes the item text into the tags and the remove buttons', () => {
    const container = serverRender(everyShape)
    expect(tagTexts(container)).toEqual(everyName)
    expect(removeNames(container)).toEqual(everyName.map((name) => `Remove ${name}`))
  })

  it('writes the item text while the panel is open by default', () => {
    const container = serverRender(
      <Countries defaultValue={['jp']} defaultOpen>
        <MultiSelectItem value="jp">Japan</MultiSelectItem>
      </Countries>,
    )
    expect(tagTexts(container)).toEqual(['Japan'])
  })

  it('keeps the value for an item created inside another component', () => {
    const container = serverRender(
      <Countries defaultValue={['us']}>
        <WrappedItem code="us" name="USA" />
      </Countries>,
    )
    expect(tagTexts(container)).toEqual(['us'])
  })

  it('does not fail on a child that is not a React node', () => {
    const container = serverRender(
      <Countries defaultValue={['jp']}>
        <Trans>{{ name: 'Japan' }}</Trans>
        <MultiSelectItem value="jp">Japan</MultiSelectItem>
      </Countries>,
    )
    expect(tagTexts(container)).toEqual(['Japan'])
  })

  it('hydrates without a mismatch', async () => {
    const container = document.createElement('div')
    container.innerHTML = renderToString(everyShape)
    document.body.appendChild(container)
    const onRecoverableError = vi.fn()
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    let root: ReturnType<typeof hydrateRoot> | undefined
    await act(async () => {
      root = hydrateRoot(container, everyShape, { onRecoverableError })
    })

    expect(onRecoverableError).not.toHaveBeenCalled()
    expect(consoleError).not.toHaveBeenCalled()
    expect(tagTexts(container)).toEqual(everyName)

    act(() => root?.unmount())
    consoleError.mockRestore()
    container.remove()
  })

  it('follows an item text that changes later', () => {
    const view = (name: string) => (
      <Countries defaultValue={['jp']}>
        <MultiSelectItem value="jp">{name}</MultiSelectItem>
      </Countries>
    )
    const { rerender } = render(view('Japan'))
    rerender(view('日本'))
    expect(tags()).toEqual(['日本'])
  })

  it('keeps the text of a selected item that is removed, and reads one that is added', () => {
    const view = (names: Array<[string, string]>) => (
      <Countries value={['jp', 'fr']}>
        {names.map(([code, name]) => (
          <MultiSelectItem key={code} value={code}>
            {name}
          </MultiSelectItem>
        ))}
      </Countries>
    )
    const { rerender } = render(view([['jp', 'Japan']]))
    expect(tags()).toEqual(['Japan', 'fr'])
    rerender(view([['fr', 'France']]))
    expect(tags()).toEqual(['Japan', 'France'])
  })
})
