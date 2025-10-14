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
}


export async function fetchDetailTableData(
  params: GetDetailTableParams
): Promise<DetailTableData> {
  const { 
    origin, 
    id, 
    page = 1, 
    pageSize = 10, 
    search, 
    region,
    state,
    city,
    coordinator,
    storeType,
    store,
    cluster,
    startDate,
    endDate,
    paintersWithCourse,
    inFindYourPainter,
    sentNote,
    redeemed,
    activityLast90Days,
    blocked,
    idRevenda 
  } = params
  
  const response = await api.get(`/partner/details`, {
    params: { 
      origin, 
      id, 
      page, 
      pageSize, 
      search, 
      region,
      state,
      city,
      coordinator,
      storeType,
      store,
      cluster,
      startDate,
      endDate,
      paintersWithCourse,
      inFindYourPainter,
      sentNote,
      redeemed,
      activityLast90Days,
      blocked,
      idRevenda 
    }
  })
  return response.data
}


export function useDetailTableData(
  params: GetDetailTableParams,
  options?: Partial<UseQueryOptions<DetailTableData, Error>>
) {
  return useQuery({
    queryKey: [
      'detail-table', 
      params.origin, 
      params.id, 
      params.page, 
      params.pageSize, 
      params.search,
      params.region,
      params.state,
      params.city,
      params.coordinator,
      params.storeType,
      params.store,
      params.cluster,
      params.startDate,
      params.endDate,
      params.paintersWithCourse,
      params.inFindYourPainter,
      params.sentNote,
      params.redeemed,
      params.activityLast90Days,
      params.blocked,
      params.idRevenda
    ],
    queryFn: () => fetchDetailTableData(params),
    enabled: !!params.origin && !!params.id,
    ...options,
  })
}

export async function downloadDetailData(
  params: GetDetailTableParams
): Promise<Blob> {
  const { 
    origin, 
    id, 
    search, 
    region,
    state,
    city,
    coordinator,
    storeType,
    store,
    cluster,
    startDate,
    endDate,
    paintersWithCourse,
    inFindYourPainter,
    sentNote,
    redeemed,
    activityLast90Days,
    blocked,
    idRevenda 
  } = params
  
  const response = await api.get(`/partner/details/download`, {
    params: { 
      origin, 
      id, 
      search, 
      region,
      state,
      city,
      coordinator,
      storeType,
      store,
      cluster,
      startDate,
      endDate,
      paintersWithCourse,
      inFindYourPainter,
      sentNote,
      redeemed,
      activityLast90Days,
      blocked,
      idRevenda 
    },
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
      a.download = `detalhes-${new Date().toISOString().split('T')[0]}.csv`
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