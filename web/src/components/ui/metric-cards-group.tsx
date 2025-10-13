import React from 'react'

export interface MetricCardsGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  variant?: 'blue' | 'pink'
  centered?: boolean
  data: Array<{
    label: string
    value: string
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
            {data.map((item, index) => {
              return (
                <div key={index} className="flex flex-col justify-center p-4 min-w-0 h-28">
                  <p className="text-sm sm:text-base font-medium text-gray-900 dark:text-gray-100 break-words mb-2 overflow-hidden">
                    {item.label}
                  </p>
                  <p className={`text-lg sm:text-xl font-bold break-all overflow-hidden ${
                    variant === 'blue' ? 'text-blue-600' : 'text-pink-600'
                  }`}>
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
        {data.map((item, index) => {
          return (
            <div key={index} className="flex flex-col justify-center p-4 min-w-0 h-28">
              <p className="text-sm sm:text-base font-medium text-gray-900 dark:text-gray-100 break-words mb-2 overflow-hidden">
                {item.label}
              </p>
              <p className="text-lg sm:text-xl font-bold text-pink-600 break-all overflow-hidden">
                {item.value}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}