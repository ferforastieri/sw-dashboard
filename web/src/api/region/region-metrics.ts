import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface RegionMetricCard {
  title: string
  value: string
  trend?: {
    value: number
    label: string
    isPositive: boolean
  }
  subtitle?: string
  icon: string
  variant: 'blue' | 'dark'
}

export interface RegionMetricsData {
  registeredPainters: RegionMetricCard
  activePainters: RegionMetricCard
  pointsDelivered: RegionMetricCard
  pointsUsed: RegionMetricCard
  sentNotes: RegionMetricCard
  completedCourses: RegionMetricCard
  inFindYourPainter: RegionMetricCard
  sentVouchers: RegionMetricCard
}


export async function fetchRegionMetrics(): Promise<RegionMetricsData> {
  const response = await api.get('/region/metrics')
  return response.data
}


export function useRegionMetrics(
  options?: Partial<UseQueryOptions<RegionMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['region-metrics'],
    queryFn: () => fetchRegionMetrics(),
    ...options,
  })
}