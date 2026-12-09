import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { Book } from '../types'
import { BookCard } from './BookCard'

const book: Book = {
  id: 'cosmos',
  title: 'Космос',
  author: 'Карл Саган',
  year: 1980,
  genre: 'science',
}

function renderCard(
  isFavorite: boolean,
  onToggleFavorite: (id: string) => void = vi.fn(),
) {
  return render(
    <BookCard
      book={book}
      isFavorite={isFavorite}
      onToggleFavorite={onToggleFavorite}
    />,
  )
}

describe('BookCard', () => {
  it('показує назву книжки заголовком', () => {
    renderCard(false)
    expect(screen.getByRole('heading', { name: 'Космос' })).toBeInTheDocument()
  })

  it('показує автора і рік видання', () => {
    renderCard(false)
    expect(screen.getByText('Карл Саган, 1980')).toBeInTheDocument()
  })

  it('позначає кнопку натиснутою, коли книжка в обраному', () => {
    const { rerender } = renderCard(true)
    expect(
      screen.getByRole('button', { name: 'В обране', pressed: true }),
    ).toBeInTheDocument()

    rerender(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )
    expect(
      screen.getByRole('button', { name: 'В обране', pressed: false }),
    ).toBeInTheDocument()
  })

  it('викликає onToggleFavorite з id книжки', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()
    renderCard(false, onToggleFavorite)

    await user.click(screen.getByRole('button', { name: 'В обране' }))

    expect(onToggleFavorite).toHaveBeenCalledTimes(1)
    expect(onToggleFavorite).toHaveBeenCalledWith('cosmos')
  })
})
