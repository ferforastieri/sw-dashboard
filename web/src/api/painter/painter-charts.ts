import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface DailyChartData {
  date: string
  value: number
}

export interface ProgressData {
  id: number
  name: string
  percentage: number
  value: number
  color: 'blue' | 'green' | 'purple' | 'orange'
}

export interface PainterChartsData {
  dailyChart: DailyChartData[]
  regionData: ProgressData[]
  stateData: ProgressData[]
  cityData: ProgressData[]
}


export async function fetchPainterCharts(): Promise<PainterChartsData> {
  const response = await api.get('/painter/charts')
  return response.data
}


export function usePainterCharts(
  options?: Partial<UseQueryOptions<PainterChartsData, Error>>
) {
  return useQuery({
    queryKey: ['painter-charts'],
    queryFn: () => fetchPainterCharts(),
    ...options,
  })
}