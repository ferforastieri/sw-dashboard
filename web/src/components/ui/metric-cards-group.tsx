import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface MetricCardData {
  title: string
  value: string
  icon: React.ComponentType<{ className?: string }>
}

export interface MetricCardsGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  cards: MetricCardData[]
  className?: string
}

const MetricCardsGroup = forwardRef<HTMLDivElement, MetricCardsGroupProps>(
  ({ className, cards, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border-2 border-pink-200 dark:border-pink-800 bg-white dark:bg-pink-900/20 p-6 shadow-sm',
          className
        )}
        {...props}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {cards.map((card, index) => (
            <div key={index} className="text-center">
              <div className="flex flex-col items-center">
                <card.icon className="h-8 w-8 text-pink-600 dark:text-pink-400 mb-2" />
                <h3 className="text-sm font-medium text-pink-700 dark:text-pink-300 mb-1">
                  {card.title}
                </h3>
                <p className="text-lg font-bold text-pink-900 dark:text-pink-100">
                  {card.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
)

MetricCardsGroup.displayName = 'MetricCardsGroup'

export { MetricCardsGroup }
