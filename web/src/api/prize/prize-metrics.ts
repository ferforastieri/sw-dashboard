import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for prize metrics data
export interface PrizeMetricCard {
  title: string
  value: string
  icon: string
  variant: 'pink'
}

export interface PrizeMetricsData {
  paintersWithRedemption: PrizeMetricCard
  productsRedeemed: PrizeMetricCard
  valueRedeemed: PrizeMetricCard
  valuePoints: PrizeMetricCard
  redemptionCost: PrizeMetricCard
}

// API function to fetch prize metrics
export async function fetchPrizeMetrics(): Promise<PrizeMetricsData> {
  const response = await api.get('/prize/metrics')
  return response.data
}

// React Query hook for prize metrics
export function usePrizeMetrics(
  options?: Partial<UseQueryOptions<PrizeMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['prize-metrics'],
    queryFn: () => fetchPrizeMetrics(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}