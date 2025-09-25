import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import { CourseFilters } from './types'

export interface CourseMetricCard {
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

export interface CourseMetricsData {
  certificatesIssued: CourseMetricCard
  paintersWithoutCertificate: CourseMetricCard
  classesWatched: CourseMetricCard
  classesNotCompleted: CourseMetricCard
  inFindYourPainter: CourseMetricCard
  paintersWithRedemption: CourseMetricCard
  withAllCourses: CourseMetricCard
  paintersWithRedemption2: CourseMetricCard
}



export async function fetchCourseMetrics(filters: CourseFilters = {}): Promise<CourseMetricsData> {
  const response = await api.get('/courses/metrics', { params: filters })
  return response.data
}


export function useCourseMetrics(
  filters: CourseFilters = {},
  options?: Partial<UseQueryOptions<CourseMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['course-metrics', filters],
    queryFn: () => fetchCourseMetrics(filters),
    staleTime: 5 * 60 * 1000,
    ...options,
  })
}