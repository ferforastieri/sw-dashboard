import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import { CourseFilters } from './course-metrics'

export interface DailyChartData {
  date: string
  value: number
}

export interface ProgressData {
  id: number
  name: string
  percentage: number
  value: number
  color: 'blue' | 'green' | 'purple' | 'orange'
}

export interface CourseChartsData {
  dailyChart: DailyChartData[]
  topClasses: ProgressData[]
  topCourses: ProgressData[]
}



export async function fetchCourseCharts(filters: CourseFilters = {}): Promise<CourseChartsData> {
  const response = await api.get('/courses/charts', { params: filters })
  return response.data
}


export function useCourseCharts(
  filters: CourseFilters = {},
  options?: Partial<UseQueryOptions<CourseChartsData, Error>>
) {
  return useQuery({
    queryKey: ['course-charts', filters],
    queryFn: () => fetchCourseCharts(filters),
    staleTime: 5 * 60 * 1000, 
    ...options,
  })
}