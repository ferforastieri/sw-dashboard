import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface ProgressTableData {
  id: number
  name: string
  percentage: number
  value: number
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'yellow'
}

export interface ProgressTableProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  data: ProgressTableData[]
  maxValue?: number
}

const ProgressTable = forwardRef<HTMLDivElement, ProgressTableProps>(
  ({ className, title, data, maxValue, ...props }, ref) => {
    const tableMaxValue = maxValue || Math.max(...data.map(d => d.value))

    const getColorClasses = (color: string) => {
      const colors = {
        blue: 'bg-sherwin-blue text-white',
        green: 'bg-green-500 text-white',
        purple: 'bg-purple-500 text-white',
        orange: 'bg-orange-600 text-white',
        red: 'bg-red-500 text-white',
        yellow: 'bg-yellow-500 text-white',
      }
      return colors[color as keyof typeof colors] || colors.blue
    }

    const getProgressBarColor = (color: string) => {
      const colors = {
        blue: 'bg-sherwin-blue',
        green: 'bg-green-500',
        purple: 'bg-purple-500',
        orange: 'bg-orange-600',
        red: 'bg-red-500',
        yellow: 'bg-yellow-500',
      }
      return colors[color as keyof typeof colors] || colors.blue
    }

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800',
          className
        )}
        {...props}
      >
        <h3 className="text-sm font-semibold text-sherwin-blue dark:text-sherwin-blue-light mb-4">
          {title}
        </h3>
        
        {/* Table Header */}
        <div className="grid grid-cols-4 gap-4 mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 text-center">#</div>
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400">Nome</div>
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400">% Pintores</div>
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 text-center">Pintores</div>
        </div>
        
        {/* Table Body */}
        <div className="space-y-3">
          {data.map((item, index) => {
            const percentage = (item.value / tableMaxValue) * 100
            return (
              <div key={item.id} className="grid grid-cols-4 gap-4 items-center">
                {/* Index */}
                <div className="text-xs font-medium text-gray-600 dark:text-gray-300 text-center">
                  {index + 1}
                </div>
                
                {/* Name */}
                <div className="text-xs font-medium text-gray-900 dark:text-gray-100 truncate">
                  {item.name}
                </div>
                
                {/* Progress Bar */}
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={cn(
                        'h-2 rounded-full transition-all duration-500',
                        getProgressBarColor(item.color)
                      )}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 w-8 text-right">
                    {percentage.toFixed(0)}%
                  </span>
                </div>
                
                {/* Value Badge */}
                <div className="flex justify-center">
                  <span className={cn(
                    'px-3 py-1 rounded-full text-xs font-medium',
                    getColorClasses(item.color)
                  )}>
                    {item.value.toLocaleString()}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }
)

ProgressTable.displayName = 'ProgressTable'

export { ProgressTable }

