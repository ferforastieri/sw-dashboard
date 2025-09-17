import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for painter metrics data
export interface PainterMetricCard {
  title: string
  value: string
  trend?: {
    value: number
    label: string
    isPositive: boolean
  }
  icon: string
  variant: 'blue-light' | 'blue' | 'dark'
}

export interface PainterMetricsData {
  registeredPainters: PainterMetricCard
  paintersWithNote: PainterMetricCard
  paintersWithContact: PainterMetricCard
  clustered: PainterMetricCard
  withProfilePhoto: PainterMetricCard
  withWorkPhotos: PainterMetricCard
  withAllCourses: PainterMetricCard
  paintersWithRedemption: PainterMetricCard
}

// API function to fetch painter metrics
export async function fetchPainterMetrics(): Promise<PainterMetricsData> {
  const response = await api.get('/painter/metrics')
  return response.data
}

// React Query hook for painter metrics
export function usePainterMetrics(
  options?: Partial<UseQueryOptions<PainterMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['painter-metrics'],
    queryFn: () => fetchPainterMetrics(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}