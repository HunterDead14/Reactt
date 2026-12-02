import { getToken } from '../auth/session.js'
import { HttpError } from './HttpError.js'

// API-клієнт на fetch (§4.4). Обидва клієнти, цей і axiosClient.js (§4.5),
// виконують той самий контракт, і його перевіряють ті самі тести,
// tests/client.test.js:
//
// - get(path, { signal }) надсилає GET на адресу '/api' + path, а
//   post(path, body, { signal }) — POST з тілом body. Обидва повертають
//   проміс, який завершується тілом відповіді, прочитаним з JSON;
// - відповідь зі статусом поза 200–299 відхиляє проміс помилкою
//   HttpError(status, message, body) з ./HttpError.js. message — поле
//   message тіла відповіді або «Помилка <status>», якщо такого поля немає
//   чи тіло не в JSON;
// - запит, який не дійшов до сервера, відхиляє проміс помилкою
//   HttpError(0, 'Сервер недоступний');
// - запит, скасований через signal, відхиляє проміс тією помилкою
//   скасування, яку кинув fetch (чи Axios), а не HttpError;
// - якщо користувач увійшов, тобто getToken() з ../auth/session.js
//   повертає токен, запит має заголовок Authorization: Bearer <токен>.
//   Запит гостя такого заголовка не має;
// - post надсилає body як JSON із заголовком
//   Content-Type: application/json.

// Тіло відповіді, прочитане з JSON, або null, якщо тіло не JSON.
async function readBody(response) {
  const type = response.headers.get('Content-Type') ?? ''
  if (!type.includes('application/json')) return null
  try {
    return await response.json()
  } catch {
    return null
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = { Accept: 'application/json' }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const settings = { method, headers, signal }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    settings.body = JSON.stringify(body)
  }

  let response
  try {
    response = await fetch(`/api${path}`, settings)
  } catch (error) {
    // Скасування — не помилка сервера: віддаємо помилку fetch як є.
    if (signal?.aborted) throw error
    throw new HttpError(0, 'Сервер недоступний')
  }

  if (!response.ok) {
    const responseBody = await readBody(response)
    throw new HttpError(
      response.status,
      responseBody?.message ?? `Помилка ${response.status}`,
      responseBody,
    )
  }

  return readBody(response)
}

export const fetchClient = {
  get(path, { signal } = {}) {
    return request(path, { signal })
  },
  post(path, body, { signal } = {}) {
    return request(path, { method: 'POST', body, signal })
  },
}
