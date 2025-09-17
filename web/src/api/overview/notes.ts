import { api } from '@/lib/axios'

// Tipos para os dados de notas
interface NotesData {
  label: string
  value: string
}

interface NotesResponse {
  data: NotesData[]
}

// API para buscar dados de notas enviadas vs vendas
export const getNotesData = async (): Promise<NotesResponse> => {
  const response = await api.get('/overview/notes')
  return response.data
}
