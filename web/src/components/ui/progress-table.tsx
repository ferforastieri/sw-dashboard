import { forwardRef } from 'react'
import { cn } from '@/lib'
import { ChevronUpIcon, ChevronDownIcon } from '@heroicons/react/24/outline'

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
  onSort?: (sortBy: 'name' | 'percentage' | 'value', sortOrder: 'asc' | 'desc') => void
  isLoading?: boolean
  currentSort?: {
    sortBy: 'name' | 'percentage' | 'value'
    sortOrder: 'asc' | 'desc'
  }
  columnHeaders?: {
    number: string
    name: string
    percentage: string
    value: string
  }
}

const ProgressTable = forwardRef<HTMLDivElement, ProgressTableProps>(
  ({ className, title, data, maxValue, onSort, isLoading, currentSort, columnHeaders, ...props }, ref) => {
    const totalValue = data.reduce((sum, item) => sum + item.value, 0)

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

    const handleSort = (column: 'name' | 'percentage' | 'value') => {
      if (!onSort) return

      let newSortOrder: 'asc' | 'desc'
      
      if (currentSort?.sortBy === column) {
        newSortOrder = currentSort.sortOrder === 'desc' ? 'asc' : 'desc'
      } else {
        newSortOrder = 'desc'
      }

      onSort(column, newSortOrder)
    }

    const getSortIcon = (column: 'name' | 'percentage' | 'value') => {
      const isActive = currentSort?.sortBy === column
      
      if (isActive) {
        return currentSort.sortOrder === 'desc' 
          ? <ChevronDownIcon className="h-4 w-4 text-sherwin-blue transition-all" />
          : <ChevronUpIcon className="h-4 w-4 text-sherwin-blue transition-all" />
      }
      
      return (
        <div className="flex flex-col -space-y-1 opacity-50 hover:opacity-75 transition-opacity">
          <ChevronUpIcon className="h-3 w-3" />
          <ChevronDownIcon className="h-3 w-3" />
        </div>
      )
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
        
        <div className="flex items-center mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 text-left w-6">{columnHeaders?.number || '#'}</div>
          
          <button
            onClick={() => handleSort('name')}
            disabled={isLoading}
            className={cn(
              "text-xs font-semibold text-gray-600 dark:text-gray-400 text-left flex items-center gap-1 transition-colors flex-1 ml-2",
              onSort && "hover:text-sherwin-blue dark:hover:text-sherwin-blue-light cursor-pointer",
              !onSort && "cursor-default",
              isLoading && "opacity-50 cursor-not-allowed"
            )}
          >
            {columnHeaders?.name || 'Nome'}
            {onSort && getSortIcon('name')}
          </button>
          
          <button
            onClick={() => handleSort('percentage')}
            disabled={isLoading}
            className={cn(
              "text-xs font-semibold text-gray-600 dark:text-gray-400 text-left flex items-center gap-1 transition-colors w-52",
              onSort && "hover:text-sherwin-blue dark:hover:text-sherwin-blue-light cursor-pointer",
              !onSort && "cursor-default",
              isLoading && "opacity-50 cursor-not-allowed"
            )}
          >
            {columnHeaders?.percentage || '% Pintores'}
            {onSort && getSortIcon('percentage')}
          </button>
          
          <button
            onClick={() => handleSort('value')}
            disabled={isLoading}
            className={cn(
              "text-xs font-semibold text-gray-600 dark:text-gray-400 text-center flex items-center justify-center gap-1 transition-colors w-20",
              onSort && "hover:text-sherwin-blue dark:hover:text-sherwin-blue-light cursor-pointer",
              !onSort && "cursor-default",
              isLoading && "opacity-50 cursor-not-allowed"
            )}
          >
            {columnHeaders?.value || 'Pintores'}
            {onSort && getSortIcon('value')}
          </button>
        </div>
        
        <div className="space-y-3">
          {data.map((item, index) => {
            const percentage = totalValue > 0 ? (item.value / totalValue) * 100 : 0
            return (
              <div key={item.id} className="flex items-center">
                <div className="text-xs font-medium text-gray-600 dark:text-gray-300 text-left w-6">
                  {index + 1}
                </div>
                
                <div className="text-xs font-medium text-gray-900 dark:text-gray-100 truncate min-w-0 flex-1 ml-2" title={item.name}>
                  {item.name}
                </div>
                
                <div className="flex items-center space-x-1 w-52">
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-4 min-w-0">
                    <div
                      className={cn(
                        'h-4 rounded-full transition-all duration-500',
                        getProgressBarColor(item.color)
                      )}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 w-8 text-left flex-shrink-0">
                    {percentage.toFixed(0)}%
                  </span>
                </div>
                
                <div className="flex justify-center w-20">
                  <span className={cn(
                    'px-2 py-1 rounded-full text-xs font-medium',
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