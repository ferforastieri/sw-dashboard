import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for prize chart data
export interface MonthlyRedemptionData {
  date: string
  value: number
}

export interface ComparisonChartData {
  label: string
  previousPeriod: number
  selectedPeriod: number
}

export interface PrizeChartsData {
  monthlyRedemption: MonthlyRedemptionData[]
  comparison: {
    paintersWithRedemption: ComparisonChartData
    quantityRedeemed: ComparisonChartData
    valueRedeemed: ComparisonChartData
  }
}

// API function to fetch prize charts data
export async function fetchPrizeCharts(): Promise<PrizeChartsData> {
  const response = await api.get('/prize/charts')
  return response.data
}

// React Query hook for prize charts
export function usePrizeCharts(
  options?: Partial<UseQueryOptions<PrizeChartsData, Error>>
) {
  return useQuery({
    queryKey: ['prize-charts'],
    queryFn: () => fetchPrizeCharts(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}