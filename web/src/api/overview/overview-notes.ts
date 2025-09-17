import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for notes data
export interface NotesTableRow {
  id: number
  painter: string
  region: string
  courses: string
  classes: string
  findYourPainter: string
  notes: string
  sold: string
  quantitySold: string
  redeemed: string
  redeemedValue: string
}

export interface NotesTableData {
  data: NotesTableRow[]
  totalItems: number
  page: number
  pageSize: number
}

// API function to fetch notes data
export async function fetchNotesData(): Promise<NotesTableData> {
  const response = await api.get('/overview/notes')
  return response.data
}

// React Query hook for notes data
export function useNotesData(
  options?: Partial<UseQueryOptions<NotesTableData, Error>>
) {
  return useQuery({
    queryKey: ['overview-notes'],
    queryFn: () => fetchNotesData(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}