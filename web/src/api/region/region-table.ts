import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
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