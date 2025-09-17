import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for prize table data
export interface PrizeTableRow {
  id: number
  store: string
  uniquePainters: number
  totalQuantity: number
  totalValue: string
  registrationDate: string
  firstRedemption: string
  lastRedemption: string
}

export interface PrizeTableData {
  data: PrizeTableRow[]
  totalItems: number
  page: number
  pageSize: number
}

interface GetPrizeTableParams {
  page?: number
  pageSize?: number
}

// API function to fetch prize table data
export async function fetchPrizeTableData(
  params: GetPrizeTableParams = {}
): Promise<PrizeTableData> {
  const response = await api.get('/prize/table', { params })
  return response.data
}

// React Query hook for prize table data
export function usePrizeTableData(
  params: GetPrizeTableParams = {},
  options?: Partial<UseQueryOptions<PrizeTableData, Error>>
) {
  return useQuery({
    queryKey: ['prize-table', params],
    queryFn: () => fetchPrizeTableData(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}