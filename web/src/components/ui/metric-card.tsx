import { forwardRef } from 'react'
import { cn } from '@/lib'
import { useAdaptiveFontSize } from '@/hooks/useAdaptiveFontSize'
import { formatInteger } from '@/utils'

export interface MetricCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  value: string | number
  subtitle?: string
  secondaryValue?: string | number
  blocked?: number
  icon?: React.ElementType
  trend?: {
    value: number
    label: string
    isPositive?: boolean
  }
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'blue' | 'blue-light' | 'dark' | 'pink'
}

const MetricCard = forwardRef<HTMLDivElement, MetricCardProps>(
  ({ className, title, value, subtitle, secondaryValue, blocked, icon: Icon, trend, variant = 'default', ...props }, ref) => {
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

    const valueStr = value.toString()
    const valueLength = valueStr.length
    
    let minSize = 14, maxSize = 30
    if (valueLength > 12) { minSize = 12; maxSize = 18 }
    else if (valueLength > 9) { minSize = 14; maxSize = 20 }
    else if (valueLength > 6) { minSize = 16; maxSize = 24 }

    const { ref: titleRef, fontSize: titleSize } = useAdaptiveFontSize(title, {
      minSize: 9,
      maxSize: 14,
      baseFactor: 0.06
    })

    const { ref: valueRef, fontSize: valueSize } = useAdaptiveFontSize(valueStr, {
      minSize,
      maxSize,
      baseFactor: 0.12
    })

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 p-3 sm:p-4 md:p-5 lg:p-6 shadow-sm transition-all hover:shadow-md h-[90px] sm:h-[95px] md:h-[100px] lg:h-[92px] xl:h-[88px] 2xl:h-[110px] flex flex-col',
          variants[variant],
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex-1 flex flex-col justify-start min-w-0">
            <div className="min-w-0">
              <p 
                ref={titleRef as React.RefObject<HTMLParagraphElement>}
                className={`font-medium leading-tight truncate sm:break-words ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white/80' : 'text-muted-foreground'}`}
                style={{ fontSize: titleSize }}
                title={title}
              >
                {title}
              </p>
              <p 
                ref={valueRef as React.RefObject<HTMLParagraphElement>}
                className={`font-bold mt-1 leading-tight truncate sm:break-all ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white' : 'text-foreground'}`}
                style={{ fontSize: valueSize }}
                title={valueStr}
              >
                {value}
              </p>
            </div>
            <div className="mt-1">
              {secondaryValue && (
                <p className={`text-xs sm:text-sm leading-tight ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white/70' : 'text-muted-foreground'}`}>
                  {secondaryValue}
                </p>
              )}
              {subtitle && (
                <p className={`text-xs sm:text-sm leading-tight ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white/70' : 'text-muted-foreground'}`}>
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end justify-start gap-2">
            {blocked !== undefined && blocked > 0 && (
              <p className={`text-xs sm:text-sm leading-tight font-semibold ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-red-300' : 'text-red-600'}`}>
                {formatInteger(blocked)} bloqueados
              </p>
            )}
            {Icon && (
              <div className="flex-shrink-0">
                <Icon className={`h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 ${variant === 'blue' || variant === 'dark' || variant === 'blue-light' ? 'text-white/70' : 'text-muted-foreground'}`} />
              </div>
            )}
          </div>
        </div>
        
        {trend && (
          <div className="mt-2 flex items-center">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-xs sm:text-sm font-medium text-green-600">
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
