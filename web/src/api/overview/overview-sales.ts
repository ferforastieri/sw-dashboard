import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for sales data
export interface SalesTableRow {
  id: number
  region: string
  painters: string
  sold: string
  quantitySold: string
  points: string
}

export interface SalesTableData {
  data: SalesTableRow[]
  totalItems: number
  page: number
  pageSize: number
}

// API function to fetch sales data
export async function fetchSalesData(): Promise<SalesTableData> {
  const response = await api.get('/overview/sales')
  return response.data
}

// React Query hook for sales data
export function useSalesData(
  options?: Partial<UseQueryOptions<SalesTableData, Error>>
) {
  return useQuery({
    queryKey: ['overview-sales'],
    queryFn: () => fetchSalesData(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}