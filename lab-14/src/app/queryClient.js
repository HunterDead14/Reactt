import { QueryClient } from '@tanstack/react-query'
import { HttpError } from '../shared/api/HttpError.js'

// Клієнт TanStack Query: у ньому зберігається кеш даних з сервера (§4.6).
// createQueryClient() викликають App.jsx і тести, тож кожен тест отримує
// новий клієнт із вашими налаштуваннями.
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Дані свіжі хвилину: сторінка, відкрита вдруге протягом цього часу,
        // показує кеш без нового запиту.
        staleTime: 60_000,
        // Повторювати лише те, що може вдатися наступного разу: 500 і
        // недоступний сервер. Помилку 404 не повторюємо. failureCount — це
        // кількість уже зроблених повторних спроб, тож true для 0 і 1 дає
        // три запити разом із першим.
        retry: (failureCount, error) =>
          failureCount < 2 &&
          error instanceof HttpError &&
          (error.status === 0 || error.status >= 500),
      },
    },
  })
}
