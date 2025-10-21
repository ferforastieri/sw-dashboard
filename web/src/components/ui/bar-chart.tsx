import { forwardRef, useRef, useState } from 'react'
import { cn } from '@/lib'
import { formatCurrencyForChart, formatCurrencyForTooltip, formatInteger } from '@/utils'
import { useTheme } from '@/components/theme'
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
    const { theme } = useTheme()
    const [tooltip, setTooltip] = useState<{ visible: boolean; x: number; y: number; content: string; color: string }>({
      visible: false,
      x: 0,
      y: 0,
      content: '',
      color: '#000000'
    })
    const chartRef = useRef<any>(null)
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

    const isCurrency = title.includes('R$')
    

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
      layout: {
        padding: {
          left: 0,
          right: 0,
          top: 0,
          bottom: 0
        }
      },
      interaction: {
        intersect: false,
        mode: 'index' as const
      },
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
        },
        tooltip: {
          enabled: false
        }
      },
      scales: {
        x: {
          display: false,
          grid: {
            display: false
          },
          ticks: {
            display: false
          }
        },
        y: {
          beginAtZero: true,
          max: finalMaxValue,
          grid: {
            display: true,
            color: 'rgba(0, 0, 0, 0.1)'
          },
          ticks: {
            callback: function(value: string | number) {
              const numValue = typeof value === 'string' ? parseFloat(value) : value
              if (isNaN(numValue) || !isFinite(numValue)) return '0'
              if (isCurrency) return formatCurrencyForChart(numValue)
              if (numValue >= 1000000000) return `${(numValue / 1000000000).toFixed(1)}B`
              if (numValue >= 1000000) return `${(numValue / 1000000).toFixed(1)}M`
              if (numValue >= 1000) return `${(numValue / 1000).toFixed(0)}k`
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
          'rounded-2xl border-2 border-gray-200 bg-white p-3 sm:p-4 shadow-sm flex flex-col dark:border-gray-700 dark:bg-gray-800 h-[280px] 2xl:h-[350px]',
          className
        )}
        {...props}
      >
        <h3 
          ref={titleRef as React.RefObject<HTMLHeadingElement>}
          className="flex-shrink-0 mb-2 font-semibold leading-tight break-words text-sherwin-blue dark:text-sherwin-blue-light sm:mb-3"
          style={{ fontSize: titleSize }}
        >
          {title}
        </h3>
        
        <div ref={legendRef as React.RefObject<HTMLDivElement>} className="flex-1 h-[200px] 2xl:h-[270px] overflow-visible">
          <Bar 
            ref={chartRef}
            data={chartData} 
            options={options}
            onMouseMove={(e) => {
              if (!chartRef.current) return;
              
              
              const elements = chartRef.current.getElementsAtEventForMode(e, 'nearest', { intersect: true }, true);
              
              if (elements.length > 0) {
                const element = elements[0];
                const datasetIndex = element.datasetIndex;
                const rawValue = datasetIndex === 0 ? data.previousPeriod : data.selectedPeriod;
                const value = isCurrency ? formatCurrencyForTooltip(rawValue) : formatInteger(rawValue);
                const label = datasetIndex === 0 ? 'Período Anterior' : 'Período Selecionado';
                const color = datasetIndex === 0 ? currentColors.previous : currentColors.selected;
                
                setTooltip({
                  visible: true,
                  x: e.clientX,
                  y: e.clientY - 50,
                  content: `${label}: ${value}`,
                  color: color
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
        
        {/* TOOLTIP CUSTOMIZADO */}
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

BarChart.displayName = 'BarChart'

export { BarChart }