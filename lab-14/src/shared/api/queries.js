import { queryOptions } from '@tanstack/react-query'
import { fetchClient } from './fetchClient.js'

// Запити вкладки TanStack Query: ключ і функція запиту описані разом, в
// одному місці. Ключі йдуть від загального до конкретного, тож інвалідація
// ['sessions'] у §4.7 позначить застарілими всі дані сеансів.

export function moviesQuery() {
  return queryOptions({
    queryKey: ['movies'],
    queryFn: ({ signal }) => fetchClient.get('/movies', { signal }),
  })
}

export function movieQuery(movieId) {
  return queryOptions({
    queryKey: ['movies', movieId],
    queryFn: ({ signal }) => fetchClient.get(`/movies/${movieId}`, { signal }),
  })
}

export function movieSessionsQuery(movieId) {
  return queryOptions({
    queryKey: ['sessions', { movieId }],
    queryFn: ({ signal }) =>
      fetchClient.get(`/sessions?movieId=${movieId}`, { signal }),
  })
}

export function daySessionsQuery(day) {
  return queryOptions({
    queryKey: ['sessions', { day }],
    queryFn: ({ signal }) =>
      fetchClient.get(`/sessions?day=${day}`, { signal }),
  })
}

export function sessionQuery(sessionId) {
  return queryOptions({
    // Місця займають інші глядачі, тож карту залу запитуємо щоразу, коли
    // відкривають бронювання.
    staleTime: 0,
    queryKey: ['sessions', sessionId],
    queryFn: ({ signal }) =>
      fetchClient.get(`/sessions/${sessionId}`, { signal }),
  })
}

export function ticketsQuery(email) {
  return queryOptions({
    // Відповідь залежить від користувача, тому пошта — частина ключа.
    queryKey: ['tickets', email],
    queryFn: ({ signal }) => fetchClient.get('/tickets', { signal }),
  })
}
