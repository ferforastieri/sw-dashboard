import { forwardRef } from 'react'
import { cn } from '@/lib'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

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
    const colors = {
      'blue-green': {
        previous: '#3b82f6', // blue-500
        selected: '#10b981'  // green-500
      },
      'pink-blue': {
        previous: '#ec4899', // pink-500
        selected: '#1e40af'  // sherwin-blue
      }
    }

    const currentColors = colors[colorScheme]

    const chartData = {
      labels: ['Período Anterior', 'Período Selecionado'],
      datasets: [
        {
          label: title,
          data: [
            parseFloat(data.previousPeriod.toString()),
            parseFloat(data.selectedPeriod.toString())
          ],
          backgroundColor: [currentColors.previous, currentColors.selected],
          borderColor: [currentColors.previous, currentColors.selected],
          borderWidth: 1,
          borderRadius: 4,
        }
      ]
    }

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: maxValue,
          ticks: {
            callback: function(value: string | number) {
              const numValue = typeof value === 'string' ? parseFloat(value) : value
              if (numValue >= 1000) {
                return `${(numValue / 1000).toFixed(0)}k`
              }
              return numValue.toString()
            }
          }
        }
      }
    }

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
        
        <div className="flex-1 min-h-0" style={{ height: '200px' }}>
          <Bar data={chartData} options={options} />
        </div>
      </div>
    )
  }
)

BarChart.displayName = 'BarChart'

export { BarChart }