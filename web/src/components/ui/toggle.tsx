import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface ToggleProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string
  description?: string
  size?: 'sm' | 'md' | 'lg'
}

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ className, label, description, size = 'md', id, ...props }, ref) => {
    const toggleId = id || label?.toLowerCase().replace(/\s+/g, '-')

    const sizes = {
      sm: {
        container: 'w-8 h-4',
        thumb: 'w-3 h-3',
        translate: 'translate-x-4',
      },
      md: {
        container: 'w-11 h-6',
        thumb: 'w-5 h-5',
        translate: 'translate-x-5',
      },
      lg: {
        container: 'w-14 h-7',
        thumb: 'w-6 h-6',
        translate: 'translate-x-7',
      },
    }

    const sizeConfig = sizes[size]

    return (
      <div className="flex items-center space-x-3">
        <div className="relative">
          <input
            type="checkbox"
            id={toggleId}
            className="sr-only peer"
            ref={ref}
            {...props}
          />
          <div
            className={cn(
              'relative inline-flex items-center rounded-full border-2 transition-all duration-200 cursor-pointer',
              'border-gray-300 bg-gray-200',
              'peer-checked:bg-sherwin-blue peer-checked:border-sherwin-blue',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-sherwin-blue peer-focus-visible:ring-offset-2',
              'peer-disabled:opacity-50 peer-disabled:cursor-not-allowed',
              'dark:border-gray-600 dark:bg-gray-700',
              'dark:peer-checked:bg-sherwin-blue dark:peer-checked:border-sherwin-blue',
              sizeConfig.container,
              className
            )}
            onClick={() => {
              if (toggleId && !props.disabled) {
                const input = document.getElementById(
                  toggleId
                ) as HTMLInputElement
                if (input) {
                  input.click()
                }
              }
            }}
          >
            <div
              className={cn(
                'absolute left-0.5 bg-white rounded-full shadow-lg transition-transform duration-200',
                'peer-checked:bg-white',
                sizeConfig.thumb,
                `peer-checked:${sizeConfig.translate}`
              )}
            />
          </div>
        </div>

        {(label || description) && (
          <div className="flex-1 min-w-0">
            {label && (
              <label
                htmlFor={toggleId}
                className={cn(
                  'text-sm font-medium cursor-pointer select-none',
                  'text-gray-900 dark:text-gray-100',
                  props.disabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <p
                className={cn(
                  'text-sm text-gray-500 dark:text-gray-400 mt-1',
                  props.disabled && 'opacity-50'
                )}
              >
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    )
  }
)

Toggle.displayName = 'Toggle'

export { Toggle }
