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
    const maxBarHeight = 100
    const previousHeight = (data.previousPeriod / maxValue) * maxBarHeight
    const selectedHeight = (data.selectedPeriod / maxValue) * maxBarHeight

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
        
        <div className="space-y-4 h-full flex flex-col">
          {/* Chart Area */}
          <div className="relative h-28 flex items-end justify-center space-x-6 flex-shrink-0">
            {/* Previous Period Bar */}
            <div className="flex flex-col items-center">
              <div
                className={`w-10 ${currentColors.previous} rounded-t-lg transition-all duration-500 hover:opacity-80`}
                style={{ height: `${previousHeight}px` }}
              />
              <span className="text-xs text-gray-600 dark:text-gray-300 mt-2 font-medium">
                {data.previousPeriod.toLocaleString()}
              </span>
            </div>
            
            {/* Selected Period Bar */}
            <div className="flex flex-col items-center">
              <div
                className={`w-10 ${currentColors.selected} rounded-t-lg transition-all duration-500 hover:opacity-80`}
                style={{ height: `${selectedHeight}px` }}
              />
              <span className="text-xs text-gray-600 dark:text-gray-300 mt-2 font-medium">
                {data.selectedPeriod.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Y-axis labels */}
          <div className="absolute left-2 top-6 h-28 flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>25k</span>
            <span>20k</span>
            <span>15k</span>
            <span>10k</span>
            <span>5k</span>
            <span>0</span>
          </div>

          {/* Legend */}
          {showLegend && (
            <div className="flex flex-col items-center space-y-2 mt-4 flex-grow flex justify-center">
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
