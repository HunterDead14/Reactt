import axios from 'axios'
import { getToken } from '../auth/session.js'
import { HttpError } from './HttpError.js'

// API-клієнт на Axios (§4.5): ті самі методи get і post і той самий
// контракт, що описаний у fetchClient.js, і ті самі тести,
// tests/client.test.js.

// Екземпляр зі своєю базовою адресою: шлях /movies він надсилає на
// /api/movies.
const instance = axios.create({ baseURL: '/api' })

// Перехоплювач запиту додає токен користувача, який увійшов.
instance.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Перехоплювач відповіді: успішну відповідь перетворює на її тіло, як
// fetchClient, а помилку — на HttpError.
instance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Скасування — не помилка сервера: віддаємо його як є.
    if (axios.isCancel(error)) throw error

    if (!error.response) {
      throw new HttpError(0, 'Сервер недоступний')
    }

    const { status, data } = error.response
    const message =
      data && typeof data === 'object' && data.message
        ? data.message
        : `Помилка ${status}`
    throw new HttpError(status, message, data ?? null)
  },
)

export const axiosClient = {
  get(path, { signal } = {}) {
    return instance.get(path, { signal })
  },
  post(path, body, { signal } = {}) {
    return instance.post(path, body, { signal })
  },
}
