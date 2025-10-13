import { forwardRef } from 'react'
import { cn } from '@/lib'
import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { useAdaptiveFontSize } from '@/hooks/useAdaptiveFontSize'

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
    const { ref: titleRef, fontSize: titleSize } = useAdaptiveFontSize(title, {
      minSize: 14,
      maxSize: 18,
      baseFactor: 0.08
    })
    
    const percentage = data[0]?.percentage || 0
    const remainingPercentage = 100 - percentage
    
    const chartData = {
      labels: [data[0]?.label || '', 'Restante'],
      datasets: [
        {
          data: [percentage, remainingPercentage],
          backgroundColor: [
            data[0]?.color || '#0066B3',
            'rgba(229, 231, 235, 0.3)' 
          ],
          borderColor: [
            data[0]?.color || '#0066B3',
            'rgba(229, 231, 235, 0.3)'
          ],
          borderWidth: 0,
          borderRadius: 8, 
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
              if (context.dataIndex === 0) {
                const item = data[0]
                return `${item.label}: ${item.value} (${item.percentage}%)`
              }
              return ''
            }
          },
          filter: function(tooltipItem: any) {
            return tooltipItem.dataIndex === 0
          }
        }
      },
      cutout: '70%',
      rotation: -90,
      circumference: 180,
    }

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl bg-white p-4 sm:p-6 shadow-sm flex flex-col dark:bg-gray-800 min-h-[280px]',
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-center mb-3 sm:mb-4 flex-shrink-0 min-h-[2rem]">
          <h3 
            ref={titleRef as React.RefObject<HTMLHeadingElement>}
            className="font-semibold text-sherwin-blue dark:text-sherwin-blue-light leading-tight text-center break-words px-2"
            style={{ fontSize: titleSize }}
          >
            {title}
          </h3>
        </div>
        
        <div className="flex flex-col items-center justify-center flex-1">
          <div className="relative flex-shrink-0 w-full max-w-[200px]" style={{ height: '150px' }}>
            <Doughnut data={chartData} options={options} />
            <div className="absolute inset-0 flex items-end justify-center pointer-events-none pb-2">
              <span 
                className="text-xl sm:text-2xl font-bold"
                style={{ color: data[0]?.color }}
              >
                {data[0]?.percentage}%
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }
)

DonutChart.displayName = 'DonutChart'

export { DonutChart }