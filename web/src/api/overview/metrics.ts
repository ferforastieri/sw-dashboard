import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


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


export async function fetchOverviewMetrics(): Promise<OverviewMetricsData> {
  const response = await api.get('/overview/metrics')
  return response.data
}


export function useOverviewMetrics(
  options?: Partial<UseQueryOptions<OverviewMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['overview-metrics'],
    queryFn: () => fetchOverviewMetrics(),
    ...options,
  })
}