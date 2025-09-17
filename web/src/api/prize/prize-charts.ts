import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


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


export async function fetchPrizeCharts(): Promise<PrizeChartsData> {
  const response = await api.get('/prize/charts')
  return response.data
}


export function usePrizeCharts(
  options?: Partial<UseQueryOptions<PrizeChartsData, Error>>
) {
  return useQuery({
    queryKey: ['prize-charts'],
    queryFn: () => fetchPrizeCharts(),
    ...options,
  })
}