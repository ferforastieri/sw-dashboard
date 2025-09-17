import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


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


export async function fetchCourseCharts(): Promise<CourseChartsData> {
  const response = await api.get('/courses/charts')
  return response.data
}


export function useCourseCharts(
  options?: Partial<UseQueryOptions<CourseChartsData, Error>>
) {
  return useQuery({
    queryKey: ['course-charts'],
    queryFn: () => fetchCourseCharts(),
    staleTime: 5 * 60 * 1000, 
    ...options,
  })
}