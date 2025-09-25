import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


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


export async function fetchDetailTableData(
  params: GetDetailTableParams
): Promise<DetailTableData> {
  const { origin, id, page = 1, pageSize = 10 } = params
  const response = await api.get(`/partner/details`, {
    params: { origin, id, page, pageSize }
  })
  return response.data
}


export function useDetailTableData(
  params: GetDetailTableParams,
  options?: Partial<UseQueryOptions<DetailTableData, Error>>
) {
  return useQuery({
    queryKey: ['detail-table', params.origin, params.id, params.page, params.pageSize],
    queryFn: () => fetchDetailTableData(params),
    enabled: !!params.origin && !!params.id,
    ...options,
  })
}