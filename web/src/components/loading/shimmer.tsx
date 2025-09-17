import React from 'react'

interface ShimmerProps {
  className?: string
  children: React.ReactNode
}

export function Shimmer({ className = '', children }: ShimmerProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}
      <div className="absolute inset-0 shimmer-overlay" />
    </div>
  )
}

// CSS para o shimmer effect (será adicionado ao global.css)
export const shimmerStyles = `
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.shimmer-overlay {
  background: linear-gradient(90deg, 
    transparent 0%, 
    rgba(255,255,255,0.4) 50%, 
    transparent 100%
  );
  animation: shimmer 1.5s infinite;
  pointer-events: none;
}
`
