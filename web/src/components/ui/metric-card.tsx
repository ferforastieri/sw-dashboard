import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface MetricCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  value: string | number
  subtitle?: string
  secondaryValue?: string | number
  icon?: React.ElementType
  trend?: {
    value: number
    label: string
    isPositive?: boolean
  }
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'blue' | 'blue-light' | 'dark' | 'pink'
}

const MetricCard = forwardRef<HTMLDivElement, MetricCardProps>(
  ({ className, title, value, subtitle, secondaryValue, icon: Icon, trend, variant = 'default', ...props }, ref) => {
    const variants = {
      default: 'border-border bg-card dark:border-gray-700 dark:bg-gray-800',
      success: 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20',
      warning: 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-green-900/20',
      danger: 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20',
      blue: 'border-sherwin-blue bg-gradient-to-br from-sherwin-blue to-sherwin-blue-light text-white dark:from-sherwin-blue dark:to-sherwin-blue-light',
      'blue-light': 'border-sherwin-blue-light bg-sherwin-blue-light/60 text-white dark:border-sherwin-blue-light dark:bg-sherwin-blue-light/40 dark:text-white',
      dark: 'border-sherwin-black bg-sherwin-black text-white dark:border-gray-600 dark:bg-gray-700',
      pink: 'border-pink-200 bg-pink-50 dark:border-pink-800 dark:bg-pink-900/20',
    }

    // Função para determinar o tamanho da fonte baseado no valor
    const getValueFontSize = (value: string | number) => {
      const valueStr = value.toString()
      const length = valueStr.length
      
      if (length <= 6) return 'text-3xl' // Até 6 caracteres: 1.000
      if (length <= 9) return 'text-2xl' // 7-9 caracteres: 1.000.000
      if (length <= 12) return 'text-xl' // 10-12 caracteres: 1.000.000.000
      return 'text-lg' // Mais de 12 caracteres
    }

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 p-6 shadow-sm transition-all hover:shadow-md h-32 flex flex-col',
          variants[variant],
          className
        )}
        {...props}
      >
        <div className="flex items-start justify-between flex-1">
          <div className="flex-1 flex flex-col justify-between h-full">
            <div>
              <p className={`text-sm font-medium ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white/80' : 'text-muted-foreground'}`}>
                {title}
              </p>
              <p className={`${getValueFontSize(value)} font-bold mt-2 ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white' : 'text-foreground'}`}>
                {value}
              </p>
            </div>
            <div className="mt-auto">
              {secondaryValue && (
                <p className={`text-sm ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white/70' : 'text-muted-foreground'}`}>
                  {secondaryValue}
                </p>
              )}
              {subtitle && (
                <p className={`text-sm ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white/70' : 'text-muted-foreground'}`}>
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {Icon && (
            <div className="ml-4 flex-shrink-0">
              <Icon className={`h-8 w-8 ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white/70' : 'text-muted-foreground'}`} />
            </div>
          )}
        </div>
        
        {trend && (
          <div className="mt-2 flex items-center">
            <svg className="w-4 h-4 text-green-600 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium text-green-600">
              {trend.value > 0 ? '+' : ''}{trend.value} {trend.label}
            </span>
          </div>
        )}
      </div>
    )
  }
)

MetricCard.displayName = 'MetricCard'

export { MetricCard }
