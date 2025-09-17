import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for store metrics data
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

// API function to fetch store metrics
export async function fetchStoreMetrics(): Promise<StoreMetricsData> {
  const response = await api.get('/store/metrics')
  return response.data
}

// React Query hook for store metrics
export function useStoreMetrics(
  options?: Partial<UseQueryOptions<StoreMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['store-metrics'],
    queryFn: () => fetchStoreMetrics(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}