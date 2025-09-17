import React from 'react'
import { Shimmer } from './shimmer'

interface SkeletonMetricCardProps {
  variant?: 'blue-light' | 'blue' | 'dark' | 'pink'
}

export function SkeletonMetricCard({ variant = 'blue-light' }: SkeletonMetricCardProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'blue-light':
        return 'bg-blue-50 border-blue-200'
      case 'blue':
        return 'bg-blue-100 border-blue-300'
      case 'dark':
        return 'bg-gray-800 border-gray-700'
      case 'pink':
        return 'bg-pink-50 border-pink-200'
      default:
        return 'bg-gray-100 border-gray-200'
    }
  }

  return (
    <Shimmer className="h-32 flex flex-col">
      <div className={`h-32 flex flex-col p-4 rounded-lg border ${getVariantClasses()}`}>
        {/* Header com ícone e título */}
        <div className="flex items-start justify-between flex-1">
          <div className="flex flex-col justify-between h-full">
            {/* Título */}
            <div className="h-4 bg-gray-300 rounded w-24 mb-2"></div>
            {/* Valor */}
            <div className="h-8 bg-gray-300 rounded w-20 mb-2"></div>
            {/* Subtitle ou trend */}
            <div className="h-3 bg-gray-300 rounded w-16"></div>
          </div>
          {/* Ícone */}
          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </Shimmer>
  )
}
