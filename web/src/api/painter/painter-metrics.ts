import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

export interface PainterFilters {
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

export interface PainterMetricCard {
  title: string
  value: string
  trend?: {
    value: number
    label: string
    isPositive: boolean
  }
  blocked?: number
  icon: string
  variant: 'blue-light' | 'blue' | 'dark'
}

export interface PainterMetricsData {
  registeredPainters: PainterMetricCard
  paintersWithNote: PainterMetricCard
  paintersWithContact: PainterMetricCard
  clustered: PainterMetricCard
  withProfilePhoto: PainterMetricCard
  withWorkPhotos: PainterMetricCard
  withAllCourses: PainterMetricCard
  paintersWithRedemption: PainterMetricCard
}


export async function fetchPainterMetrics(filters: PainterFilters = {}): Promise<PainterMetricsData> {
  const response = await api.get('/painter/metrics', { params: filters })
  return response.data
}


export function usePainterMetrics(
  filters: PainterFilters = {},
  options?: Partial<UseQueryOptions<PainterMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['painter-metrics', filters],
    queryFn: () => fetchPainterMetrics(filters),
    ...options,
  })
}