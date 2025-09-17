import React from 'react'
import { Shimmer } from './shimmer'

interface SkeletonRegionalBarChartProps {
  title?: string
  className?: string
}

export function SkeletonRegionalBarChart({ title, className = '' }: SkeletonRegionalBarChartProps) {
  return (
    <Shimmer className={`bg-white rounded-lg border border-gray-200 p-4 ${className}`}>
      <div className="h-64 flex flex-col">
        {/* Título */}
        {title && (
          <div className="h-6 bg-gray-300 rounded w-48 mb-4"></div>
        )}
        
        {/* Área do gráfico */}
        <div className="flex-1 flex items-end justify-between px-4 py-2">
          {/* Barras horizontais */}
          <div className="w-full space-y-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="h-4 bg-gray-300 rounded w-16"></div>
                <div className="flex-1 h-4 bg-gray-300 rounded" style={{ width: `${Math.random() * 60 + 20}%` }}></div>
                <div className="h-4 bg-gray-300 rounded w-12"></div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Valores */}
        <div className="flex justify-center space-x-6 mt-4">
          <div className="h-4 bg-gray-300 rounded w-16"></div>
          <div className="h-4 bg-gray-300 rounded w-16"></div>
        </div>
      </div>
    </Shimmer>
  )
}
