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


export async function fetchStoreCharts(): Promise<StoreChartsData> {
  const response = await api.get('/store/charts')
  return response.data
}


export function useStoreCharts(
  options?: Partial<UseQueryOptions<StoreChartsData, Error>>
) {
  return useQuery({
    queryKey: ['store-charts'],
    queryFn: () => fetchStoreCharts(),
    ...options,
  })
}