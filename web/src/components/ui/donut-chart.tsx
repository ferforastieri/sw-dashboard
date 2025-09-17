import { forwardRef } from 'react'
import { cn } from '@/lib'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

export interface DonutChartData {
  label: string
  value: number
  percentage: number
  color: string
}

export interface DonutChartProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  data: DonutChartData[]
  showMagnifier?: boolean
}

const DonutChart = forwardRef<HTMLDivElement, DonutChartProps>(
  ({ className, title, data, showMagnifier = false, ...props }, ref) => {
    const size = 120
    const strokeWidth = 20
    const radius = (size - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI

    // Calculate the main segment (first data point)
    const mainData = data[0]
    const mainPercentage = mainData.percentage
    const mainOffset = circumference - (mainPercentage / 100) * circumference

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 border-gray-200 bg-white p-6 shadow-sm flex flex-col dark:border-gray-700 dark:bg-gray-800',
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
          <h3 className="text-sm font-semibold text-sherwin-blue dark:text-sherwin-blue-light leading-tight">
            {title}
          </h3>
          {showMagnifier && (
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 cursor-pointer flex-shrink-0 ml-2" />
          )}
        </div>
        
        <div className="flex flex-col items-center h-full">
          {/* SVG Donut Chart */}
          <div className="relative flex-shrink-0">
            <svg width={size} height={size} className="transform -rotate-90">
              {/* Background circle */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="#e5e7eb"
                strokeWidth={strokeWidth}
              />
              {/* Main segment */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={mainData.color}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={mainOffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            
            {/* Center percentage */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {mainPercentage}%
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-4 space-y-2 flex-grow flex flex-col justify-center">
            {data.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-600 dark:text-gray-300 truncate">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
)

DonutChart.displayName = 'DonutChart'

export { DonutChart }
