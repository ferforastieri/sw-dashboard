import React from 'react'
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
        {/* Header */}
        <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
          <div className="flex space-x-4">
            {Array.from({ length: columns }).map((_, index) => (
              <div key={index} className="h-4 bg-gray-300 rounded w-20"></div>
            ))}
          </div>
        </div>
        
        {/* Rows */}
        <div className="divide-y divide-gray-200">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="px-6 py-4">
              <div className="flex space-x-4">
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <div key={colIndex} className="h-4 bg-gray-300 rounded w-16"></div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination */}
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
