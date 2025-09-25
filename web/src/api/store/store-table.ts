import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface StoreTableRow {
  id: number
  store: string
  registered: number
  courses: number
  classes: number
  findYourPainter: number
  notes: number
  sold: number
  quantitySold: number
  redeemed: number
  redeemedValue: number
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
  activityLast30Days?: boolean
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