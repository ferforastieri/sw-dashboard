import { type UseQueryOptions, useQuery, useMutation } from '@tanstack/react-query'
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
  search?: string
  idRevenda?: number
}


export async function fetchDetailTableData(
  params: GetDetailTableParams
): Promise<DetailTableData> {
  const { origin, id, page = 1, pageSize = 10, search, idRevenda } = params
  const response = await api.get(`/partner/details`, {
    params: { origin, id, page, pageSize, search, idRevenda }
  })
  return response.data
}


export function useDetailTableData(
  params: GetDetailTableParams,
  options?: Partial<UseQueryOptions<DetailTableData, Error>>
) {
  return useQuery({
    queryKey: ['detail-table', params.origin, params.id, params.page, params.pageSize, params.search],
    queryFn: () => fetchDetailTableData(params),
    enabled: !!params.origin && !!params.id,
    ...options,
  })
}

export async function downloadDetailData(
  params: GetDetailTableParams
): Promise<Blob> {
  const { origin, id, search, idRevenda } = params
  const response = await api.get(`/partner/details/download`, {
    params: { origin, id, search, idRevenda },
    responseType: 'blob'
  })
  return response.data
}

export function useDetailDownload() {
  return useMutation({
    mutationFn: downloadDetailData,
    onSuccess: (blob) => {
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `detalhes-${new Date().toISOString().split('T')[0]}.xlsx`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    },
    onError: (error) => {
      console.error('Erro ao fazer download:', error)
    }
  })
}