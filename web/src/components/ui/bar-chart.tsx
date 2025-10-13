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
import { useAdaptiveFontSize } from '@/hooks/useAdaptiveFontSize'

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
  ({ className, title, data, maxValue, showLegend = true, colorScheme = 'blue-green', ...props }, ref) => {
    const { ref: titleRef, fontSize: titleSize } = useAdaptiveFontSize(title, {
      minSize: 11,
      maxSize: 14,
      baseFactor: 0.07
    })
    
    const { ref: legendRef, fontSize: legendFontSize } = useAdaptiveFontSize('Período Anterior', {
      minSize: 8,
      maxSize: 12,
      baseFactor: 0.035
    })
    
    const colors = {
      'blue-green': {
        previous: '#3b82f6',
        selected: '#10b981'
      },
      'pink-blue': {
        previous: '#ec4899',
        selected: '#1e40af'
      }
    }

    const currentColors = colors[colorScheme]
    

    const previousValue = parseFloat(data.previousPeriod.toString()) || 0
    const selectedValue = parseFloat(data.selectedPeriod.toString()) || 0
    

    if (previousValue > 1000000000 || selectedValue > 1000000000) {
      console.warn(`⚠️ BarChart "${title}" tem valores muito altos:`, {
        previousValue,
        selectedValue,
        dataReceived: data
      })
    }
    

    const validPrevious = isNaN(previousValue) || !isFinite(previousValue) ? 0 : previousValue
    const validSelected = isNaN(selectedValue) || !isFinite(selectedValue) ? 0 : selectedValue
    
    const calculatedMax = Math.max(validPrevious, validSelected) * 1.2
    const finalMaxValue = maxValue || (calculatedMax > 0 ? calculatedMax : 100)

    const chartData = {
      labels: [title],
      datasets: [
        {
          label: 'Período Anterior',
          data: [validPrevious],
          backgroundColor: currentColors.previous,
          borderColor: currentColors.previous,
          borderWidth: 1,
          borderRadius: 4,
        },
        {
          label: 'Período Selecionado',
          data: [validSelected],
          backgroundColor: currentColors.selected,
          borderColor: currentColors.selected,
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
          display: true,
          position: 'bottom' as const,
          align: 'start' as const,
          labels: {
            usePointStyle: true,
            padding: 15,
            font: {
              size: parseFloat(legendFontSize)
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: finalMaxValue,
          ticks: {
            callback: function(value: string | number) {
              const numValue = typeof value === 'string' ? parseFloat(value) : value
              

              if (isNaN(numValue) || !isFinite(numValue)) {
                return '0'
              }
              
              if (numValue >= 1000000000) {
                return `${(numValue / 1000000000).toFixed(1)}B`
              }
              if (numValue >= 1000000) {
                return `${(numValue / 1000000).toFixed(1)}M`
              }
              if (numValue >= 1000) {
                return `${(numValue / 1000).toFixed(0)}k`
              }
              return numValue.toFixed(0)
            },
            maxTicksLimit: 6
          }
        }
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 border-gray-200 bg-white p-3 sm:p-4 shadow-sm flex flex-col dark:border-gray-700 dark:bg-gray-800 min-h-[280px]',
          className
        )}
        {...props}
      >
        <h3 
          ref={titleRef as React.RefObject<HTMLHeadingElement>}
          className="font-semibold text-sherwin-blue dark:text-sherwin-blue-light mb-2 sm:mb-3 flex-shrink-0 leading-tight break-words"
          style={{ fontSize: titleSize }}
        >
          {title}
        </h3>
        
        <div ref={legendRef as React.RefObject<HTMLDivElement>} className="flex-1 min-h-[200px]">
          <Bar data={chartData} options={options} />
        </div>
      </div>
    )
  }
)

BarChart.displayName = 'BarChart'

export { BarChart }