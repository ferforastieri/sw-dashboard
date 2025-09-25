import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/axios'

export interface Cluster {
  id: string
  name: string
  code: string
  isActive: boolean
}

interface GetClustersResponse {
  items: Cluster[]
  count: number
}

export async function getClusters(): Promise<GetClustersResponse> {
  const response = await api.get('/filters/clusters')
  return response.data
}

export function useClusters(
  options?: Partial<UseQueryOptions<GetClustersResponse, Error>>
) {
  return useQuery({
    queryKey: ['clusters'],
    queryFn: () => getClusters(),
    ...options,
  })
}
