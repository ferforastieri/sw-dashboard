import { createBrowserRouter } from 'react-router-dom';

import { SidebarLayout } from './components/layout/sidebar-layout';
import { Error as ErrorPage } from './components/shared/error';
import { NotFound } from './components/shared/not-found';
import HomePage from './pages/HomePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SidebarLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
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