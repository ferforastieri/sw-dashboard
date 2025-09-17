import React from 'react'
import { Shimmer } from './shimmer'

interface SkeletonSummaryTableProps {
  title?: string
  variant?: 'blue' | 'pink'
  className?: string
}

export function SkeletonSummaryTable({ 
  title, 
  variant = 'blue', 
  className = '' 
}: SkeletonSummaryTableProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'blue':
        return 'bg-blue-50 border-blue-200'
      case 'pink':
        return 'bg-pink-50 border-pink-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <Shimmer className={`bg-white rounded-lg border ${getVariantClasses()} ${className}`}>
      <div className="p-6">
        {/* Título */}
        {title && (
          <div className="h-6 bg-gray-300 rounded w-40 mb-4"></div>
        )}
        
        {/* Itens da tabela */}
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="h-4 bg-gray-300 rounded w-24"></div>
              <div className="h-4 bg-gray-300 rounded w-16"></div>
            </div>
          ))}
        </div>
      </div>
    </Shimmer>
  )
}
