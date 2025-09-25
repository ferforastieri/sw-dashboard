import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import { cn } from '@/lib'

interface PageHeaderProps {
  title: string
  subtitle?: string
  sidebarCollapsed?: boolean
  onToggleSidebar?: () => void
  className?: string
}

export function PageHeader({
  title,
  subtitle,
  sidebarCollapsed,
  onToggleSidebar,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between border-b pb-4 mb-6',
        className
      )}
    >
      <div className="flex items-center gap-4">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            className="lg:flex hidden items-center justify-center w-10 h-10 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors"
            title={sidebarCollapsed ? 'Expandir sidebar' : 'Retrair sidebar'}
          >
            {sidebarCollapsed ? (
              <ChevronRightIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            ) : (
              <ChevronLeftIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            )}
          </button>
        )}

        <div>
          <h1 className="text-xl font-medium text-foreground">{title}</h1>
          {subtitle && <p className="text-muted-foreground mt-1 text-sm">{subtitle}</p>}
        </div>
      </div>
    </div>
  )
}
