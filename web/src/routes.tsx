import { createBrowserRouter } from 'react-router-dom'

import { SidebarLayout } from './components/layout/sidebar-layout'
import { Error as ErrorPage } from './components/shared/error'
import { NotFound } from './components/shared/not-found'
import { LoginPage } from './pages/auth'
import { FindYourPainterPage } from './pages/find-your-painter'
import { OverviewPage } from './pages/overview'
import { SwProCoursesPage } from './pages/sw-pro-courses'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LoginPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: '/visao-geral',
    element: <SidebarLayout />,
    errorElement: <ErrorPage />,
    children: [
        {
          index: true,
          element: <OverviewPage />,
        },
    ],
  },
  {
    path: '/ache-seu-pintor',
    element: <SidebarLayout />,
    errorElement: <ErrorPage />,
    children: [
        {
          index: true,
          element: <FindYourPainterPage />,
        },
    ],
  },
  {
    path: '/cursos',
    element: <SidebarLayout />,
    errorElement: <ErrorPage />,
    children: [
        {
          index: true,
          element: <SwProCoursesPage />,
        },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
])
