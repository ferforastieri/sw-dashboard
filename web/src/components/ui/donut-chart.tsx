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
      cutout: '70%',
      rotation: -90, // Rotaciona o gráfico para começar do topo
      circumference: 180, // Cria um semicírculo (180 graus)
    }

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl bg-white p-6 shadow-sm flex flex-col dark:bg-gray-800',
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-center mb-4 flex-shrink-0 h-8">
          <h3 className="text-lg font-semibold text-sherwin-blue dark:text-sherwin-blue-light leading-tight text-center truncate max-w-full">
            {title}
          </h3>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="relative flex-shrink-0" style={{ height: '150px', width: '200px' }}>
            <Doughnut data={chartData} options={options} />
            <div className="absolute inset-0 flex items-end justify-center pointer-events-none pb-2">
              <span 
                className="text-2xl font-bold"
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