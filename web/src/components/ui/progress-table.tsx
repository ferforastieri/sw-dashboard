import { forwardRef } from 'react'
import { cn } from '@/lib'
import { ProgressBar } from './progress-bar'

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

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 border-gray-200 bg-white p-6 shadow-sm flex flex-col dark:border-gray-700 dark:bg-gray-800',
          className
        )}
        {...props}
      >
        <h3 className="text-lg font-semibold text-sherwin-blue dark:text-sherwin-blue-light mb-4 flex-shrink-0">
          {title}
        </h3>
        
        <div className="flex-1 overflow-hidden">
          <div className="space-y-3">
            {data.map((item, index) => (
              <div key={item.id} className="flex items-center space-x-4">
                {/* Index */}
                <div className="w-8 text-sm font-medium text-gray-600 dark:text-gray-300 flex-shrink-0">
                  {item.id}
                </div>
                
                {/* Name */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {item.name}
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="flex-1 min-w-0">
                  <ProgressBar
                    value={item.value}
                    max={tableMaxValue}
                    color={item.color}
                    size="sm"
                  />
                </div>
                
                {/* Value */}
                <div className="w-16 text-sm font-medium text-gray-900 dark:text-gray-100 text-right flex-shrink-0">
                  {item.value.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
)

ProgressTable.displayName = 'ProgressTable'

export { ProgressTable }
