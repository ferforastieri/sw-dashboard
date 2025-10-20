import { type UseQueryOptions, useQuery, useMutation } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface StoreTableRow {
  id: number
  store: string
  cnpj: string
  region: string
  paintersInClub: number
  sentNf: number
  sentVoucher: number
  findYourPainter: number
  swProCourses: number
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
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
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

export async function fetchStoreTableData(
  params: GetStoreTableParams = {}
): Promise<StoreTableData> {
  const response = await api.get('/store/table', { params })
  return response.data
}

export function useStoreTableData(
  params: GetStoreTableParams = {},
  options?: Partial<UseQueryOptions<StoreTableData, Error>>
) {
  return useQuery({
    queryKey: ['store-table', params],
    queryFn: () => fetchStoreTableData(params),
    staleTime: 5 * 60 * 1000,
    ...options,
  })
}

export async function downloadStoreData(
  params: GetStoreTableParams = {}
): Promise<Blob> {
  const response = await api.get('/store/download', { 
    params,
    responseType: 'blob'
  })
  return response.data
}

export function useStoreDownload() {
  return useMutation({
    mutationFn: downloadStoreData,
    onSuccess: (blob) => {
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `lojas-${new Date().toISOString().split('T')[0]}.csv`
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