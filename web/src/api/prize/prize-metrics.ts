import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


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


export async function fetchPrizeMetrics(): Promise<PrizeMetricsData> {
  const response = await api.get('/prize/metrics')
  return response.data
}


export function usePrizeMetrics(
  options?: Partial<UseQueryOptions<PrizeMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['prize-metrics'],
    queryFn: () => fetchPrizeMetrics(),
    ...options,
  })
}