import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/axios'

export interface City {
  id: string
  name: string
  stateCode: string
  regionId: string
  isActive: boolean
}

interface GetCitiesParams {
  stateCode?: string
  regionId?: string
}

interface GetCitiesResponse {
  items: City[]
  count: number
}

export async function getCities(
  params: GetCitiesParams = {}
): Promise<GetCitiesResponse> {
  const response = await api.get('/filters/cities', { params })
  return response.data
}

export function useCities(
  params: GetCitiesParams = {},
  options?: Partial<UseQueryOptions<GetCitiesResponse, Error>>
) {
  return useQuery({
    queryKey: ['cities', params],
    queryFn: () => getCities(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!params.stateCode || !!params.regionId, // Only fetch if we have filters
    ...options,
  })
}
