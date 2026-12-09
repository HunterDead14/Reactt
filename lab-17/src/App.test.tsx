import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../tests/axe'
import { server } from '../tests/server'
import { App } from './App'

describe('App', () => {
  it('показує завантаження, а потім дванадцять книжок', async () => {
    render(<App />)

    expect(screen.getByText('Завантажуємо книжки…')).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(12)
  })

  it('залишає в списку лише книжки, що відповідають пошуку', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    await user.type(screen.getByRole('searchbox'), 'Космос')

    expect(
      await screen.findByRole('article', { name: 'Космос' }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(1)
  })

  it('залишає в списку лише книжки обраного жанру', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    await user.selectOptions(screen.getByLabelText('Жанр'), 'Наука')

    expect(await screen.findAllByRole('article')).toHaveLength(3)
  })

  it('змінює кількість обраних книжок у шапці', async () => {
    const user = userEvent.setup()
    render(<App />)

    const card = await screen.findByRole('article', { name: 'Космос' })
    await user.click(within(card).getByRole('button', { name: 'В обране' }))

    expect(screen.getByText(/Обране: 1/)).toBeInTheDocument()
  })

  it('показує помилку сервера, а «Спробувати ще» завантажує книжки', async () => {
    server.use(
      http.get('/api/books', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    const user = userEvent.setup()
    render(<App />)

    expect(
      await screen.findByText(/Не вдалося завантажити книжки/),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Спробувати ще' }))

    expect(await screen.findAllByRole('article')).toHaveLength(12)
  })

  it('не має порушень доступності після завантаження книжок', async () => {
    const { container } = render(<App />)

    await screen.findAllByRole('article')
    await expectNoAxeViolations(container)
  })
})
