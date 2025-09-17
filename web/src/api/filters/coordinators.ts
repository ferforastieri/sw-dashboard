import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/axios'

export interface Coordinator {
  id: string
  name: string
  email: string
  regionId: string
  businessUnits: string[]
  isActive: boolean
}

interface GetCoordinatorsParams {
  regionId?: string
  businessUnitId?: string
}

interface GetCoordinatorsResponse {
  items: Coordinator[]
  count: number
}

export async function getCoordinators(
  params: GetCoordinatorsParams = {}
): Promise<GetCoordinatorsResponse> {
  const response = await api.get('/filters/coordinators', { params })
  return response.data
}

export function useCoordinators(
  params: GetCoordinatorsParams = {},
  options?: Partial<UseQueryOptions<GetCoordinatorsResponse, Error>>
) {
  return useQuery({
    queryKey: ['coordinators', params],
    queryFn: () => getCoordinators(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}
