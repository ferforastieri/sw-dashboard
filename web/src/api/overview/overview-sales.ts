import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface SalesTableRow {
  id: number
  region?: string
  painters?: string
  sold?: string
  quantitySold?: string
  points?: string
  paintersWithRedemption: string
  productsRedeemed: string
  totalRedeemedValue: string
}

export interface SalesTableData {
  data: SalesTableRow[]
  totalItems: number
  page: number
  pageSize: number
}


interface SalesParams {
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

export async function fetchSalesData(params: SalesParams = {}): Promise<SalesTableData> {
  const response = await api.get('/overview/sales', { params })
  return response.data
}


export function useSalesData(
  params: SalesParams = {},
  options?: Partial<UseQueryOptions<SalesTableData, Error>>
) {
  return useQuery({
    queryKey: ['overview-sales', params],
    queryFn: () => fetchSalesData(params),
    ...options,
  })
}