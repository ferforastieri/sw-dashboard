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
  blocked?: number
  icon: string
  variant: 'blue'
}

export interface StoreMetricsData {
  registeredPainters: StoreMetricCard
  activePainters: StoreMetricCard
  pointsDelivered: StoreMetricCard
  pointsUsed: StoreMetricCard
}

interface StoreMetricsParams {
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

export async function fetchStoreMetrics(params: StoreMetricsParams = {}): Promise<StoreMetricsData> {
  const response = await api.get('/store/metrics', { params })
  return response.data
}

export function useStoreMetrics(
  params: StoreMetricsParams = {},
  options?: Partial<UseQueryOptions<StoreMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['store-metrics', params],
    queryFn: () => fetchStoreMetrics(params),
    staleTime: 5 * 60 * 1000,
    ...options,
  })
}