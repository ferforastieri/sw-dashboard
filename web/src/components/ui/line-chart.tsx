import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface LineChartData {
  date: string
  value: number
}

export interface LineChartProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  data: LineChartData[]
  maxValue?: number
  color?: string
  showGrid?: boolean
}

const LineChart = forwardRef<HTMLDivElement, LineChartProps>(
  ({ className, title, data, maxValue, color = '#003C82', showGrid = true, ...props }, ref) => {
    // Calculate max value if not provided
    const chartMaxValue = maxValue || Math.max(...data.map(d => d.value)) * 1.1

    // Calculate points for the line
    const points = data.map((item, index) => {
      const x = (index / (data.length - 1)) * 100
      const y = 100 - (item.value / chartMaxValue) * 100
      return `${x},${y}`
    }).join(' ')

    // Calculate area under the line
    const areaPoints = `0,100 ${points} 100,100`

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
        
        <div className="flex-1 relative">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            {/* Grid lines */}
            {showGrid && (
              <>
                {[0, 25, 50, 75, 100].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="100"
                    y2={y}
                    stroke="currentColor"
                    strokeWidth="0.5"
                    className="text-gray-200 dark:text-gray-600"
                  />
                ))}
                {[0, 20, 40, 60, 80, 100].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="100"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    className="text-gray-200 dark:text-gray-600"
                  />
                ))}
              </>
            )}

            {/* Area under the line */}
            <polygon
              points={areaPoints}
              fill={color}
              fillOpacity="0.1"
            />

            {/* Line */}
            <polyline
              points={points}
              fill="none"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {data.map((item, index) => {
              const x = (index / (data.length - 1)) * 100
              const y = 100 - (item.value / chartMaxValue) * 100
              return (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="1.5"
                  fill={color}
                  className="hover:r-2 transition-all duration-200"
                />
              )
            })}
          </svg>

          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{Math.round(chartMaxValue)}</span>
            <span>{Math.round(chartMaxValue * 0.75)}</span>
            <span>{Math.round(chartMaxValue * 0.5)}</span>
            <span>{Math.round(chartMaxValue * 0.25)}</span>
            <span>0</span>
          </div>

          {/* X-axis labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
            {data.map((item, index) => (
              <span key={index} className="text-center">
                {item.date}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }
)

LineChart.displayName = 'LineChart'

export { LineChart }
