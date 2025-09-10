import { AlertTriangle, Home, RefreshCw } from 'lucide-react'

interface ErrorProps {
  message?: string
  onRetry?: () => void
}

export function Error({ 
  message = 'Ops! Algo deu errado. Tente novamente mais tarde.',
  onRetry
}: ErrorProps) {
  const handleGoHome = () => {
    window.location.href = '/'
  }

  const handleRetry = () => {
    if (onRetry) {
      onRetry()
    } else {
      window.location.reload()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="mb-6">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Erro no Sistema
          </h1>
          <p className="text-gray-600 text-sm">
            {message}
          </p>
        </div>
        
        <div className="space-y-3">
          <button
            onClick={handleRetry}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Tentar Novamente
          </button>
          
          <button
            onClick={handleGoHome}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            Voltar ao Início
          </button>
        </div>
        
        <div className="mt-6 text-xs text-gray-400">
          Se o problema persistir, entre em contato com o suporte.
        </div>
      </div>
    </div>
  )
}
