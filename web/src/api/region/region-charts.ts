import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface RegionalChartData {
  label: string
  value: number
}

export interface RegionalChart {
  title: string
  data: RegionalChartData[]
}

export interface RegionChartsData {
  charts: RegionalChart[]
}


export interface RegionChartsParams {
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

export async function fetchRegionCharts(params: RegionChartsParams = {}): Promise<RegionChartsData> {
  const response = await api.get('/region/charts', { params })
  return response.data
}


export function useRegionCharts(
  params: RegionChartsParams = {},
  options?: Partial<UseQueryOptions<RegionChartsData, Error>>
) {
  return useQuery({
    queryKey: ['region-charts', params],
    queryFn: () => fetchRegionCharts(params),
    ...options,
  })
}