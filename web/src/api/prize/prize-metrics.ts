import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface PrizeMetricCard {
  title: string
  value: string
  blocked?: number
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

export interface PrizeMetricsParams {
  region?: string
  state?: string
  city?: string
  coordinator?: string
  storeType?: string
  store?: string
  cluster?: string
  startDate?: string
  endDate?: string
  paintersWithCourse?: boolean
  inFindYourPainter?: boolean
  sentNote?: boolean
  redeemed?: boolean
  activityLast90Days?: boolean
  blocked?: boolean
  idRevenda?: number
}

export async function fetchPrizeMetrics(params: PrizeMetricsParams = {}): Promise<PrizeMetricsData> {
  const response = await api.get('/prize/metrics', { params })
  return response.data
}


export function usePrizeMetrics(
  params: PrizeMetricsParams = {},
  options?: Partial<UseQueryOptions<PrizeMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['prize-metrics', params],
    queryFn: () => fetchPrizeMetrics(params),
    staleTime: 5 * 60 * 1000,
    ...options,
  })
}