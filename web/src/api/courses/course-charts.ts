import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

// Types for courses chart data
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

// API function to fetch courses charts data
export async function fetchCourseCharts(): Promise<CourseChartsData> {
  const response = await api.get('/courses/charts')
  return response.data
}

// React Query hook for courses charts
export function useCourseCharts(
  options?: Partial<UseQueryOptions<CourseChartsData, Error>>
) {
  return useQuery({
    queryKey: ['course-charts'],
    queryFn: () => fetchCourseCharts(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  })
}