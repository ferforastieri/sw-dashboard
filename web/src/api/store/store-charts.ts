import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for store chart data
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

// API function to fetch store charts data
export async function fetchStoreCharts(): Promise<StoreChartsData> {
  const response = await api.get('/store/charts')
  return response.data
}

// React Query hook for store charts
export function useStoreCharts(
  options?: Partial<UseQueryOptions<StoreChartsData, Error>>
) {
  return useQuery({
    queryKey: ['store-charts'],
    queryFn: () => fetchStoreCharts(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}