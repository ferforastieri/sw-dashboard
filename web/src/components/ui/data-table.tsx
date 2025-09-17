import { forwardRef } from 'react'
import { cn } from '@/lib'

export interface Column<T = any> {
  key: string
  title: string
  dataIndex?: keyof T
  render?: (value: any, record: T, index: number) => React.ReactNode
  width?: string | number
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
}

export interface DataTableProps<T = any>
  extends React.HTMLAttributes<HTMLDivElement> {
  columns: Column<T>[]
  data: T[]
  loading?: boolean
  emptyText?: string
  onRowClick?: (record: T, index: number) => void
  rowKey?: keyof T | ((record: T) => string | number)
}

const DataTable = forwardRef<HTMLDivElement, DataTableProps>(
  ({ 
    className, 
    columns, 
    data, 
    loading = false, 
    emptyText = 'Nenhum dado encontrado',
    onRowClick,
    rowKey = 'id',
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
        return column.render(record[column.dataIndex!], record, data.indexOf(record))
      }
      return record[column.dataIndex!]
    }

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
            <thead className="border-b bg-gray-50 dark:bg-gray-700">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={cn(
                      'px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400',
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
      </div>
    )
  }
)

DataTable.displayName = 'DataTable'

export { DataTable }
