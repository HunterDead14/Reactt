import AccountLayout from '../routes/account/AccountLayout.jsx'
import ProfilePage from '../routes/account/ProfilePage.jsx'
import LoginPage from '../routes/login/LoginPage.jsx'
import MoviePage from '../routes/movie/MoviePage.jsx'
import MoviesPage from '../routes/movies/MoviesPage.jsx'
import SchedulePage from '../routes/schedule/SchedulePage.jsx'
import HydrateFallback from '../shared/components/HydrateFallback.jsx'
import NotFoundPage from '../shared/components/NotFoundPage.jsx'
import { guestOnly, requireUser } from './authMiddleware.js'
import RootLayout from './RootLayout.jsx'

// Маршрути сайту: масив об'єктів маршрутів React Router, з якого
// App.jsx створює роутер. Сторінки — компоненти в `Component`, тож цей
// файл обходиться без JSX.
//
// Маршрут / — батьківський: його Component — шапка сайту, а в children —
// сторінки, які вона показує через <Outlet />. Шляхи дітей відносні, без
// / на початку, тож продовжують шлях батька.
export const routes = [
  {
    path: '/',
    Component: RootLayout,
    // Поки працює middleware або завантажується код лінивої сторінки,
    // React Router показує цей компонент. Без нього він пише попередження.
    HydrateFallback,
    children: [
      { index: true, Component: MoviesPage },
      { path: 'movies/:movieId', Component: MoviePage },
      { path: 'schedule', Component: SchedulePage },
      { path: 'login', middleware: [guestOnly], Component: LoginPage },
      // Маршрут без path нічого не додає до адреси: він лише запускає
      // middleware перед кожним дочірнім маршрутом. Одна перевірка закриває
      // і бронювання, і весь кабінет.
      {
        middleware: [requireUser],
        children: [
          {
            path: 'account',
            Component: AccountLayout,
            children: [
              { index: true, Component: ProfilePage },
              {
                path: 'tickets',
                // Код «Моїх квитків» — окремий файл збірки, який браузер
                // завантажує, лише коли сторінку відкривають.
                lazy: {
                  Component: async () =>
                    (await import('../routes/account/TicketsPage.jsx')).default,
                },
              },
            ],
          },
          {
            path: 'booking/:sessionId',
            lazy: {
              Component: async () =>
                (await import('../routes/booking/BookingPage.jsx')).default,
            },
          },
        ],
      },
      // Останній: збігається з будь-якою адресою, якої немає вище. Стоїть
      // усередині /, тож «Сторінку не знайдено» видно під шапкою сайту.
      { path: '*', Component: NotFoundPage },
    ],
  },
]
