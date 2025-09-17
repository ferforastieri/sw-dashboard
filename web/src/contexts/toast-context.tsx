import { createContext, useContext, ReactNode } from 'react'
import { useCustomToast } from '@/components/ui'

interface ToastContextType {
  showToast: (type: 'success' | 'error' | 'warning' | 'info', title: string, description?: string, duration?: number) => void
  ToastContainer: () => JSX.Element
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const { showToast, ToastContainer } = useCustomToast()

  return (
    <ToastContext.Provider value={{ showToast, ToastContainer }}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
