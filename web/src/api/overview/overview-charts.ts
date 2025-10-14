import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { api } from '@/lib/axios'

export interface OverviewFilters {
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

export interface BarChartData {
  title: string
  data: {
    previousPeriod: number
    selectedPeriod: number
  }
}

export interface DonutChartData {
  title: string
  data: Array<{
    label: string
    value: number
    percentage: string
    color: string
  }>
}

export interface OverviewChartsData {
  barCharts: BarChartData[]
  donutCharts: DonutChartData[]
}

export async function fetchOverviewCharts(params: OverviewFilters = {}): Promise<OverviewChartsData> {
  const response = await api.get('/overview/charts', { params })
  return response.data
}

export function useOverviewCharts(
  params: OverviewFilters = {},
  options?: Partial<UseQueryOptions<OverviewChartsData, Error>>
) {
  return useQuery({
    queryKey: ['overview-charts', params],
    queryFn: () => fetchOverviewCharts(params),
    ...options,
  })
}
