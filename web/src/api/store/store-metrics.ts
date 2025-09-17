import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface StoreMetricCard {
  title: string
  value: string
  trend?: {
    value: number
    label: string
    isPositive: boolean
  }
  subtitle?: string
  icon: string
  variant: 'blue'
}

export interface StoreMetricsData {
  registeredPainters: StoreMetricCard
  activePainters: StoreMetricCard
  pointsDelivered: StoreMetricCard
  pointsUsed: StoreMetricCard
}


export async function fetchStoreMetrics(): Promise<StoreMetricsData> {
  const response = await api.get('/store/metrics')
  return response.data
}


export function useStoreMetrics(
  options?: Partial<UseQueryOptions<StoreMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['store-metrics'],
    queryFn: () => fetchStoreMetrics(),
    staleTime: 5 * 60 * 1000,
    ...options,
  })
}