import { type UseQueryOptions, useQuery, useMutation } from '@tanstack/react-query'
import { api } from '@/lib/axios'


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
  search?: string
  idRevenda?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}


export async function fetchPrizeTableData(
  params: GetPrizeTableParams = {}
): Promise<PrizeTableData> {
  const response = await api.get('/prize/table', { params })
  return response.data
}


export function usePrizeTableData(
  params: GetPrizeTableParams = {},
  options?: Partial<UseQueryOptions<PrizeTableData, Error>>
) {
  return useQuery({
    queryKey: ['prize-table', params],
    queryFn: () => fetchPrizeTableData(params),
    ...options,
  })
}

export async function downloadPrizeData(
  params: GetPrizeTableParams = {}
): Promise<Blob> {
  const response = await api.get('/prize/download', {
    params,
    responseType: 'blob'
  })
  return response.data
}

export function usePrizeDownload() {
  return useMutation({
    mutationFn: downloadPrizeData,
    onSuccess: (blob) => {
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `premios-${new Date().toISOString().split('T')[0]}.csv`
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