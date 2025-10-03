import { type UseQueryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/lib/axios'

export interface State {
  id: string
  code: string
  name: string
  regionId: string | null
  isActive: boolean
}

interface GetStatesParams {
  regionId?: string
  idRevenda?: number
}

interface GetStatesResponse {
  items: State[]
  count: number
}

export async function getStates(
  params: GetStatesParams = {}
): Promise<GetStatesResponse> {
  const response = await api.get('/filters/states', { params })
  return response.data
}

export function useStates(
  params: GetStatesParams = {},
  options?: Partial<UseQueryOptions<GetStatesResponse, Error>>
) {
  return useQuery({
    queryKey: ['states', params],
    queryFn: () => getStates(params),
    ...options,
  })
}
