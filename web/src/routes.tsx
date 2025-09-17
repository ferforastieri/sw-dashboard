import { createBrowserRouter } from 'react-router-dom'

import { SidebarLayout } from './components/layout/sidebar-layout'
import { Error as ErrorPage } from './components/shared/error'
import { NotFound } from './components/shared/not-found'
import { LoginPage, ForgotPasswordPage } from './pages/auth'
import { FindYourPainterPage } from './pages/find-your-painter'
import { OverviewPage } from './pages/overview'
import { PrizeViewPage } from './pages/prize-view'
import { RegionViewPage } from './pages/region-view'
import { StoreViewPage } from './pages/store-view'
import { PainterDetailPage } from './pages/painter-detail'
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
    path: '/esqueci-a-senha',
    element: <ForgotPasswordPage />,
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
    path: '/visao-por-regiao',
    element: <SidebarLayout />,
    errorElement: <ErrorPage />,
    children: [
        {
          index: true,
          element: <RegionViewPage />,
        },
    ],
  },
  {
    path: '/visao-por-premios',
    element: <SidebarLayout />,
    errorElement: <ErrorPage />,
    children: [
        {
          index: true,
          element: <PrizeViewPage />,
        },
    ],
  },
  {
    path: '/visao-por-lojas',
    element: <SidebarLayout />,
    errorElement: <ErrorPage />,
    children: [
        {
          index: true,
          element: <StoreViewPage />,
        },
    ],
  },
  {
    path: '/detalhes/:origin/:id',
    element: <SidebarLayout />,
    errorElement: <ErrorPage />,
    children: [
        {
          index: true,
          element: <PainterDetailPage />,
        },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
])
