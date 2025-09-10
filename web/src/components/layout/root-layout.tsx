import { Outlet } from 'react-router-dom'

import { ThemeToggle } from '@/components/theme'

export function RootLayout() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar direita com Theme Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <div className="bg-card border rounded-lg p-2 shadow-lg">
          <ThemeToggle />
        </div>
      </div>

      {/* Conteúdo principal */}
      <main className="min-h-screen">
        <Outlet />
      </main>
    </div>
  )
}
