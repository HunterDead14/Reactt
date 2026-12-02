import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { routes } from './routes.js'
import { createQueryClient } from './queryClient.js'
import ServerPanel from './ServerPanel.jsx'

// Роутер і клієнт TanStack Query створюються один раз, поза компонентом:
// інакше вони створювалися б заново на кожному рендері App, разом із
// порожнім кешем.
const router = createBrowserRouter(routes)
const queryClient = createQueryClient()

// Під сайтом — панель навчального сервера, у куті — Devtools TanStack Query.
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ServerPanel />
      <ReactQueryDevtools />
    </QueryClientProvider>
  )
}
