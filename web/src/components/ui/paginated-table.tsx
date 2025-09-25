import { forwardRef } from 'react'
import { cn } from '@/lib'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

export interface Column<T = any> {
  key: string
  title: string
  dataIndex?: keyof T
  render?: (value: any, record: T, index: number) => React.ReactNode
  width?: string | number
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
}

export interface PaginatedTableProps<T = any>
  extends React.HTMLAttributes<HTMLDivElement> {
  columns: Column<T>[]
  data: T[]
  loading?: boolean
  emptyText?: string
  onRowClick?: (record: T, index: number) => void
  rowKey?: keyof T | ((record: T) => string | number)
  pageSize?: number
  totalItems?: number
  currentPage?: number
  onPageChange?: (page: number) => void
  onPageSizeChange?: (pageSize: number) => void
}

const PaginatedTable = forwardRef<HTMLDivElement, PaginatedTableProps>(
  ({ 
    className, 
    columns, 
    data, 
    loading = false, 
    emptyText = 'Nenhum dado encontrado',
    onRowClick,
    rowKey = 'id',
    pageSize = 10,
    totalItems = 0,
    currentPage = 1,
    onPageChange,
    onPageSizeChange,
    ...props 
  }, ref) => {
    const getRowKey = (record: any, index: number) => {
      if (typeof rowKey === 'function') {
        return rowKey(record)
      }
      return record[rowKey] || index
    }

    const getValue = (record: any, column: Column) => {
      if (column.render) {
        return column.render(record[column.dataIndex || column.key], record, data.indexOf(record))
      }
      return record[column.dataIndex || column.key]
    }

    const totalPages = Math.ceil(totalItems / pageSize)
    const startItem = (currentPage - 1) * pageSize + 1
    const endItem = Math.min(currentPage * pageSize, totalItems)

    if (loading) {
      return (
        <div
          ref={ref}
          className={cn(
            'rounded-lg border bg-white dark:bg-gray-800',
            className
          )}
          {...props}
        >
          <div className="p-8 text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Carregando...
            </p>
          </div>
        </div>
      )
    }

    if (data.length === 0) {
      return (
        <div
          ref={ref}
          className={cn(
            'rounded-lg border bg-white dark:bg-gray-800',
            className
          )}
          {...props}
        >
          <div className="p-8 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {emptyText}
            </p>
          </div>
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={cn(
          'overflow-hidden rounded-lg border bg-white dark:bg-gray-800',
          className
        )}
        {...props}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-sherwin-blue">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={cn(
                      'px-6 py-3 text-left text-xs font-medium text-white',
                      column.align === 'center' && 'text-center',
                      column.align === 'right' && 'text-right',
                      column.width && `w-${column.width}`
                    )}
                    style={{ width: column.width }}
                  >
                    {column.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {data.map((record, index) => (
                <tr
                  key={getRowKey(record, index)}
                  className={cn(
                    'hover:bg-gray-50 dark:hover:bg-gray-700',
                    onRowClick && 'cursor-pointer'
                  )}
                  onClick={() => onRowClick?.(record, index)}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        'px-6 py-4 text-sm text-gray-900 dark:text-gray-100',
                        column.align === 'center' && 'text-center',
                        column.align === 'right' && 'text-right'
                      )}
                    >
                      {getValue(record, column)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700 dark:text-gray-300">Mostrar</span>
              <select
                value={pageSize}
                onChange={(e) => onPageSizeChange?.(Number(e.target.value))}
                className="rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1 text-sm text-gray-900 dark:text-gray-100"
              >
                <option value={10}>10 por página</option>
                <option value={25}>25 por página</option>
                <option value={50}>50 por página</option>
                <option value={100}>100 por página</option>
              </select>
            </div>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {startItem}-{endItem}, de {totalItems} registros
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onPageChange?.(currentPage - 1)}
              disabled={currentPage <= 1}
              className="p-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            
            {(() => {
              const maxVisiblePages = 5
              const halfVisible = Math.floor(maxVisiblePages / 2)
              
              let startPage = Math.max(1, currentPage - halfVisible)
              let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)
              
              // Ajusta o início se estivermos no final
              if (endPage - startPage + 1 < maxVisiblePages) {
                startPage = Math.max(1, endPage - maxVisiblePages + 1)
              }
              
              const pages = []
              
              // Primeira página
              if (startPage > 1) {
                pages.push(
                  <button
                    key={1}
                    onClick={() => onPageChange?.(1)}
                    className="px-3 py-2 text-sm rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    1
                  </button>
                )
                if (startPage > 2) {
                  pages.push(
                    <span key="ellipsis-start" className="px-2 py-2 text-sm text-gray-500">
                      ...
                    </span>
                  )
                }
              }
              
              // Páginas do meio
              for (let i = startPage; i <= endPage; i++) {
                pages.push(
                  <button
                    key={i}
                    onClick={() => onPageChange?.(i)}
                    className={cn(
                      'px-3 py-2 text-sm rounded-md border',
                      i === currentPage
                        ? 'border-sherwin-blue bg-sherwin-blue text-white'
                        : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                    )}
                  >
                    {i}
                  </button>
                )
              }
              
              // Última página
              if (endPage < totalPages) {
                if (endPage < totalPages - 1) {
                  pages.push(
                    <span key="ellipsis-end" className="px-2 py-2 text-sm text-gray-500">
                      ...
                    </span>
                  )
                }
                pages.push(
                  <button
                    key={totalPages}
                    onClick={() => onPageChange?.(totalPages)}
                    className="px-3 py-2 text-sm rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    {totalPages}
                  </button>
                )
              }
              
              return pages
            })()}
            
            <button
              onClick={() => onPageChange?.(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="p-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    )
  }
)

PaginatedTable.displayName = 'PaginatedTable'

export { PaginatedTable }
