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


export async function fetchRegionCharts(): Promise<RegionChartsData> {
  const response = await api.get('/region/charts')
  return response.data
}


export function useRegionCharts(
  options?: Partial<UseQueryOptions<RegionChartsData, Error>>
) {
  return useQuery({
    queryKey: ['region-charts'],
    queryFn: () => fetchRegionCharts(),
    ...options,
  })
}