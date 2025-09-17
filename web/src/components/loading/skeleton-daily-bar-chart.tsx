import React from 'react'
import { Shimmer } from './shimmer'

interface SkeletonDailyBarChartProps {
  title?: string
  className?: string
}

export function SkeletonDailyBarChart({ title, className = '' }: SkeletonDailyBarChartProps) {
  return (
    <Shimmer className={`bg-white rounded-lg border border-gray-200 p-4 ${className}`}>
      <div className="h-40 sm:h-48 md:h-52 lg:h-56 xl:h-60 flex flex-col">
        {/* Título */}
        {title && (
          <div className="h-5 bg-gray-300 rounded w-40 mb-4 text-center"></div>
        )}
        
        {/* Área do gráfico */}
        <div className="flex-1 flex items-end justify-between px-4 py-2">
          {/* Barras */}
          <div className="flex items-end space-x-1 h-20">
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '30%' }}></div>
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '50%' }}></div>
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '70%' }}></div>
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '40%' }}></div>
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '90%' }}></div>
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '60%' }}></div>
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '80%' }}></div>
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '35%' }}></div>
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '55%' }}></div>
            <div className="w-6 sm:w-8 bg-gray-300 rounded-t" style={{ height: '75%' }}></div>
          </div>
        </div>
        
        {/* Valores */}
        <div className="flex justify-center space-x-4 mt-4">
          <div className="h-4 bg-gray-300 rounded w-12"></div>
          <div className="h-4 bg-gray-300 rounded w-12"></div>
        </div>
      </div>
    </Shimmer>
  )
}
