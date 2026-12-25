import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Field } from '../Field/Field'
import { TagsInput } from './TagsInput'

function tagLabels(): string[] {
  return screen.queryAllByRole('listitem').map((item) => item.textContent ?? '')
}

function Controlled(props: {
  initial?: string[]
  onValueChange?: (value: string[]) => void
  maxTags?: number
}) {
  const [value, setValue] = useState(props.initial ?? [])
  return (
    <TagsInput
      aria-label="Keywords"
      value={value}
      maxTags={props.maxTags}
      onValueChange={(next) => {
        setValue(next)
        props.onValueChange?.(next)
      }}
    />
  )
}

describe('TagsInput', () => {
  it('renders a textbox named by aria-label', () => {
    render(<TagsInput aria-label="Keywords" />)
    expect(screen.getByRole('textbox', { name: 'Keywords' })).toBeInTheDocument()
  })

  it('forwards ref to the input', () => {
    const ref = createRef<HTMLInputElement>()
    render(<TagsInput aria-label="Keywords" ref={ref} />)
    expect(ref.current).toBe(screen.getByRole('textbox'))
  })

  it('forwards data-testid to the input and className to the field', () => {
    const { container } = render(
      <TagsInput aria-label="Keywords" data-testid="kw" className="custom" />,
    )
    expect(screen.getByTestId('kw')).toBe(screen.getByRole('textbox'))
    expect(container.firstChild).toHaveClass('st-tags-input', 'st-tags-input--md', 'custom')
  })

  it('applies a size modifier and passes the size to the tags', () => {
    const { container } = render(<TagsInput aria-label="Keywords" size="lg" defaultValue={['a']} />)
    expect(container.firstChild).toHaveClass('st-tags-input--lg')
    expect(container.querySelector('.st-tag')).toHaveClass('st-tag--lg')
  })

  describe('adding tags', () => {
    it('adds the typed text on Enter and clears the input', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<TagsInput aria-label="Keywords" onValueChange={onValueChange} />)
      const input = screen.getByRole('textbox')
      await user.type(input, 'apple{Enter}')
      expect(tagLabels()).toEqual(['apple'])
      expect(input).toHaveValue('')
      expect(onValueChange).toHaveBeenCalledWith(['apple'])
    })

    it('adds the text before a delimiter as soon as it is typed', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" />)
      const input = screen.getByRole('textbox')
      await user.type(input, 'apple,pe')
      expect(tagLabels()).toEqual(['apple'])
      expect(input).toHaveValue('pe')
    })

    it('uses the delimiters it is given', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" delimiters={[';', ' ']} />)
      await user.type(screen.getByRole('textbox'), 'a;b c,')
      expect(tagLabels()).toEqual(['a', 'b'])
      expect(screen.getByRole('textbox')).toHaveValue('c,')
    })

    it('trims the tag and ignores empty text', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" />)
      const input = screen.getByRole('textbox')
      await user.type(input, '  apple  {Enter}')
      await user.type(input, '   {Enter}')
      await user.type(input, ',,')
      expect(tagLabels()).toEqual(['apple'])
    })

    it('adds the typed text when the input loses focus', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" />)
      await user.type(screen.getByRole('textbox'), 'apple')
      await user.tab()
      expect(tagLabels()).toEqual(['apple'])
    })

    it('keeps the typed text on blur when addOnBlur is false', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" addOnBlur={false} />)
      await user.type(screen.getByRole('textbox'), 'apple')
      await user.tab()
      expect(tagLabels()).toEqual([])
      expect(screen.getByRole('textbox')).toHaveValue('apple')
    })

    it('splits pasted text on delimiters, newlines and tabs', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<TagsInput aria-label="Keywords" onValueChange={onValueChange} />)
      await user.click(screen.getByRole('textbox'))
      await user.paste('a,b\nc')
      expect(tagLabels()).toEqual(['a', 'b', 'c'])
      expect(onValueChange).toHaveBeenCalledTimes(1)
    })

    it('leaves a paste with no separator to the input', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" />)
      await user.click(screen.getByRole('textbox'))
      await user.paste('apple')
      expect(tagLabels()).toEqual([])
      expect(screen.getByRole('textbox')).toHaveValue('apple')
    })
  })

  describe('rejecting tags', () => {
    it('refuses a duplicate and reports it', async () => {
      const user = userEvent.setup()
      const onReject = vi.fn()
      render(<TagsInput aria-label="Keywords" defaultValue={['apple']} onReject={onReject} />)
      await user.type(screen.getByRole('textbox'), 'apple{Enter}')
      expect(tagLabels()).toEqual(['apple'])
      expect(onReject).toHaveBeenCalledWith('apple', 'duplicate')
    })

    it('accepts a duplicate with allowDuplicates', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" defaultValue={['apple']} allowDuplicates />)
      await user.type(screen.getByRole('textbox'), 'apple{Enter}')
      expect(tagLabels()).toEqual(['apple', 'apple'])
    })

    it('refuses a tag over maxTags; a paste adds only what fits', async () => {
      const user = userEvent.setup()
      const onReject = vi.fn()
      render(<TagsInput aria-label="Keywords" maxTags={2} onReject={onReject} />)
      await user.click(screen.getByRole('textbox'))
      await user.paste('a,b,c')
      expect(tagLabels()).toEqual(['a', 'b'])
      expect(onReject).toHaveBeenCalledWith('c', 'max')
    })

    it('refuses a tag that validate rejects', async () => {
      const user = userEvent.setup()
      const onReject = vi.fn()
      render(
        <TagsInput aria-label="Keywords" validate={(tag) => tag.length <= 3} onReject={onReject} />,
      )
      await user.type(screen.getByRole('textbox'), 'long{Enter}')
      await user.clear(screen.getByRole('textbox'))
      await user.type(screen.getByRole('textbox'), 'ok{Enter}')
      expect(tagLabels()).toEqual(['ok'])
      expect(onReject).toHaveBeenCalledWith('long', 'invalid')
    })
  })

  describe('keeping refused words in the input', () => {
    const input = () => screen.getByRole('textbox')

    function renderWithReject(props: Partial<Parameters<typeof TagsInput>[0]> = {}) {
      const onReject = vi.fn()
      render(
        <TagsInput
          aria-label="Keywords"
          defaultValue={['react', 'vue']}
          onReject={onReject}
          {...props}
        />,
      )
      return { onReject, user: userEvent.setup() }
    }

    it('keeps a duplicate on Enter', async () => {
      const { user } = renderWithReject()
      await user.type(input(), 'react{Enter}')
      expect(input()).toHaveValue('react')
    })

    it('keeps a word over maxTags on Enter', async () => {
      const { user } = renderWithReject({ maxTags: 2 })
      await user.type(input(), 'solid{Enter}')
      expect(input()).toHaveValue('solid')
    })

    it('keeps a word that validate rejects on Enter', async () => {
      const { user } = renderWithReject({ validate: (tag) => tag.length <= 3 })
      await user.type(input(), 'solid{Enter}')
      expect(input()).toHaveValue('solid')
    })

    it('keeps the word and the typed delimiter, so the next word is not glued to it', async () => {
      const { user, onReject } = renderWithReject()
      await user.type(input(), 'react,solid')
      expect(input()).toHaveValue('react,solid')
      expect(onReject).toHaveBeenCalledTimes(1)
    })

    it('reports again only when another delimiter or Enter is typed', async () => {
      const { user, onReject } = renderWithReject()
      await user.type(input(), 'react,solid,')
      expect(tagLabels()).toEqual(['react', 'vue', 'solid'])
      expect(input()).toHaveValue('react,')
      expect(onReject).toHaveBeenCalledTimes(2)
      await user.type(input(), '{Backspace}s')
      expect(input()).toHaveValue('reacts')
      expect(onReject).toHaveBeenCalledTimes(2)
    })

    it('adds each retained word on its own on Enter', async () => {
      const { user } = renderWithReject()
      await user.type(input(), 'react,solid{Enter}')
      expect(tagLabels()).toEqual(['react', 'vue', 'solid'])
      expect(input()).toHaveValue('react')
    })

    it.each(['Enter', 'blur'])('treats `react,` as a refusal of react on %s', async (how) => {
      const { user, onReject } = renderWithReject()
      await user.type(input(), 'react,')
      if (how === 'Enter') await user.keyboard('{Enter}{Enter}')
      else await user.tab()
      expect(tagLabels()).toEqual(['react', 'vue'])
      expect(input()).toHaveValue('react')
      expect(onReject).toHaveBeenLastCalledWith('react', 'duplicate')
    })

    it('empties the input when only a delimiter is left, so it behaves as empty', async () => {
      const { user } = renderWithReject()
      await user.type(input(), 'react,')
      ;(input() as HTMLInputElement).setSelectionRange(0, 5)
      await user.keyboard('{Backspace}')
      expect(input()).toHaveValue('')
      expect(fireEvent.keyDown(input(), { key: 'Enter' })).toBe(true)
      await user.keyboard('{Backspace}')
      expect(tagLabels()).toEqual(['react'])
    })

    it('keeps every refused word of a paste, joined by the first delimiter', async () => {
      const { user, onReject } = renderWithReject({ delimiters: [';', ','] })
      await user.click(input())
      await user.paste('react,vue,solid')
      expect(tagLabels()).toEqual(['react', 'vue', 'solid'])
      expect(input()).toHaveValue('react;vue')
      expect(onReject).toHaveBeenCalledTimes(2)
    })

    it('does not report again while a pasted remainder is edited', async () => {
      const { user, onReject } = renderWithReject()
      await user.click(input())
      await user.paste('react,vue')
      await user.type(input(), 'x{Backspace}{Backspace}')
      expect(input()).toHaveValue('react,vu')
      expect(onReject).toHaveBeenCalledTimes(2)
    })

    it('appends refused words of a paste after the typed text', async () => {
      const { user } = renderWithReject()
      await user.type(input(), 'sol')
      await user.paste('react,svelte')
      expect(tagLabels()).toEqual(['react', 'vue', 'svelte'])
      expect(input()).toHaveValue('sol,react')
    })

    it('does not double the delimiter when the typed text ends with one', async () => {
      const { user } = renderWithReject()
      await user.type(input(), 'react,')
      await user.paste('vue,svelte')
      expect(input()).toHaveValue('react,vue')
    })

    it('leaves the typed text alone when a paste has nothing refused', async () => {
      const { user } = renderWithReject()
      await user.type(input(), 'sol')
      await user.paste('a,b')
      expect(input()).toHaveValue('sol')
    })

    it('replaces whitespace-only text with the refused words', async () => {
      const { user } = renderWithReject()
      await user.type(input(), '  ')
      await user.paste('react,svelte')
      expect(input()).toHaveValue('react')
    })

    it('keeps refused pasted lines when there are no delimiters', async () => {
      const { user } = renderWithReject({ delimiters: [] })
      await user.click(input())
      await user.paste('react\nvue\nsolid')
      expect(tagLabels()).toEqual(['react', 'vue', 'solid'])
      expect(input()).toHaveValue('react, vue')
    })

    it('keeps the text on blur, and survives a second blur', async () => {
      const { user, onReject } = renderWithReject()
      await user.type(input(), 'react')
      input().blur()
      await waitFor(() => expect(input()).toHaveValue('react'))
      await user.click(input())
      await user.tab()
      expect(input()).toHaveValue('react')
      expect(tagLabels()).toEqual(['react', 'vue'])
      expect(onReject).toHaveBeenCalledTimes(2)
    })

    it('keeps the composed text once when an IME commit is refused', () => {
      const { onReject } = renderWithReject()
      fireEvent.compositionStart(input())
      fireEvent.change(input(), { target: { value: 'react,' } })
      fireEvent.compositionEnd(input())
      expect(input()).toHaveValue('react,')
      expect(onReject).toHaveBeenCalledTimes(1)
    })

    it('does not report again when an IME composes after a retained word', async () => {
      const { user, onReject } = renderWithReject()
      await user.type(input(), 'react,')
      fireEvent.compositionStart(input())
      fireEvent.change(input(), { target: { value: 'react,にほん' } })
      fireEvent.compositionEnd(input())
      expect(input()).toHaveValue('react,にほん')
      expect(onReject).toHaveBeenCalledTimes(1)
    })

    it('splits on a delimiter of several characters once it is complete', async () => {
      const { user } = renderWithReject({ delimiters: ['::'] })
      await user.type(input(), 'react::solid::')
      expect(tagLabels()).toEqual(['react', 'vue', 'solid'])
      expect(input()).toHaveValue('react::')
    })
  })

  describe('removing tags', () => {
    it('removes only the last tag on Backspace in an empty input', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" defaultValue={['a', 'b', 'c']} />)
      await user.click(screen.getByRole('textbox'))
      await user.keyboard('{Backspace}')
      expect(tagLabels()).toEqual(['a', 'b'])
    })

    it('does not remove a tag on Backspace while the input has text', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" defaultValue={['a']} />)
      await user.type(screen.getByRole('textbox'), 'xy{Backspace}')
      expect(tagLabels()).toEqual(['a'])
    })

    it('does not remove tags while Backspace is held (repeat)', () => {
      render(<TagsInput aria-label="Keywords" defaultValue={['a', 'b']} />)
      fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Backspace', repeat: true })
      expect(tagLabels()).toEqual(['a', 'b'])
    })

    it('does not remove a tag on Backspace during IME composition', () => {
      render(<TagsInput aria-label="Keywords" defaultValue={['a', 'b']} />)
      fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Backspace', keyCode: 229 })
      expect(tagLabels()).toEqual(['a', 'b'])
    })

    it('removes a tag with its button and returns focus to the input', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" defaultValue={['a', 'b']} />)
      await user.click(screen.getByRole('button', { name: 'Remove a' }))
      expect(tagLabels()).toEqual(['b'])
      expect(screen.getByRole('textbox')).toHaveFocus()
    })

    it('puts every remove button in the Tab order and removes with Enter', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" defaultValue={['a', 'b']} />)
      await user.tab()
      expect(screen.getByRole('button', { name: 'Remove a' })).toHaveFocus()
      await user.tab()
      expect(screen.getByRole('button', { name: 'Remove b' })).toHaveFocus()
      await user.keyboard('{Enter}')
      expect(tagLabels()).toEqual(['a'])
    })

    it('uses labels.remove for the button name', () => {
      render(
        <TagsInput
          aria-label="Keywords"
          defaultValue={['a']}
          labels={{ remove: (tag) => `${tag} を削除` }}
        />,
      )
      expect(screen.getByRole('button', { name: 'a を削除' })).toBeInTheDocument()
    })

    it('shows no remove button when read-only, and ignores Backspace', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" defaultValue={['a']} readOnly />)
      expect(screen.queryByRole('button')).not.toBeInTheDocument()
      await user.click(screen.getByRole('textbox'))
      await user.keyboard('{Backspace}')
      expect(tagLabels()).toEqual(['a'])
    })

    it('disables the remove buttons and the input when disabled', () => {
      render(<TagsInput aria-label="Keywords" defaultValue={['a']} disabled />)
      expect(screen.getByRole('textbox')).toBeDisabled()
      expect(screen.getByRole('button', { name: 'Remove a' })).toBeDisabled()
    })
  })

  describe('Enter and IME', () => {
    it('cancels Enter only when the input has text', () => {
      render(<TagsInput aria-label="Keywords" />)
      const input = screen.getByRole('textbox')
      // fireEvent returns false when the event was cancelled.
      expect(fireEvent.keyDown(input, { key: 'Enter' })).toBe(true)
      fireEvent.change(input, { target: { value: 'apple' } })
      expect(fireEvent.keyDown(input, { key: 'Enter' })).toBe(false)
      expect(tagLabels()).toEqual(['apple'])
    })

    it('submits the surrounding form on Enter with an empty input', async () => {
      const user = userEvent.setup()
      const onSubmit = vi.fn((event) => event.preventDefault())
      render(
        <form onSubmit={onSubmit}>
          <TagsInput aria-label="Keywords" />
          <button type="submit">Send</button>
        </form>,
      )
      await user.type(screen.getByRole('textbox'), '{Enter}')
      expect(onSubmit).toHaveBeenCalledTimes(1)
    })

    it('does not add a tag on Enter while composing (isComposing)', () => {
      render(<TagsInput aria-label="Keywords" />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: 'にほん' } })
      fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
      expect(tagLabels()).toEqual([])
    })

    it('does not add a tag on Enter with keyCode 229 (Safari)', () => {
      render(<TagsInput aria-label="Keywords" />)
      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: 'にほん' } })
      fireEvent.keyDown(input, { key: 'Enter', keyCode: 229 })
      expect(tagLabels()).toEqual([])
    })

    it('does not split on a delimiter while composing, only after the conversion ends', () => {
      render(<TagsInput aria-label="Keywords" />)
      const input = screen.getByRole('textbox')
      fireEvent.compositionStart(input)
      fireEvent.change(input, { target: { value: 'a,' } })
      expect(tagLabels()).toEqual([])
      fireEvent.compositionEnd(input)
      expect(tagLabels()).toEqual(['a'])
    })
  })

  describe('controlled and uncontrolled', () => {
    it('starts from defaultValue and updates itself', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" defaultValue={['a']} />)
      await user.type(screen.getByRole('textbox'), 'b{Enter}')
      expect(tagLabels()).toEqual(['a', 'b'])
    })

    it('shows value and reports changes without changing it itself', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<TagsInput aria-label="Keywords" value={['a']} onValueChange={onValueChange} />)
      await user.type(screen.getByRole('textbox'), 'b{Enter}')
      expect(onValueChange).toHaveBeenCalledWith(['a', 'b'])
      expect(tagLabels()).toEqual(['a'])
    })

    it('works as a controlled field', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(<Controlled initial={['a']} onValueChange={onValueChange} maxTags={2} />)
      await user.type(screen.getByRole('textbox'), 'b{Enter}c{Enter}')
      expect(tagLabels()).toEqual(['a', 'b'])
      expect(onValueChange).toHaveBeenLastCalledWith(['a', 'b'])
    })
  })

  describe('form', () => {
    it('submits one entry per tag under name', () => {
      const { container } = render(
        <form>
          <TagsInput aria-label="Keywords" name="kw" defaultValue={['a', 'b']} />
        </form>,
      )
      const form = container.querySelector('form') as HTMLFormElement
      expect(new FormData(form).getAll('kw')).toEqual(['a', 'b'])
    })

    it('does not submit the typed text', async () => {
      const user = userEvent.setup()
      const { container } = render(
        <form>
          <TagsInput aria-label="Keywords" name="kw" defaultValue={['a']} />
        </form>,
      )
      await user.type(screen.getByRole('textbox'), 'draft')
      const form = container.querySelector('form') as HTMLFormElement
      expect(new FormData(form).getAll('kw')).toEqual(['a'])
    })

    it('does not submit a disabled field', () => {
      const { container } = render(
        <form>
          <TagsInput aria-label="Keywords" name="kw" defaultValue={['a']} disabled />
        </form>,
      )
      const form = container.querySelector('form') as HTMLFormElement
      expect(new FormData(form).getAll('kw')).toEqual([])
    })

    it('returns to defaultValue on form reset', async () => {
      const user = userEvent.setup()
      render(
        <form>
          <TagsInput aria-label="Keywords" name="kw" defaultValue={['a']} />
          <button type="reset">Reset</button>
        </form>,
      )
      await user.type(screen.getByRole('textbox'), 'b{Enter}c')
      await user.click(screen.getByRole('button', { name: 'Reset' }))
      expect(tagLabels()).toEqual(['a'])
      expect(screen.getByRole('textbox')).toHaveValue('')
    })

    it('blocks submission with required only while there are no tags', () => {
      const { container, rerender } = render(
        <form>
          <TagsInput aria-label="Keywords" required value={[]} />
        </form>,
      )
      const form = container.querySelector('form') as HTMLFormElement
      expect(form.checkValidity()).toBe(false)
      rerender(
        <form>
          <TagsInput aria-label="Keywords" required value={['a']} />
        </form>,
      )
      expect(form.checkValidity()).toBe(true)
    })

    it('sets aria-required, not native required, on the input', () => {
      render(<TagsInput aria-label="Keywords" required />)
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('aria-required', 'true')
      expect(input).not.toHaveAttribute('required')
    })
  })

  describe('accessibility', () => {
    it('names the tag list by the Field label and the input through it', () => {
      render(
        <Field label="Keywords">
          <TagsInput defaultValue={['a']} />
        </Field>,
      )
      expect(screen.getByRole('textbox', { name: 'Keywords' })).toBeInTheDocument()
      expect(screen.getByRole('list', { name: 'Keywords' })).toBeInTheDocument()
    })

    it('renders no empty list', () => {
      render(<TagsInput aria-label="Keywords" />)
      expect(screen.queryByRole('list')).not.toBeInTheDocument()
    })

    it('has a live region that is mounted from the start', () => {
      render(<TagsInput aria-label="Keywords" />)
      expect(screen.getByRole('status')).toBeEmptyDOMElement()
    })

    it('announces an added tag, a removed tag and a refusal', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" />)
      const input = screen.getByRole('textbox')
      await user.type(input, 'apple{Enter}')
      await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('apple added'))
      await user.type(input, 'apple{Enter}')
      await waitFor(() =>
        expect(screen.getByRole('status')).toHaveTextContent('apple is already added'),
      )
      await user.click(screen.getByRole('button', { name: 'Remove apple' }))
      await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('apple removed'))
    })

    it('announces a paste of several tags once', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" />)
      await user.click(screen.getByRole('textbox'))
      await user.paste('a,b,c')
      await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('3 tags added'))
    })

    it('says the same sentence again after it was removed and added back', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" />)
      const input = screen.getByRole('textbox')
      await user.type(input, 'a{Enter}')
      await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('a added'))
      await user.type(input, 'a{Enter}')
      // The region is emptied first, then filled again.
      expect(screen.getByRole('status')).toBeEmptyDOMElement()
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 80))
      })
      expect(screen.getByRole('status')).toHaveTextContent('a is already added')
    })

    it('falls back to the default wording for a label given as undefined', () => {
      render(
        <TagsInput aria-label="Keywords" defaultValue={['a']} labels={{ remove: undefined }} />,
      )
      expect(screen.getByRole('button', { name: 'Remove a' })).toBeInTheDocument()
    })

    it('uses labels for the announcements', async () => {
      const user = userEvent.setup()
      render(<TagsInput aria-label="Keywords" labels={{ added: (tag) => `${tag} を追加した` }} />)
      await user.type(screen.getByRole('textbox'), 'a{Enter}')
      await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('a を追加した'))
    })

    it('sets aria-invalid with isError and omits it otherwise', () => {
      const { rerender } = render(<TagsInput aria-label="Keywords" />)
      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
      rerender(<TagsInput aria-label="Keywords" isError />)
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
    })
  })

  describe('inside <Field>', () => {
    it('uses the Field id on the input', () => {
      render(
        <Field label="Keywords">
          <TagsInput />
        </Field>,
      )
      const input = screen.getByRole('textbox')
      expect(screen.getByText('Keywords').closest('label')).toHaveAttribute('for', input.id)
    })

    it('inherits isError and disabled from Field', () => {
      render(
        <Field label="Keywords" error="Required" disabled>
          <TagsInput defaultValue={['a']} />
        </Field>,
      )
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('aria-invalid', 'true')
      expect(input).toBeDisabled()
      expect(screen.getByRole('button', { name: 'Remove a' })).toBeDisabled()
    })

    it('joins the Field description with its own aria-describedby', () => {
      render(
        <>
          <p id="own">Own hint</p>
          <Field label="Keywords" description="Field hint">
            <TagsInput aria-describedby="own" />
          </Field>
        </>,
      )
      const input = screen.getByRole('textbox')
      expect(input).toHaveAccessibleDescription('Field hint Own hint')
    })

    it('keeps its own isError and disabled inside a Field that has neither', () => {
      render(
        <Field label="Keywords">
          <TagsInput isError disabled />
        </Field>,
      )
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('aria-invalid', 'true')
      expect(input).toBeDisabled()
    })

    it('does not let its own false clear the Field state', () => {
      render(
        <Field label="Keywords" error="Bad" disabled>
          <TagsInput isError={false} disabled={false} />
        </Field>,
      )
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('aria-invalid', 'true')
      expect(input).toBeDisabled()
    })

    it('announces required from the Field as aria-required', () => {
      render(
        <Field label="Keywords" required>
          <TagsInput />
        </Field>,
      )
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-required', 'true')
    })
  })
})
