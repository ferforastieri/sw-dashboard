import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface BarChartData {
  label: string
  previousPeriod: number
  selectedPeriod: number
}

export interface BarChartProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  data: BarChartData
  maxValue?: number
  showLegend?: boolean
  colorScheme?: 'blue-green' | 'pink-blue'
}

const BarChart = forwardRef<HTMLDivElement, BarChartProps>(
  ({ className, title, data, maxValue = 25000, showLegend = true, colorScheme = 'blue-green', ...props }, ref) => {
    const maxBarHeight = 120
    const previousHeight = Math.min((data.previousPeriod / maxValue) * maxBarHeight, maxBarHeight)
    const selectedHeight = Math.min((data.selectedPeriod / maxValue) * maxBarHeight, maxBarHeight)

    const colors = {
      'blue-green': {
        previous: 'bg-blue-500',
        selected: 'bg-green-500'
      },
      'pink-blue': {
        previous: 'bg-pink-500',
        selected: 'bg-sherwin-blue'
      }
    }

    const currentColors = colors[colorScheme]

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
        
        <div className="h-full flex flex-col">
          {/* Chart Area */}
          <div className="flex-1 flex items-end justify-between px-4 py-2">
            {/* Previous Period Bar */}
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-12 ${currentColors.previous} rounded-t-lg transition-all duration-500 hover:opacity-80`}
                style={{ height: `${Math.max(previousHeight, 8)}px` }}
              />
              <span className="text-xs text-gray-600 dark:text-gray-300 mt-2 font-medium text-center">
                {data.previousPeriod.toLocaleString()}
              </span>
            </div>
            
            {/* Selected Period Bar */}
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-12 ${currentColors.selected} rounded-t-lg transition-all duration-500 hover:opacity-80`}
                style={{ height: `${Math.max(selectedHeight, 8)}px` }}
              />
              <span className="text-xs text-gray-600 dark:text-gray-300 mt-2 font-medium text-center">
                {data.selectedPeriod.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Legend */}
          {showLegend && (
            <div className="flex justify-center space-x-6 mt-4">
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 ${currentColors.previous} rounded flex-shrink-0`}></div>
                <span className="text-xs text-gray-600 dark:text-gray-300">Período Anterior</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 ${currentColors.selected} rounded flex-shrink-0`}></div>
                <span className="text-xs text-gray-600 dark:text-gray-300">Período Selecionado</span>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }
)

BarChart.displayName = 'BarChart'

export { BarChart }
