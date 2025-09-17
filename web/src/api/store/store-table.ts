import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for store table data
export interface StoreTableRow {
  id: number
  store: string
  cnpj: string
  region: string
  paintersClub: string
  sentInvoice: string
  sentVoucher: string
  findYourPainter: string
  swProCourses: string
}

export interface StoreTableData {
  data: StoreTableRow[]
  totalItems: number
  page: number
  pageSize: number
}

interface GetStoreTableParams {
  page?: number
  pageSize?: number
}

// API function to fetch store table data
export async function fetchStoreTableData(
  params: GetStoreTableParams = {}
): Promise<StoreTableData> {
  const response = await api.get('/store/table', { params })
  return response.data
}

// React Query hook for store table data
export function useStoreTableData(
  params: GetStoreTableParams = {},
  options?: Partial<UseQueryOptions<StoreTableData, Error>>
) {
  return useQuery({
    queryKey: ['store-table', params],
    queryFn: () => fetchStoreTableData(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}