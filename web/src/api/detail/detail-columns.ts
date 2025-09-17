import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface ColumnConfig {
  key: string
  title: string
}

export interface ColumnConfigData {
  columns: ColumnConfig[]
}


export async function fetchDetailColumns(origin: string): Promise<ColumnConfigData> {
  const response = await api.get(`/detail/columns/${origin}`)
  return response.data
}


export function useDetailColumns(
  origin: string,
  options?: Partial<UseQueryOptions<ColumnConfigData, Error>>
) {
  return useQuery({
    queryKey: ['detail-columns', origin],
    queryFn: () => fetchDetailColumns(origin),
    staleTime: 5 * 60 * 1000,
    enabled: !!origin,
    ...options,
  })
}