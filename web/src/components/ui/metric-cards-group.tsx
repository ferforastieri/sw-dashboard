import React from 'react'
import { useAdaptiveFontSize } from '@/hooks/useAdaptiveFontSize'

export interface MetricCardsGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  variant?: 'blue' | 'pink'
  centered?: boolean
  data: Array<{
    label: string
    value: string
    icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>
  }>
}

export function MetricCardsGroup({ 
  title, 
  variant = 'blue', 
  centered = false,
  data, 
  className,
  ...props 
}: MetricCardsGroupProps) {

  if (centered) {
    return (
      <div className={`${className}`} {...props}>

        {title && (
          <h3 className={`text-xl font-semibold mb-4 text-center ${
            variant === 'blue' ? 'text-blue-600' : 'text-pink-600'
          }`}>
            {title}
          </h3>
        )}
        

        <div className={`bg-white dark:bg-gray-800 rounded-3xl shadow-sm border-2 p-4 sm:p-6 ${
          variant === 'blue' 
            ? 'border-blue-500 dark:border-blue-400' 
            : 'border-pink-500 dark:border-pink-400'
        }`}>
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 items-stretch">
            {data.map((item, index) => {
              const labelFontSize = useAdaptiveFontSize(item.label, { minSize: 14, maxSize: 20, baseFactor: 0.08 })
              const valueFontSize = useAdaptiveFontSize(item.value, { minSize: 20, maxSize: 32, baseFactor: 0.12 })
              
              return (
                <div key={index} className="flex flex-col justify-center items-center sm:items-start p-4 min-w-0 min-h-[7rem] flex-1 basis-full sm:basis-auto">
                  <p 
                    ref={labelFontSize.ref as React.RefObject<HTMLParagraphElement>}
                    className="font-medium text-gray-900 dark:text-gray-100 whitespace-nowrap mb-2 text-center sm:text-left" 
                    style={{ fontSize: labelFontSize.fontSize }}
                  >
                    {item.label}
                  </p>
                  <p 
                    ref={valueFontSize.ref as React.RefObject<HTMLParagraphElement>}
                    className={`font-bold ${
                      variant === 'blue' ? 'text-blue-600' : 'text-pink-600'
                    } whitespace-nowrap text-center sm:text-left`} 
                    style={{ fontSize: valueFontSize.fontSize }}
                  >
                    {item.value}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-3xl shadow-sm border-2 border-pink-500 dark:border-pink-400 p-4 sm:p-6 ${className}`} {...props}>
      <div className="flex flex-wrap justify-center sm:justify-start gap-4 items-stretch">
        {data.map((item, index) => {
          const labelFontSize = useAdaptiveFontSize(item.label, { minSize: 14, maxSize: 20, baseFactor: 0.08 })
          const valueFontSize = useAdaptiveFontSize(item.value, { minSize: 20, maxSize: 32, baseFactor: 0.12 })
          
          return (
            <div key={index} className="flex flex-col justify-center items-center sm:items-start p-4 min-w-0 min-h-[7rem] flex-1 basis-full sm:basis-auto">
              <p 
                ref={labelFontSize.ref as React.RefObject<HTMLParagraphElement>}
                className="font-medium text-gray-900 dark:text-gray-100 whitespace-nowrap mb-2 text-center sm:text-left" 
                style={{ fontSize: labelFontSize.fontSize }}
              >
                {item.label}
              </p>
              <p 
                ref={valueFontSize.ref as React.RefObject<HTMLParagraphElement>}
                className="font-bold text-pink-600 whitespace-nowrap text-center sm:text-left" 
                style={{ fontSize: valueFontSize.fontSize }}
              >
                {item.value}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}