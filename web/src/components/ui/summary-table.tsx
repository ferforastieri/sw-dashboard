import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface SummaryTableProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  data: {
    label: string
    value: string | number
  }[]
  variant?: 'blue' | 'pink' | 'green' | 'purple'
}

const SummaryTable = forwardRef<HTMLDivElement, SummaryTableProps>(
  ({ className, title, data, variant = 'blue', ...props }, ref) => {
    const variants = {
      blue: 'border-sherwin-blue bg-white text-gray-900 dark:border-sherwin-blue dark:bg-gray-800 dark:text-gray-100',
      pink: 'border-pink-400 bg-white text-gray-900 dark:border-pink-400 dark:bg-gray-800 dark:text-gray-100',
      green: 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20',
      purple: 'border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-900/20',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 p-6',
          variants[variant],
          className
        )}
        {...props}
      >
        <h3 className={`text-lg font-semibold mb-4 ${variant === 'blue' || variant === 'pink' ? 'text-gray-900 dark:text-gray-100' : 'text-gray-900 dark:text-gray-100'}`}>
          {title}
        </h3>
        
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className={`text-sm ${variant === 'blue' || variant === 'pink' ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600 dark:text-gray-400'}`}>
                {item.label}:
              </span>
              <span className={`text-sm font-medium ${variant === 'blue' || variant === 'pink' ? 'text-gray-900 dark:text-gray-100' : 'text-gray-900 dark:text-gray-100'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  }
)

SummaryTable.displayName = 'SummaryTable'

export { SummaryTable }
