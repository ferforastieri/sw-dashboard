import { createContext, useContext, useState, useRef } from 'react'
import { Outlet } from 'react-router-dom'

import { Sidebar } from '@/components/shared/sidebar'
import { HeaderBar } from '@/components/shared/header-bar'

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
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null)
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null)
  const [isScrolling, setIsScrolling] = useState(false)
  const [scrollTimeout, setScrollTimeout] = useState<NodeJS.Timeout | null>(null)
  const mainRef = useRef<HTMLDivElement>(null)

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }

    const minSwipeDistance = 50
    const maxVerticalSwipe = 100 
    const scrollThreshold = 10

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    })
    setIsScrolling(false)
    
    if (scrollTimeout) {
      clearTimeout(scrollTimeout)
      setScrollTimeout(null)
    }
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    })

    if (touchStart && touchEnd) {
      const distanceY = Math.abs(touchStart.y - e.targetTouches[0].clientY)
      const distanceX = Math.abs(touchStart.x - e.targetTouches[0].clientX)
      
      if (distanceY > distanceX && distanceY > scrollThreshold) {
        setIsScrolling(true)
        
        if (scrollTimeout) {
          clearTimeout(scrollTimeout)
        }
        const timeout = setTimeout(() => {
          setIsScrolling(false)
        }, 150)
        setScrollTimeout(timeout)
      }
    }
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    if (isScrolling) {
      return
    }

    const distanceX = touchStart.x - touchEnd.x
    const distanceY = touchStart.y - touchEnd.y
    const isLeftSwipe = distanceX > minSwipeDistance
    const isRightSwipe = distanceX < -minSwipeDistance
    const isUpSwipe = distanceY > minSwipeDistance
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY)
    const isVerticalSwipe = Math.abs(distanceY) > Math.abs(distanceX)

    if (isRightSwipe && isHorizontalSwipe && Math.abs(distanceY) < maxVerticalSwipe) {
      setSidebarOpen(true)
    }
    
    if (isLeftSwipe && isHorizontalSwipe && Math.abs(distanceY) < maxVerticalSwipe) {
      setSidebarOpen(false)
    }

    if (isUpSwipe && isVerticalSwipe && Math.abs(distanceX) < maxVerticalSwipe) {
      setSidebarOpen(false)
    }
  }

  return (
    <SidebarContext.Provider value={{ sidebarCollapsed, toggleSidebar }}>
      <div className="min-h-screen bg-background">
        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          collapsed={sidebarCollapsed}
          toggleSidebar={toggleSidebar}
        />

        <HeaderBar onMenuClick={() => setSidebarOpen(true)} />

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
