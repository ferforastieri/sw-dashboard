import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface RegionalBarChartData {
  label: string
  value: number
}

export interface RegionalBarChartProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  data: RegionalBarChartData[]
  maxValue?: number
  showYAxis?: boolean
  yAxisLabels?: string[]
}

const RegionalBarChart = forwardRef<HTMLDivElement, RegionalBarChartProps>(
  ({ className, title, data, maxValue = 25000, showYAxis = true, yAxisLabels = ['25k', '20k', '15k', '10k', '5k', '0'], ...props }, ref) => {
    const maxBarHeight = 100

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 border-gray-200 bg-white p-6 shadow-sm flex flex-col dark:border-gray-700 dark:bg-gray-800',
          className
        )}
        {...props}
      >
        <h3 className="text-sm font-semibold text-sherwin-blue dark:text-sherwin-blue-light mb-4 flex-shrink-0 leading-tight">
          {title}
        </h3>
        
        <div className="space-y-4 h-full flex flex-col">
          {/* Chart Area */}
          <div className="relative h-28 flex items-end justify-center space-x-6 flex-shrink-0">
            {data.map((item, index) => {
              const barHeight = Math.max((item.value / maxValue) * maxBarHeight, 8)
              return (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className="w-10 bg-sherwin-blue rounded-t-lg transition-all duration-500 hover:opacity-80"
                    style={{ height: `${barHeight}px` }}
                  />
                  <span className="text-xs text-gray-600 dark:text-gray-300 mt-2 font-medium">
                    {item.value.toLocaleString()}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Y-axis labels */}
          {showYAxis && (
            <div className="absolute left-2 top-6 h-28 flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400">
              {yAxisLabels.map((label, index) => (
                <span key={index}>{label}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }
)

RegionalBarChart.displayName = 'RegionalBarChart'

export { RegionalBarChart }
