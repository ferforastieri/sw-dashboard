import React from 'react'

export interface MetricCardsGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  variant?: 'blue' | 'pink'
  data: Array<{
    label: string
    value: string
  }>
}

export function MetricCardsGroup({ 
  title, 
  variant = 'blue', 
  data, 
  className,
  ...props 
}: MetricCardsGroupProps) {

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-3xl shadow-sm border-2 border-pink-500 dark:border-pink-400 p-6 ${className}`} {...props}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-4">
        {data.map((item, index) => {
          return (
            <div key={index} className="flex items-center space-x-3 p-4 min-w-0 lg:flex-1">
              <div className="flex-1 min-w-0">
                <p className="text-base font-medium text-gray-900 dark:text-gray-100">
                  {item.label}
                </p>
                <p className="text-xl font-bold text-pink-600">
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