import { forwardRef } from 'react'
import { cn } from '@/lib'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'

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
    const calculatedMaxValue = maxValue || Math.max(...data.map(d => d.value))

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 border-gray-200 bg-white p-4 shadow-sm flex flex-col dark:border-gray-700 dark:bg-gray-800',
          className
        )}
        {...props}
      >
        <h3 className="text-sm font-semibold text-sherwin-blue dark:text-sherwin-blue-light mb-2 flex-shrink-0 leading-tight">
          {title}
        </h3>
        
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 10, fill: '#6b7280' }}
                axisLine={{ stroke: '#d1d5db' }}
                tickLine={{ stroke: '#d1d5db' }}
                height={50}
                angle={-45}
                textAnchor="end"
                interval={0}
              />
              <YAxis 
                tick={{ fontSize: 10, fill: '#6b7280' }}
                axisLine={{ stroke: '#d1d5db' }}
                tickLine={{ stroke: '#d1d5db' }}
                domain={[0, calculatedMaxValue]}
                width={40}
                tickFormatter={(value) => {
                  if (value >= 1000) {
                    return `${(value / 1000).toFixed(0)}k`
                  }
                  return value.toString()
                }}
              />
              <Bar 
                dataKey="value" 
                fill="#1e40af" 
                radius={[4, 4, 0, 0]}
                maxBarSize={24}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    )
  }
)

DailyBarChart.displayName = 'DailyBarChart'

export { DailyBarChart }
