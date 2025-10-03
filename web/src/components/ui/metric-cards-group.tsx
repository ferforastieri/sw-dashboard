import React from 'react'
import { 
  DocumentTextIcon,
  ShoppingBagIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  GiftIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

export interface MetricCardsGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  variant?: 'blue' | 'pink'
  data: Array<{
    label: string
    value: string
    icon?: React.ComponentType<any>
  }>
}

export function MetricCardsGroup({ 
  title, 
  variant = 'blue', 
  data, 
  className,
  ...props 
}: MetricCardsGroupProps) {
  const getIconForLabel = (label: string) => {
    if (label.includes('notas')) return DocumentTextIcon
    if (label.includes('produtos vendidos')) return ShoppingBagIcon
    if (label.includes('pontuados')) return CurrencyDollarIcon
    if (label.includes('Pintores com resgate')) return UserGroupIcon
    if (label.includes('produtos resgatados')) return GiftIcon
    if (label.includes('R$ produtos resgatados')) return ChartBarIcon
    return DocumentTextIcon
  }

  const getIcon = (icon: React.ComponentType<any>) => {
    const IconComponent = icon
    return <IconComponent className="h-5 w-5" />
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`} {...props}>
      <h3 className={`text-lg font-semibold mb-4 ${
        variant === 'blue' ? 'text-blue-600' : 'text-pink-600'
      }`}>
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-4">
        {data.map((item, index) => {
          const IconComponent = item.icon || getIconForLabel(item.label)
          return (
            <div key={index} className="flex items-center space-x-3 p-4 min-w-0 lg:flex-1">
              <div className={`p-2 rounded-full flex-shrink-0 ${
                variant === 'blue' 
                  ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400' 
                  : 'bg-pink-100 text-pink-600 dark:bg-pink-900 dark:text-pink-400'
              }`}>
                {getIcon(IconComponent)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {item.label}
                </p>
                <p className={`text-base font-bold ${
                  variant === 'blue' ? 'text-blue-600' : 'text-pink-600'
                }`}>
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