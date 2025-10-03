import { UserIcon, KeyIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/contexts/toast-context'
import { ThemeToggle } from '@/components/theme'
import { ChangePasswordModal } from '@/pages/auth/components/change-password-modal'
import logoSwDark from '@/assets/icons/logo-sw-dark.png'

interface HeaderBarProps {
  onMenuClick: () => void
}

export function HeaderBar({ onMenuClick }: HeaderBarProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [changePasswordModalOpen, setChangePasswordModalOpen] = useState(false)
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null)
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null)
  const { user, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleLogout = () => {
    setUserMenuOpen(false)
    showToast('success', 'Até mais!', 'Você foi desconectado com sucesso')
    logout()
    navigate('/login')
  }

  const handleChangePassword = () => {
    setChangePasswordModalOpen(true)
    setUserMenuOpen(false)
  }

  const minSwipeDistance = 50
  const maxHorizontalSwipe = 100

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
    const isDownSwipe = distanceY < -minSwipeDistance
    const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX)

    if (isDownSwipe && isVerticalSwipe && Math.abs(distanceX) < maxHorizontalSwipe) {
      onMenuClick()
    }
  }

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
    <>
      <div 
        className="sticky top-0 z-40 bg-sherwin-blue dark:bg-gray-900 text-white lg:hidden border-b border-white/10 dark:border-gray-700"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="p-2 rounded-lg text-white hover:bg-white/10 dark:hover:bg-white/20 transition-colors duration-200"
              onClick={onMenuClick}
            >
              <span className="sr-only">Abrir sidebar</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <img
              src={logoSwDark}
              alt="Sherwin Williams"
              className="h-8 w-auto"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="p-2">
              <ThemeToggle />
            </div>

            <div className="relative">
              <button
                type="button"
                className="p-2 rounded-lg text-white hover:bg-white/10 dark:hover:bg-white/20 transition-colors duration-200"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                data-mobile-user-button
              >
                <span className="sr-only">Menu do usuário</span>
                <UserIcon className="h-6 w-6" aria-hidden="true" />
              </button>

              {userMenuOpen && (
                <div 
                  className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-600 py-1 z-50 max-h-64 overflow-y-auto"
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
                    onClick={handleChangePassword}
                    className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <KeyIcon className="h-4 w-4 flex-shrink-0" />
                    <span>Alterar Senha</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <ArrowRightOnRectangleIcon className="h-4 w-4 flex-shrink-0" />
                    <span>Sair</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ChangePasswordModal 
        isOpen={changePasswordModalOpen}
        onClose={() => setChangePasswordModalOpen(false)}
      />
    </>
  )
}
