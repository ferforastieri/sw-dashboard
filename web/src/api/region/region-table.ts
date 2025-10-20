import { type UseQueryOptions, useQuery, useMutation } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface RegionTableRow {
  id: number
  region: string
  registered: string
  courses: string
  classes: string
  findYourPainter: string
  notes: string
  sold: string
  quantitySold: string
  redeemed: string
  redeemedValue: string
}

export interface RegionTableData {
  data: RegionTableRow[]
  totalItems: number
  page: number
  pageSize: number
}

interface GetRegionTableParams {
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


export async function fetchRegionTableData(
  params: GetRegionTableParams = {}
): Promise<RegionTableData> {
  const response = await api.get('/region/table', { params })
  return response.data
}


export function useRegionTableData(
  params: GetRegionTableParams = {},
  options?: Partial<UseQueryOptions<RegionTableData, Error>>
) {
  return useQuery({
    queryKey: ['region-table', params],
    queryFn: () => fetchRegionTableData(params),
    ...options,
  })
}

export async function downloadRegionData(
  params: GetRegionTableParams = {}
): Promise<Blob> {
  const response = await api.get('/region/download', {
    params,
    responseType: 'blob'
  })
  return response.data
}

export function useRegionDownload() {
  return useMutation({
    mutationFn: downloadRegionData,
    onSuccess: (blob) => {
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `regioes-${new Date().toISOString().split('T')[0]}.csv`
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