import { Monitor, Moon, Sun } from 'lucide-react'

import { useTheme } from './theme-provider'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark')
    } else if (theme === 'dark') {
      setTheme('light')
    } else {
      setTheme('light')
    }
  }

  const getIcon = () => {
    if (theme === 'dark') return <Moon className="h-4 w-4" />
    if (theme === 'light') return <Sun className="h-4 w-4" />
    return <Monitor className="h-4 w-4" />
  }

  const getLabel = () => {
    if (theme === 'dark') return 'Escuro'
    if (theme === 'light') return 'Claro'
    return 'Sistema'
  }

  return (
    <button
      onClick={toggleTheme}
      className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 disabled:pointer-events-none disabled:opacity-50 border border-white/20 bg-white/10 hover:bg-white/20 text-white h-8 px-3 dark:border-gray-600 dark:bg-gray-700/50 dark:hover:bg-gray-600/50"
      title={`Tema: ${getLabel()}`}
    >
      {getIcon()}
      <span className="sr-only">Tema: {getLabel()}</span>
    </button>
  )
}
