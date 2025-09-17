import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for region table data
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
}

// API function to fetch region table data
export async function fetchRegionTableData(
  params: GetRegionTableParams = {}
): Promise<RegionTableData> {
  const response = await api.get('/region/table', { params })
  return response.data
}

// React Query hook for region table data
export function useRegionTableData(
  params: GetRegionTableParams = {},
  options?: Partial<UseQueryOptions<RegionTableData, Error>>
) {
  return useQuery({
    queryKey: ['region-table', params],
    queryFn: () => fetchRegionTableData(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}