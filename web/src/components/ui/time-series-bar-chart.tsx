import { forwardRef, useState, useRef } from 'react'
import { cn } from '@/lib'
import { formatCurrencyForTooltip, formatInteger } from '@/utils'
import { useTheme } from '@/components/theme'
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

export interface TimeSeriesBarChartData {
  date: string
  value: number
}

export interface TimeSeriesBarChartProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  data: TimeSeriesBarChartData[]
  maxValue?: number
  showDay?: boolean
}

const TimeSeriesBarChart = forwardRef<HTMLDivElement, TimeSeriesBarChartProps>(
  ({ className, title, data, maxValue, showDay = true, ...props }, ref) => {
    const { theme } = useTheme()
    const [tooltip, setTooltip] = useState<{ visible: boolean; x: number; y: number; content: string; color: string }>({
      visible: false,
      x: 0,
      y: 0,
      content: '',
      color: '#000000'
    })
    const chartRef = useRef<any>(null)
    
    const formatDate = (dateString: string) => {
      try {
        const date = new Date(dateString)
        return showDay 
          ? date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
          : date.toLocaleDateString('pt-BR', { month: '2-digit', year: 'numeric' })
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
          enabled: false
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
          <Bar 
            ref={chartRef}
            data={chartData} 
            options={options}
            onMouseMove={(e) => {
              const elements = chartRef.current.getElementsAtEventForMode(e, 'nearest', { intersect: true }, true);
              
              if (elements.length > 0) {
                const element = elements[0];
                const dataIndex = element.index;
                const value = sortedData[dataIndex]?.value || 0;
                const date = formatDate(sortedData[dataIndex]?.date || '');
                const formattedValue = title.includes('R$') ? formatCurrencyForTooltip(value) : formatInteger(value);
                setTooltip({
                  visible: true,
                  x: e.clientX,
                  y: e.clientY - 50,
                  content: `${date}: ${formattedValue}`,
                  color: '#1e40af'
                });
              } else {
                setTooltip({ visible: false, x: 0, y: 0, content: '', color: '#000000' });
              }
            }}
            onMouseLeave={() => {
              setTooltip({ visible: false, x: 0, y: 0, content: '', color: '#000000' });
            }}
          />
        </div>
        
        {tooltip.visible && (
          <div
            style={{
              position: 'fixed',
              left: tooltip.x,
              top: tooltip.y,
              zIndex: 99999999,
              backgroundColor: theme === 'dark' ? 'rgba(0, 0, 0, 0.9)' : 'rgba(255, 255, 255, 0.95)',
              color: theme === 'dark' ? 'white' : 'black',
              padding: '8px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              pointerEvents: 'none',
              border: `2px solid ${tooltip.color}`,
              boxShadow: theme === 'dark' 
                ? `0 0 10px ${tooltip.color}40` 
                : `0 4px 12px rgba(0, 0, 0, 0.15)`
            }}
          >
            {tooltip.content}
          </div>
        )}
      </div>
    )
  }
)

TimeSeriesBarChart.displayName = 'TimeSeriesBarChart'

export { TimeSeriesBarChart }

