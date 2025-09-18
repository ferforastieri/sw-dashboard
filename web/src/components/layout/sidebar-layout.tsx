import { Bars3Icon, UserIcon } from '@heroicons/react/24/outline'
import { createContext, useContext, useState, useEffect, useRef } from 'react'
import { Outlet } from 'react-router-dom'

import { Sidebar } from '@/components/shared/sidebar'
import { ThemeToggle } from '@/components/theme'
import { useAuth } from '@/hooks/useAuth'
import logoSwDark from '@/assets/icons/logo-sw-dark.png'

interface SidebarContextType {
  sidebarCollapsed: boolean
  toggleSidebar: () => void
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export const useSidebarContext = () => {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error('useSidebarContext must be used within SidebarLayout')
  }
  return context
}

export function SidebarLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null)
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null)
  const mainRef = useRef<HTMLDivElement>(null)

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }

  const handleLogout = () => {
    setUserMenuOpen(false)
    logout()
  }

  // Configurações de swipe
  const minSwipeDistance = 50
  const maxVerticalSwipe = 100 // Máximo de movimento vertical para considerar swipe horizontal

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    })
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    })
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distanceX = touchStart.x - touchEnd.x
    const distanceY = touchStart.y - touchEnd.y
    const isLeftSwipe = distanceX > minSwipeDistance
    const isRightSwipe = distanceX < -minSwipeDistance
    const isDownSwipe = distanceY < -minSwipeDistance
    const isUpSwipe = distanceY > minSwipeDistance
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY)
    const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX)

    // Swipe horizontal (esquerda para direita) - abrir sidebar
    if (isRightSwipe && isHorizontalSwipe && Math.abs(distanceY) < maxVerticalSwipe) {
      setSidebarOpen(true)
    }
    
    // Swipe horizontal (direita para esquerda) - fechar sidebar
    if (isLeftSwipe && isHorizontalSwipe && Math.abs(distanceY) < maxVerticalSwipe) {
      setSidebarOpen(false)
    }

    // Swipe vertical (cima para baixo) - abrir sidebar
    if (isDownSwipe && isVerticalSwipe && Math.abs(distanceX) < maxVerticalSwipe) {
      setSidebarOpen(true)
    }

    // Swipe vertical (baixo para cima) - fechar sidebar
    if (isUpSwipe && isVerticalSwipe && Math.abs(distanceX) < maxVerticalSwipe) {
      setSidebarOpen(false)
    }
  }

  // Fechar dropdown quando clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuOpen) {
        const target = event.target as Element
        const dropdown = document.querySelector('[data-mobile-user-dropdown]')
        const button = document.querySelector('[data-mobile-user-button]')
        
        if (dropdown && !dropdown.contains(target) && button && !button.contains(target)) {
          setUserMenuOpen(false)
        }
      }
    }

    if (userMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [userMenuOpen])

  return (
    <SidebarContext.Provider value={{ sidebarCollapsed, toggleSidebar }}>
      <div className="min-h-screen bg-background">
        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          collapsed={sidebarCollapsed}
        />

        {/* Barra superior mobile com design correto */}
        <div className="sticky top-0 z-40 bg-sherwin-blue dark:bg-blue-900 text-white lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Botão sidebar e logo juntos */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="p-2 rounded-lg text-white hover:bg-white/10 dark:hover:bg-white/20 transition-colors"
                onClick={() => setSidebarOpen(true)}
              >
                <span className="sr-only">Abrir sidebar</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>
              
              {/* Logo SW */}
              <img
                src={logoSwDark}
                alt="Sherwin Williams"
                className="h-8 w-auto"
              />
            </div>

            {/* Botões da direita */}
            <div className="flex items-center gap-2">
              {/* Botão tema */}
              <div className="p-2">
                <ThemeToggle />
              </div>

              {/* Botão usuário */}
              <div className="relative">
                <button
                  type="button"
                  className="p-2 rounded-lg text-white hover:bg-white/10 dark:hover:bg-white/20 transition-colors"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  data-mobile-user-button
                >
                  <span className="sr-only">Menu do usuário</span>
                  <UserIcon className="h-6 w-6" aria-hidden="true" />
                </button>

                {/* Dropdown do usuário */}
                {userMenuOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50"
                    data-mobile-user-dropdown
                  >
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {user?.name || 'Admin'}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {user?.email || 'admin@sw.com'}
                      </p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      Sair
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <main
          ref={mainRef}
          className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'}`}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarContext.Provider>
  )
}
