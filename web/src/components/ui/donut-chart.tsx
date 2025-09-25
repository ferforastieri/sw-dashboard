import { forwardRef } from 'react'
import { cn } from '@/lib'
import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
)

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
    const chartData = {
      labels: data.map(item => item.label),
      datasets: [
        {
          data: data.map(item => item.value),
          backgroundColor: data.map(item => item.color),
          borderColor: data.map(item => item.color),
          borderWidth: 1,
        }
      ]
    }

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context: any) {
              const item = data[context.dataIndex]
              return `${item.label}: ${item.value} (${item.percentage}%)`
            }
          }
        }
      },
      cutout: '70%'
    }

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
        </div>
        
        <div className="flex flex-col items-center h-full">
          <div className="relative flex-shrink-0" style={{ height: '200px', width: '200px' }}>
            <Doughnut data={chartData} options={options} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {data[0]?.percentage}%
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2 flex-grow flex flex-col justify-center">
            {data.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-600 dark:text-gray-300 truncate">
                  {item.label}: {item.percentage}%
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