import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/axios'

export interface Region {
  id: string
  code: string
  name: string
  isActive: boolean
}

interface GetRegionsParams {
  idRevenda?: number
}

interface GetRegionsResponse {
  items: Region[]
  count: number
}

export async function getRegions(params: GetRegionsParams = {}): Promise<GetRegionsResponse> {
  const response = await api.get('/filters/regions', { params })
  return response.data
}

export function useRegions(
  params: GetRegionsParams = {},
  options?: Partial<UseQueryOptions<GetRegionsResponse, Error>>
) {
  return useQuery({
    queryKey: ['regions', params],
    queryFn: () => getRegions(params),
    ...options,
  })
}
