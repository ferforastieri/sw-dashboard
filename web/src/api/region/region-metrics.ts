import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for region metrics data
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

// API function to fetch region metrics
export async function fetchRegionMetrics(): Promise<RegionMetricsData> {
  const response = await api.get('/region/metrics')
  return response.data
}

// React Query hook for region metrics
export function useRegionMetrics(
  options?: Partial<UseQueryOptions<RegionMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['region-metrics'],
    queryFn: () => fetchRegionMetrics(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}