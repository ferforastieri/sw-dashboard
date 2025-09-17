import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for detail table data
export interface DetailTableRow {
  id: number
  [key: string]: string | number
}

export interface DetailTableData {
  data: DetailTableRow[]
  totalItems: number
  page: number
  pageSize: number
}

interface GetDetailTableParams {
  origin: string
  id: string
  page?: number
  pageSize?: number
}

// API function to fetch detail table data
export async function fetchDetailTableData(
  params: GetDetailTableParams
): Promise<DetailTableData> {
  const { origin, id, page = 1, pageSize = 10 } = params
  const response = await api.get(`/detail/${origin}/${id}`, {
    params: { page, pageSize }
  })
  return response.data
}

// React Query hook for detail table data
export function useDetailTableData(
  params: GetDetailTableParams,
  options?: Partial<UseQueryOptions<DetailTableData, Error>>
) {
  return useQuery({
    queryKey: ['detail-table', params.origin, params.id, params.page, params.pageSize],
    queryFn: () => fetchDetailTableData(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!params.origin && !!params.id,
    ...options,
  })
}