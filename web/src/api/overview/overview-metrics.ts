import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for overview metrics data
export interface OverviewMetricCard {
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

export interface OverviewMetricsData {
  painters: {
    registered: OverviewMetricCard
    active: OverviewMetricCard
  }
  points: {
    delivered: OverviewMetricCard
    used: OverviewMetricCard
  }
  activities: {
    notes: OverviewMetricCard
    courses: OverviewMetricCard
    findYourPainter: OverviewMetricCard
    vouchers: OverviewMetricCard
  }
}

// API function to fetch overview metrics
export async function fetchOverviewMetrics(): Promise<OverviewMetricsData> {
  const response = await api.get('/overview/metrics')
  return response.data
}

// React Query hook for overview metrics
export function useOverviewMetrics(
  options?: Partial<UseQueryOptions<OverviewMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['overview-metrics'],
    queryFn: () => fetchOverviewMetrics(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}