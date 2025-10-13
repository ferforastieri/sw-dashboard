import { useEffect, useRef, useState } from 'react'

interface UseAdaptiveFontSizeOptions {
  minSize?: number
  maxSize?: number
  baseFactor?: number
}

export function useAdaptiveFontSize(
  text: string,
  options: UseAdaptiveFontSizeOptions = {}
) {
  const {
    minSize = 10,
    maxSize = 14,
    baseFactor = 0.03
  } = options

  const ref = useRef<HTMLElement>(null)
  const [fontSize, setFontSize] = useState(maxSize)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current
    const observer = new ResizeObserver(() => {
      const containerWidth = element.offsetWidth
      const textLength = text.length
      
      let calculatedSize = containerWidth * baseFactor
      
      if (textLength > 20) {
        calculatedSize = calculatedSize * 0.8
      } else if (textLength > 15) {
        calculatedSize = calculatedSize * 0.9
      }
      
      const finalSize = Math.max(minSize, Math.min(maxSize, calculatedSize))
      setFontSize(finalSize)
    })

    observer.observe(element)

    return () => observer.disconnect()
  }, [text, minSize, maxSize, baseFactor])

  return { ref, fontSize: `${fontSize}px` }
}

