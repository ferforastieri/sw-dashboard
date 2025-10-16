import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'

export interface CourseFilters {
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
  sortBy?: 'painters' | 'name'
  sortOrder?: 'asc' | 'desc'
}

export interface CourseMetricCard {
  title: string
  value: string
  trend?: {
    value: number
    label: string
    isPositive: boolean
  }
  blocked?: number
  icon: string
  variant: 'blue-light' | 'blue' | 'dark'
}

export interface CourseMetricsData {
  paintersRegistered: CourseMetricCard
  paintersWithNote: CourseMetricCard
  certificatesIssued: CourseMetricCard
  paintersWithoutCertificate: CourseMetricCard
  classesWatched: CourseMetricCard
  paintersCompletedAllCourses: CourseMetricCard
  inFindYourPainter: CourseMetricCard
  paintersWithRedemption: CourseMetricCard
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