import { createBrowserRouter } from 'react-router-dom';

import { SidebarLayout } from './components/layout/sidebar-layout';
import { Error as ErrorPage } from './components/shared/error';
import { NotFound } from './components/shared/not-found';
import { LoginPage } from './pages/auth';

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
    path: '/dashboard',
    element: <SidebarLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <div className="p-6"><h1 className="text-2xl font-bold">Dashboard em breve...</h1></div>,
      },
      // Futuras páginas do dashboard
      // { path: 'users', element: <UsersPage /> },
      // { path: 'reports', element: <ReportsPage /> },
      // { path: 'settings', element: <SettingsPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);