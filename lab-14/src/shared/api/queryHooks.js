import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useUser } from '../auth/session.js'
import { fetchClient } from './fetchClient.js'
import {
  daySessionsQuery,
  movieQuery,
  movieSessionsQuery,
  moviesQuery,
  sessionQuery,
  ticketsQuery,
} from './queries.js'

// Хуки даних вкладки TanStack Query: useQuery і useMutation (§4.6, §4.7).
// Що повертає кожен хук, описано в useApi.js.

export function useMovies() {
  return useQuery(moviesQuery())
}

export function useMovie(movieId) {
  return useQuery(movieQuery(movieId))
}

export function useMovieSessions(movieId) {
  return useQuery(movieSessionsQuery(movieId))
}

export function useDaySessions(day) {
  return useQuery(daySessionsQuery(day))
}

export function useTickets() {
  const user = useUser()
  return useQuery(ticketsQuery(user?.email))
}

export function useBooking(sessionId) {
  const queryClient = useQueryClient()
  const session = useQuery(sessionQuery(sessionId))

  const book = useMutation({
    mutationFn: (seats) => fetchClient.post('/bookings', { sessionId, seats }),
    onSuccess: () => {
      // Нові квитки й менша кількість вільних місць: обидва набори даних
      // застаріли, навіть якщо сторінки вже відкривали раніше.
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
      queryClient.invalidateQueries({ queryKey: ['sessions'] })
    },
    onError: (error) => {
      // 409 — місце зайняв інший глядач: карта залу й вільні місця
      // застаріли.
      if (error.status === 409) {
        queryClient.invalidateQueries({ queryKey: ['sessions'] })
      }
    },
  })

  return { session, book }
}
