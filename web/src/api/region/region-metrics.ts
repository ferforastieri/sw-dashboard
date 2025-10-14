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
  blocked?: number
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


export interface RegionMetricsParams {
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

export async function fetchRegionMetrics(params: RegionMetricsParams = {}): Promise<RegionMetricsData> {
  const response = await api.get('/region/metrics', { params })
  return response.data
}


export function useRegionMetrics(
  params: RegionMetricsParams = {},
  options?: Partial<UseQueryOptions<RegionMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['region-metrics', params],
    queryFn: () => fetchRegionMetrics(params),
    ...options,
  })
}