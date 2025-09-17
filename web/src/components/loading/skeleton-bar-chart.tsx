import React from 'react'
import { Shimmer } from './shimmer'

interface SkeletonBarChartProps {
  title?: string
  className?: string
}

export function SkeletonBarChart({ title, className = '' }: SkeletonBarChartProps) {
  return (
    <Shimmer className={`bg-white rounded-lg border border-gray-200 p-4 ${className}`}>
      <div className="h-full flex flex-col">
        {/* Título */}
        {title && (
          <div className="h-5 bg-gray-300 rounded w-32 mb-4"></div>
        )}
        
        {/* Área do gráfico */}
        <div className="flex-1 flex items-end justify-between px-4 py-2">
          {/* Barras */}
          <div className="flex items-end space-x-2 h-20">
            <div className="w-12 bg-gray-300 rounded-t" style={{ height: '60%' }}></div>
            <div className="w-12 bg-gray-300 rounded-t" style={{ height: '80%' }}></div>
            <div className="w-12 bg-gray-300 rounded-t" style={{ height: '40%' }}></div>
            <div className="w-12 bg-gray-300 rounded-t" style={{ height: '90%' }}></div>
          </div>
        </div>
        
        {/* Valores */}
        <div className="flex justify-center space-x-6 mt-4">
          <div className="h-4 bg-gray-300 rounded w-16"></div>
          <div className="h-4 bg-gray-300 rounded w-16"></div>
        </div>
        
        {/* Legenda */}
        <div className="flex justify-center space-x-6 mt-2">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="h-3 bg-gray-300 rounded w-12"></div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="h-3 bg-gray-300 rounded w-12"></div>
          </div>
        </div>
      </div>
    </Shimmer>
  )
}
