import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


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


export async function fetchNotesData(): Promise<NotesTableData> {
  const response = await api.get('/overview/notes')
  return response.data
}


export function useNotesData(
  options?: Partial<UseQueryOptions<NotesTableData, Error>>
) {
  return useQuery({
    queryKey: ['overview-notes'],
    queryFn: () => fetchNotesData(),
    ...options,
  })
}