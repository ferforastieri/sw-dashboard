import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface NotesTableRow {
  id: number
  painter?: string
  region?: string
  courses?: string
  classes?: string
  findYourPainter?: string
  notes?: string
  sold?: string
  quantitySold?: string
  redeemed?: string
  redeemedValue?: string
  notesCount: string
  productsSold: string
  pointsValue: string
}

export interface NotesTableData {
  data: NotesTableRow[]
  totalItems: number
  page: number
  pageSize: number
}


interface NotesParams {
  region?: string
  state?: string
  city?: string
  coordinator?: string
  storeType?: string
  store?: string
  cluster?: string
  startDate?: string
  endDate?: string
  paintersWithCourse?: boolean
  inFindYourPainter?: boolean
  sentNote?: boolean
  redeemed?: boolean
  activityLast90Days?: boolean
  blocked?: boolean
  idRevenda?: number
}

export async function fetchNotesData(params: NotesParams = {}): Promise<NotesTableData> {
  const response = await api.get('/overview/notes', { params })
  return response.data
}


export function useNotesData(
  params: NotesParams = {},
  options?: Partial<UseQueryOptions<NotesTableData, Error>>
) {
  return useQuery({
    queryKey: ['overview-notes', params],
    queryFn: () => fetchNotesData(params),
    ...options,
  })
}