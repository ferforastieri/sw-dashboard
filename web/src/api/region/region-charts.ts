import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for regional chart data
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

// API function to fetch region charts data
export async function fetchRegionCharts(): Promise<RegionChartsData> {
  const response = await api.get('/region/charts')
  return response.data
}

// React Query hook for region charts
export function useRegionCharts(
  options?: Partial<UseQueryOptions<RegionChartsData, Error>>
) {
  return useQuery({
    queryKey: ['region-charts'],
    queryFn: () => fetchRegionCharts(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}