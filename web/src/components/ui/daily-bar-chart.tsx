import { forwardRef } from 'react'
import { cn } from '@/lib'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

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
    
    const formatDate = (dateString: string) => {
      try {
        const [year, month, day] = dateString.split('-').map(Number)
        return `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`
      } catch {
        return dateString
      }
    }
    
    const sortedData = [...data].sort((a, b) => {
      return a.date.localeCompare(b.date)
    })
    
    const chartData = {
      labels: sortedData.map(d => formatDate(d.date)),
      datasets: [
        {
          label: 'Valor',
          data: sortedData.map(d => d.value),
          backgroundColor: '#1e40af',
          borderColor: '#1e40af',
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
        },
        tooltip: {
          callbacks: {
            label: function(context: any) {
              const value = context.parsed.y
              if (value >= 1000) {
                return `${(value / 1000).toFixed(0)}k`
              }
              return value.toString()
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: true,
            color: '#e5e7eb'
          },
          ticks: {
            color: '#6b7280',
            font: {
              size: 10
            },
            maxRotation: 45,
            minRotation: 45
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            display: true,
            color: '#e5e7eb'
          },
          ticks: {
            color: '#6b7280',
            font: {
              size: 10
            },
            callback: function(value: any) {
              if (value >= 1000) {
                return `${(value / 1000).toFixed(0)}k`
              }
              return value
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
        <h3 className="flex-shrink-0 mb-2 text-sm font-semibold leading-tight text-sherwin-blue dark:text-sherwin-blue-light">
          {title}
        </h3>
        
        <div className="flex-1 min-h-0" style={{ height: '180px' }}>
          <Bar data={chartData} options={options} />
        </div>
      </div>
    )
  }
)

DailyBarChart.displayName = 'DailyBarChart'

export { DailyBarChart }
