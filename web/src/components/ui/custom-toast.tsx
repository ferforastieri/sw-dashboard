import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/react/24/outline'
import { useEffect, useState } from 'react'

interface ToastProps {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  description?: string
  duration?: number
  onClose: (id: string) => void
}

const toastConfig = {
  success: {
    icon: CheckCircleIcon,
    iconColor: 'text-green-600',
    iconBg: 'bg-green-100',
    gradient: 'from-sherwin-blue to-sherwin-blue-dark',
    borderColor: 'border-sherwin-blue',
  },
  error: {
    icon: XCircleIcon,
    iconColor: 'text-red-600',
    iconBg: 'bg-red-100',
    gradient: 'from-sherwin-blue to-sherwin-blue-dark',
    borderColor: 'border-sherwin-blue',
  },
  warning: {
    icon: ExclamationTriangleIcon,
    iconColor: 'text-yellow-600',
    iconBg: 'bg-yellow-100',
    gradient: 'from-sherwin-blue to-sherwin-blue-dark',
    borderColor: 'border-sherwin-blue',
  },
  info: {
    icon: InformationCircleIcon,
    iconColor: 'text-sherwin-blue',
    iconBg: 'bg-sherwin-blue/10',
    gradient: 'from-sherwin-blue to-sherwin-blue-dark',
    borderColor: 'border-sherwin-blue',
  },
}

export function CustomToast({ id, type, title, description, duration = 4000, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)
  const config = toastConfig[type]
  const Icon = config.icon

  useEffect(() => {
    // Animação de entrada
    const timer = setTimeout(() => setIsVisible(true), 10)
    
    // Auto close
    const closeTimer = setTimeout(() => {
      handleClose()
    }, duration)

    return () => {
      clearTimeout(timer)
      clearTimeout(closeTimer)
    }
  }, [duration])

  const handleClose = () => {
    setIsLeaving(true)
    setTimeout(() => {
      onClose(id)
    }, 300) // Tempo da animação de saída
  }

  return (
    <div className={`
      fixed top-8 left-1/2 transform -translate-x-1/2 z-50
      max-w-md w-full mx-4
      transition-all duration-300 ease-out
      ${isVisible && !isLeaving 
        ? 'opacity-100 scale-100 translate-y-0' 
        : 'opacity-0 scale-95 -translate-y-4'
      }
    `}>
      <div className={`
        relative overflow-hidden
        bg-white dark:bg-gray-800
        rounded-lg shadow-lg
        border-l-4 ${config.borderColor}
        border border-sherwin-blue/20 dark:border-sherwin-blue/30
      `}>
        <div className="relative p-4">
          <div className="flex items-center space-x-3">
            {/* Ícone */}
            <div className={`
              flex-shrink-0 w-8 h-8 rounded-full
              ${config.iconBg}
              flex items-center justify-center
            `}>
              <Icon className={`w-5 h-5 ${config.iconColor}`} />
            </div>
            
            {/* Conteúdo */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                {title}
              </h3>
              {description && (
                <p className="text-gray-600 dark:text-gray-300 text-xs mt-1">
                  {description}
                </p>
              )}
            </div>
            
            {/* Botão de fechar */}
            <button
              onClick={handleClose}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors p-1"
            >
              <XCircleIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* Barra de progresso */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-sherwin-blue/10 dark:bg-sherwin-blue/20">
          <div 
            className="h-full bg-gradient-to-r from-sherwin-blue to-sherwin-blue-dark transition-all ease-linear"
            style={{
              animation: `shrink ${duration}ms linear forwards`
            }}
          />
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes shrink {
            from { width: 100% }
            to { width: 0% }
          }
        `
      }} />
    </div>
  )
}

// Hook para gerenciar toasts
export function useCustomToast() {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const showToast = (type: 'success' | 'error' | 'warning' | 'info', title: string, description?: string, duration?: number) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newToast: ToastProps = {
      id,
      type,
      title,
      description,
      duration,
      onClose: (toastId) => {
        setToasts(prev => prev.filter(toast => toast.id !== toastId))
      }
    }
    
    setToasts(prev => [...prev, newToast])
  }

  const ToastContainer = () => (
    <div className="fixed inset-0 pointer-events-none z-50">
      {toasts.map(toast => (
        <CustomToast key={toast.id} {...toast} />
      ))}
    </div>
  )

  return { showToast, ToastContainer }
}