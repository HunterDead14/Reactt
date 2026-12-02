import { useEffect, useState } from 'react'
import { useClient } from './client.js'

// Хуки даних вкладок fetch і Axios: запит в ефекті, стан — у компоненті. Що
// повертає кожен хук, описано в useApi.js.
//
// Запит надсилає клієнт обраної вкладки: fetchClient у вкладці fetch,
// axiosClient у вкладці Axios. Ефект створює AbortController і скасовує
// запит, відповідь на який уже не потрібна, а відповідь записує в стан лише
// тоді, коли сигнал не скасовано.
function useRequest(path) {
  const client = useClient()
  const [version, setVersion] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    client.get(path, { signal }).then(
      (data) => {
        if (!signal.aborted) setResult({ path, data, error: null })
      },
      (error) => {
        if (!signal.aborted) setResult({ path, data: undefined, error })
      },
    )
    return () => controller.abort()
  }, [client, path, version])

  // Результат зберігається разом з адресою: поки він стосується іншого
  // path, даних для поточного ще немає.
  const current = result?.path === path ? result : null
  return {
    data: current?.data,
    isPending: current === null,
    isError: Boolean(current?.error),
    error: current?.error ?? null,
    refetch: () => setVersion((count) => count + 1),
  }
}

export function useMovies() {
  return useRequest('/movies')
}

export function useMovie(movieId) {
  return useRequest(`/movies/${movieId}`)
}

export function useMovieSessions(movieId) {
  return useRequest(`/sessions?movieId=${movieId}`)
}

export function useDaySessions(day) {
  return useRequest(`/sessions?day=${day}`)
}

export function useTickets() {
  return useRequest('/tickets')
}

// Бронювання: запит на /bookings надсилає mutate, а isPending і помилку
// тримає власний стан. Після 409 карта залу застаріла, тож mutate ще й
// просить session.refetch().
export function useBooking(sessionId) {
  const client = useClient()
  const session = useRequest(`/sessions/${sessionId}`)
  const [bookState, setBookState] = useState({ isPending: false, error: null })

  function mutate(seats, { onSuccess, onError } = {}) {
    setBookState({ isPending: true, error: null })
    client.post('/bookings', { sessionId, seats }).then(
      () => {
        setBookState({ isPending: false, error: null })
        onSuccess?.()
      },
      (error) => {
        setBookState({ isPending: false, error })
        if (error.status === 409) session.refetch()
        onError?.(error)
      },
    )
  }

  return {
    session,
    book: {
      mutate,
      isPending: bookState.isPending,
      isError: bookState.error !== null,
      error: bookState.error,
    },
  }
}
