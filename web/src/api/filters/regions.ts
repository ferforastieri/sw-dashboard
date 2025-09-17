import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/axios'

export interface Region {
  id: string
  code: string
  name: string
  isActive: boolean
}

interface GetRegionsResponse {
  items: Region[]
  count: number
}

export async function getRegions(): Promise<GetRegionsResponse> {
  const response = await api.get('/filters/regions')
  return response.data
}

export function useRegions(
  options?: Partial<UseQueryOptions<GetRegionsResponse, Error>>
) {
  return useQuery({
    queryKey: ['regions'],
    queryFn: () => getRegions(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}
