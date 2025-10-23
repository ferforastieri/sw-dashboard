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
        

        <div className={`bg-white dark:bg-gray-800 rounded-3xl shadow-sm border-2 p-3 sm:p-4 md:p-5 lg:p-6 ${
          variant === 'blue' 
            ? 'border-blue-500 dark:border-blue-400' 
            : 'border-pink-500 dark:border-pink-400'
        }`}>
          <div className="flex flex-row gap-2 sm:gap-3">
            {data.map((item, index) => {
              const labelFontSize = useAdaptiveFontSize(item.label, { minSize: 9, maxSize: 14, baseFactor: 0.06 })
              const valueFontSize = useAdaptiveFontSize(item.value, { minSize: 14, maxSize: 30, baseFactor: 0.12 })
              
              return (
                <div key={index} className="flex-1 flex flex-col justify-center min-w-0 h-[90px] sm:h-[95px] md:h-[100px] lg:h-[92px] xl:h-[88px] 2xl:h-[110px]">
                  <div className="min-w-0">
                    <p 
                      ref={labelFontSize.ref as React.RefObject<HTMLParagraphElement>}
                      className="font-medium leading-tight truncate sm:break-words text-gray-900 dark:text-gray-100 text-center" 
                      style={{ fontSize: labelFontSize.fontSize }}
                      title={item.label}
                    >
                      {item.label}
                    </p>
                    <p 
                      ref={valueFontSize.ref as React.RefObject<HTMLParagraphElement>}
                      className={`font-bold mt-1 leading-tight truncate sm:break-all text-center ${
                        variant === 'blue' ? 'text-blue-600' : 'text-pink-600'
                      }`} 
                      style={{ fontSize: valueFontSize.fontSize }}
                      title={item.value}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-3xl shadow-sm border-2 border-pink-500 dark:border-pink-400 p-3 sm:p-4 md:p-5 lg:p-6 ${className}`} {...props}>
      <div className="flex flex-row gap-2 sm:gap-3">
        {data.map((item, index) => {
          const labelFontSize = useAdaptiveFontSize(item.label, { minSize: 9, maxSize: 14, baseFactor: 0.06 })
          const valueFontSize = useAdaptiveFontSize(item.value, { minSize: 14, maxSize: 30, baseFactor: 0.12 })
          
          return (
            <div key={index} className="flex-1 flex flex-col justify-center min-w-0 h-[90px] sm:h-[95px] md:h-[100px] lg:h-[92px] xl:h-[88px] 2xl:h-[110px]">
              <div className="min-w-0">
                <p 
                  ref={labelFontSize.ref as React.RefObject<HTMLParagraphElement>}
                  className="font-medium leading-tight truncate sm:break-words text-gray-900 dark:text-gray-100 text-center" 
                  style={{ fontSize: labelFontSize.fontSize }}
                  title={item.label}
                >
                  {item.label}
                </p>
                <p 
                  ref={valueFontSize.ref as React.RefObject<HTMLParagraphElement>}
                  className="font-bold mt-1 leading-tight truncate sm:break-all text-pink-600 text-center" 
                  style={{ fontSize: valueFontSize.fontSize }}
                  title={item.value}
                >
                  {item.value}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}