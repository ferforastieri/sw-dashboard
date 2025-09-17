import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for painter chart data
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

// API function to fetch painter charts data
export async function fetchPainterCharts(): Promise<PainterChartsData> {
  const response = await api.get('/painter/charts')
  return response.data
}

// React Query hook for painter charts
export function usePainterCharts(
  options?: Partial<UseQueryOptions<PainterChartsData, Error>>
) {
  return useQuery({
    queryKey: ['painter-charts'],
    queryFn: () => fetchPainterCharts(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}