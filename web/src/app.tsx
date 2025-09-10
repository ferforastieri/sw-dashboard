import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'

import { ThemeProvider } from './components/theme'
import { router } from './routes'

export function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="sw-dashboard-theme">
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </ThemeProvider>
  )
}