import AccountLayout from '../routes/account/AccountLayout.jsx'
import ProfilePage from '../routes/account/ProfilePage.jsx'
import TicketsPage from '../routes/account/TicketsPage.jsx'
import BookingPage from '../routes/booking/BookingPage.jsx'
import LoginPage from '../routes/login/LoginPage.jsx'
import MoviePage from '../routes/movie/MoviePage.jsx'
import MoviesPage from '../routes/movies/MoviesPage.jsx'
import SchedulePage from '../routes/schedule/SchedulePage.jsx'
import NotFoundPage from '../shared/components/NotFoundPage.jsx'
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
    children: [
      { index: true, Component: MoviesPage },
      { path: 'movies/:movieId', Component: MoviePage },
      { path: 'schedule', Component: SchedulePage },
      { path: 'login', Component: LoginPage },
      // Кабінет — макет усередині макета: власний заголовок і меню над
      // «Профілем» та «Моїми квитками».
      {
        path: 'account',
        Component: AccountLayout,
        children: [
          { index: true, Component: ProfilePage },
          { path: 'tickets', Component: TicketsPage },
        ],
      },
      { path: 'booking/:sessionId', Component: BookingPage },
      // Останній: збігається з будь-якою адресою, якої немає вище. Стоїть
      // усередині /, тож «Сторінку не знайдено» видно під шапкою сайту.
      { path: '*', Component: NotFoundPage },
    ],
  },
]
