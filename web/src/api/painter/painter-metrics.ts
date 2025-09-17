import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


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


export async function fetchPainterMetrics(): Promise<PainterMetricsData> {
  const response = await api.get('/painter/metrics')
  return response.data
}


export function usePainterMetrics(
  options?: Partial<UseQueryOptions<PainterMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['painter-metrics'],
    queryFn: () => fetchPainterMetrics(),
    ...options,
  })
}