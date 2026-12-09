import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoAxeViolations } from '../../tests/axe'
import type { Suggestion } from '../types'
import { SuggestionForm } from './SuggestionForm'

function createOnSubmit() {
  return vi
    .fn<(suggestion: Suggestion) => Promise<void>>()
    .mockResolvedValue(undefined)
}

describe('SuggestionForm', () => {
  it('позначає кожне поле невалідним після порожнього надсилання', async () => {
    const user = userEvent.setup()
    render(<SuggestionForm onSubmit={createOnSubmit()} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    const title = screen.getByLabelText('Назва')
    expect(title).toBeInvalid()
    expect(title).toHaveAccessibleDescription('Вкажіть назву книжки')

    const author = screen.getByLabelText('Автор')
    expect(author).toBeInvalid()
    expect(author).toHaveAccessibleDescription('Вкажіть автора')

    const email = screen.getByLabelText('Ваш email')
    expect(email).toBeInvalid()
    expect(email).toHaveAccessibleDescription('Вкажіть email')
  })

  it('не надсилає форму без автора', async () => {
    const user = userEvent.setup()
    const onSubmit = createOnSubmit()
    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'Космос')
    await user.type(screen.getByLabelText('Ваш email'), 'olya@example.com')
    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Автор')).toBeInvalid()
  })

  it('надсилає заповнену форму і показує подяку', async () => {
    const user = userEvent.setup()
    const onSubmit = createOnSubmit()
    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'Космос')
    await user.type(screen.getByLabelText('Автор'), 'Карл Саган')
    await user.type(screen.getByLabelText('Ваш email'), 'olya@example.com')
    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Космос',
      author: 'Карл Саган',
      email: 'olya@example.com',
    })
    expect(
      await screen.findByText('Дякуємо! Ми розглянемо вашу пропозицію.'),
    ).toBeInTheDocument()
  })

  it('не має порушень доступності з показаними помилками', async () => {
    const user = userEvent.setup()
    const { container } = render(<SuggestionForm onSubmit={createOnSubmit()} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))
    await expectNoAxeViolations(container)
  })
})
