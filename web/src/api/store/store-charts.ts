import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface StoreChartData {
  label: string
  previousPeriod: number
  selectedPeriod: number
}

export interface StoreChart {
  title: string
  data: StoreChartData
}

export interface StoreChartsData {
  charts: StoreChart[]
}

interface StoreChartsParams {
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

export async function fetchStoreCharts(params: StoreChartsParams = {}): Promise<StoreChartsData> {
  const response = await api.get('/store/charts', { params })
  return response.data
}

export function useStoreCharts(
  params: StoreChartsParams = {},
  options?: Partial<UseQueryOptions<StoreChartsData, Error>>
) {
  return useQuery({
    queryKey: ['store-charts', params],
    queryFn: () => fetchStoreCharts(params),
    ...options,
  })
}