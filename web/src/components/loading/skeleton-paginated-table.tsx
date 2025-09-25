import { Shimmer } from './shimmer'

interface SkeletonPaginatedTableProps {
  columns?: number
  rows?: number
  className?: string
}

export function SkeletonPaginatedTable({ 
  columns = 5, 
  rows = 5, 
  className = '' 
}: SkeletonPaginatedTableProps) {
  return (
    <Shimmer className={`bg-white rounded-lg border border-gray-200 ${className}`}>
      <div className="overflow-x-auto">
        <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
          <div className="grid grid-cols-10 gap-4">
            {Array.from({ length: columns }).map((_, index) => {
              const columnWidths = [
                'col-span-2', // Pintor (mais largo)
                'col-span-1', // Região
                'col-span-1', // Cursos
                'col-span-1', // Aulas
                'col-span-1', // Ache seu Pintor
                'col-span-1', // Notas
                'col-span-1', // R$ Vendido
                'col-span-1', // Qtde Vendida
                'col-span-1', // Resgates
                'col-span-1'  // R$ Resgatado
              ]
              
              const widthClass = columnWidths[index] || 'col-span-1'
              
              return (
                <div key={index} className={`${widthClass} flex items-center`}>
                  <div className="h-4 bg-gray-300 rounded w-full"></div>
                </div>
              )
            })}
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="px-6 py-4">
              <div className="grid grid-cols-10 gap-4">
                {Array.from({ length: columns }).map((_, colIndex) => {
                  // Simula as colunas reais da tabela com larguras apropriadas
                  const columnWidths = [
                    'col-span-2', // Pintor (mais largo)
                    'col-span-1', // Região
                    'col-span-1', // Cursos
                    'col-span-1', // Aulas
                    'col-span-1', // Ache seu Pintor
                    'col-span-1', // Notas
                    'col-span-1', // R$ Vendido
                    'col-span-1', // Qtde Vendida
                    'col-span-1', // Resgates
                    'col-span-1'  // R$ Resgatado
                  ]
                  
                  const widthClass = columnWidths[colIndex] || 'col-span-1'
                  
                  return (
                    <div key={colIndex} className={`${widthClass} flex items-center`}>
                      <div className="h-4 bg-gray-300 rounded w-full"></div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="h-4 bg-gray-300 rounded w-32"></div>
            <div className="flex space-x-2">
              <div className="h-8 bg-gray-300 rounded w-8"></div>
              <div className="h-8 bg-gray-300 rounded w-8"></div>
              <div className="h-8 bg-gray-300 rounded w-8"></div>
              <div className="h-8 bg-gray-300 rounded w-8"></div>
            </div>
          </div>
        </div>
      </div>
    </Shimmer>
  )
}
