import { api } from '@/lib/axios'

// Tipos para os dados de métricas
interface MetricCardData {
  title: string
  value: string
  trend?: {
    value: number
    label: string
    isPositive: boolean
  }
  icon: string
  variant: 'blue-light' | 'blue' | 'dark'
}

interface OverviewMetricsResponse {
  painters: {
    registered: MetricCardData
    active: MetricCardData
  }
  points: {
    delivered: MetricCardData
    used: MetricCardData
  }
  activities: {
    notes: MetricCardData
    courses: MetricCardData
    findYourPainter: MetricCardData
    vouchers: MetricCardData
  }
}

// API para buscar métricas principais da overview
export const getOverviewMetrics = async (): Promise<OverviewMetricsResponse> => {
  const response = await api.get('/overview/metrics')
  return response.data
}

// API para buscar dados específicos de pintores
export const getPaintersMetrics = async () => {
  const response = await api.get('/overview/painters')
  return response.data
}

// API para buscar dados específicos de pontos
export const getPointsMetrics = async () => {
  const response = await api.get('/overview/points')
  return response.data
}

// API para buscar dados específicos de atividades
export const getActivitiesMetrics = async () => {
  const response = await api.get('/overview/activities')
  return response.data
}
