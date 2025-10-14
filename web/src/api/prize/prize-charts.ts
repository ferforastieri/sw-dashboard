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

export interface PrizeChartsParams {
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

export async function fetchPrizeCharts(params: PrizeChartsParams = {}): Promise<PrizeChartsData> {
  const response = await api.get('/prize/charts', { params })
  return response.data
}


export function usePrizeCharts(
  params: PrizeChartsParams = {},
  options?: Partial<UseQueryOptions<PrizeChartsData, Error>>
) {
  return useQuery({
    queryKey: ['prize-charts', params],
    queryFn: () => fetchPrizeCharts(params),
    ...options,
  })
}