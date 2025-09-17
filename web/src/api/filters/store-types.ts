import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/axios'

export interface StoreType {
  id: string
  name: string
  code: string
  description?: string
  isActive: boolean
}

interface GetStoreTypesResponse {
  items: StoreType[]
  count: number
}

export async function getStoreTypes(): Promise<GetStoreTypesResponse> {
  const response = await api.get('/filters/store-types')
  return response.data
}

export function useStoreTypes(
  options?: Partial<UseQueryOptions<GetStoreTypesResponse, Error>>
) {
  return useQuery({
    queryKey: ['store-types'],
    queryFn: () => getStoreTypes(),
    staleTime: 10 * 60 * 1000, // 10 minutes (changes rarely)
    ...options,
  })
}
