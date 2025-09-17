import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface DailyBarChartData {
  date: string
  value: number
}

export interface DailyBarChartProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  data: DailyBarChartData[]
  maxValue?: number
}

const DailyBarChart = forwardRef<HTMLDivElement, DailyBarChartProps>(
  ({ className, title, data, maxValue, ...props }, ref) => {
    // Se maxValue não for fornecido, calcula automaticamente baseado nos dados
    const calculatedMaxValue = maxValue || Math.max(...data.map(d => d.value))
    const maxBarHeight = 120

    // Valores para o eixo Y
    const yAxisValues = [200, 150, 100, 50, 0]

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 border-gray-200 bg-white p-3 sm:p-4 lg:p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 w-full',
          className
        )}
        {...props}
      >
        <h3 className="text-sm font-semibold text-sherwin-blue dark:text-sherwin-blue-light mb-4 text-center">
          {title}
        </h3>
        
        {/* Chart Area */}
        <div className="relative h-32 sm:h-40 md:h-48 lg:h-52 xl:h-56">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400 z-10 w-8">
            {yAxisValues.map((value) => (
              <span key={value} className="text-right">
                {value}
              </span>
            ))}
          </div>

          {/* Grid lines - atrás das barras */}
          <div className="absolute inset-0 ml-10">
            {yAxisValues.map((value, index) => (
              <div
                key={value}
                className="absolute w-full border-t border-gray-200 dark:border-gray-600"
                style={{ top: `${(index * 100) / (yAxisValues.length - 1)}%` }}
              />
            ))}
          </div>

          {/* Chart content */}
          <div className="flex items-end justify-between h-full gap-1 ml-10 relative z-20">
            {/* Barras */}
            {data.map((item, index) => {
              const barHeight = (item.value / calculatedMaxValue) * maxBarHeight
              return (
                <div key={index} className="flex flex-col items-center flex-1 h-full min-w-0">
                  <div className="flex-1 flex items-end w-full px-1">
                    <div
                      className="w-full bg-sherwin-blue rounded-t-sm transition-all duration-500 hover:opacity-80"
                      style={{ 
                        height: `${Math.max(barHeight, 6)}px`,
                        minHeight: '6px'
                      }}
                    />
                  </div>
                  {/* Datas - apenas no desktop */}
                  <div className="hidden sm:block mt-1 h-4 flex items-center justify-center">
                    <span className="text-xs text-gray-600 dark:text-gray-300 font-medium text-center">
                      {item.date}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }
)

DailyBarChart.displayName = 'DailyBarChart'

export { DailyBarChart }
