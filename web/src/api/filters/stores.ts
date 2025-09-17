import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/axios'

export interface Store {
  id: string
  name: string
  code: string
  address: string
  cityId: string
  storeTypeId: string
  coordinatorId: string
  clusterId?: string
  isActive: boolean
}

interface GetStoresParams {
  cityId?: string
  storeTypeId?: string
  coordinatorId?: string
  clusterId?: string
  regionId?: string
}

interface GetStoresResponse {
  items: Store[]
  count: number
}

export async function getStores(
  params: GetStoresParams = {}
): Promise<GetStoresResponse> {
  const response = await api.get('/filters/stores', { params })
  return response.data
}

export function useStores(
  params: GetStoresParams = {},
  options?: Partial<UseQueryOptions<GetStoresResponse, Error>>
) {
  return useQuery({
    queryKey: ['stores', params],
    queryFn: () => getStores(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}
