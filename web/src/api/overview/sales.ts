import { api } from '@/lib/axios'

// Tipos para os dados de vendas
interface SalesData {
  label: string
  value: string
}

interface SalesResponse {
  data: SalesData[]
}

// API para buscar dados de vendas
export const getSalesData = async (): Promise<SalesResponse> => {
  const response = await api.get('/overview/sales')
  return response.data
}
