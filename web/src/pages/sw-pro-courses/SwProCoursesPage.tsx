import { FilterBar } from '@/components/shared/filter-bar'
import { PageHeader } from '@/components/shared/page-header'
import { 
  TimeSeriesBarChart, 
  MetricCard, 
  ProgressTable, 
  StatsGrid 
} from '@/components/ui'
import { 
  SkeletonMetricCard,
  SkeletonDailyBarChart,
  SkeletonPaginatedTable
} from '@/components/loading'
import { useNavigate } from 'react-router-dom'
import { useCourseMetrics, useCourseCharts } from '@/api/courses'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  SunIcon, 
  TrophyIcon,
  UserIcon,
  CameraIcon,
  AcademicCapIcon,
  GiftIcon
} from '@heroicons/react/24/outline'
import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'

export function SwProCoursesPage() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const [filters, setFilters] = useState({
    region: '',
    state: '',
    city: '',
    coordinator: '',
    storeType: '',
    store: '',
    cluster: '',
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    paintersWithCourse: false,
    inFindYourPainter: false,
    sentNote: false,
    redeemed: false,
    activityLast90Days: false,
    blocked: false,
    idRevenda: user?.idRevenda,
    sortBy: undefined as 'name' | 'percentage' | 'value' | undefined,
    sortOrder: undefined as 'asc' | 'desc' | undefined,
  } as any)

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters((prev: typeof filters) => ({
      ...newFilters,
      sortBy: prev.sortBy,
      sortOrder: prev.sortOrder
    }))
  }

  const handleSort = (sortBy: 'name' | 'percentage' | 'value', sortOrder: 'asc' | 'desc') => {
    setFilters((prev: typeof filters) => ({
      ...prev,
      sortBy,
      sortOrder
    }))
  }

  const { data: metricsData, isLoading: metricsLoading } = useCourseMetrics(filters)
  const { data: chartsData, isLoading: chartsLoading } = useCourseCharts(filters)

  const handleCardClick = (cardType: string) => {
    const queryParams = new URLSearchParams()
    
    if (filters.region) queryParams.set('region', filters.region)
    if (filters.state) queryParams.set('state', filters.state)
    if (filters.city) queryParams.set('city', filters.city)
    if (filters.coordinator) queryParams.set('coordinator', filters.coordinator)
    if (filters.storeType) queryParams.set('storeType', filters.storeType)
    if (filters.store) queryParams.set('store', filters.store)
    if (filters.cluster) queryParams.set('cluster', filters.cluster)
    if (filters.startDate) queryParams.set('startDate', filters.startDate)
    if (filters.endDate) queryParams.set('endDate', filters.endDate)
    if (filters.paintersWithCourse) queryParams.set('paintersWithCourse', 'true')
    if (filters.inFindYourPainter) queryParams.set('inFindYourPainter', 'true')
    if (filters.sentNote) queryParams.set('sentNote', 'true')
    if (filters.redeemed) queryParams.set('redeemed', 'true')
    if (filters.activityLast90Days) queryParams.set('activityLast90Days', 'true')
    if (filters.blocked) queryParams.set('blocked', 'true')
    if (filters.idRevenda) queryParams.set('idRevenda', filters.idRevenda.toString())
    
    const queryString = queryParams.toString()
    navigate(`/detalhes/courses/${cardType}${queryString ? `?${queryString}` : ''}`)
  }


  const isMetricsLoading = metricsLoading
  const isChartsLoading = chartsLoading


  const dailyBarChartData = chartsData?.dailyChart || []
  const topAulasData = chartsData?.topClasses || []
  const topCursosData = chartsData?.topCourses || []

  return (
    <div className="space-y-6">
      <PageHeader
        title="SW PRO CURSOS"
        subtitle="Análise e acompanhamento de cursos e aulas"
      />

      <FilterBar
        onFiltersChange={handleFiltersChange}
        visibleFields={{
          region: true,
          state: true,
          city: true,
          coordinator: true,
          storeType: true,
          store: true,
          cluster: true,
          dateRange: true,
          paintersWithCourse: true,
          inFindYourPainter: true,
          sentNote: true,
          redeemed: true,
          activityLast90Days: true,
          blocked: true,
        }}
      />

      <div className="space-y-6">
        <StatsGrid columns={4}>
          {isMetricsLoading ? (
            <>
              <SkeletonMetricCard variant="blue-light" />
              <SkeletonMetricCard variant="blue-light" />
              <SkeletonMetricCard variant="blue" />
              <SkeletonMetricCard variant="blue" />
            </>
          ) : (
            <>
              <div
                onClick={() => handleCardClick('pintores-inscritos')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Pintores Inscritos"
                  value={metricsData?.paintersRegistered.value || '0'}
                  trend={metricsData?.paintersRegistered.trend}
                  blocked={metricsData?.paintersRegistered.blocked}
                  icon={PlusIcon}
                  variant="blue-light"
                />
              </div>
              <div
                onClick={() => handleCardClick('pintores-com-nota')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Pintores com Nota"
                  value={metricsData?.paintersWithNote.value || '0'}
                  trend={metricsData?.paintersWithNote.trend}
                  blocked={metricsData?.paintersWithNote.blocked}
                  icon={ChatBubbleLeftRightIcon}
                  variant="blue-light"
                />
              </div>
              <div
                onClick={() => handleCardClick('concluiram-todos-os-cursos')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Concluíram Todos os Cursos"
                  value={metricsData?.paintersCompletedAllCourses.value || '0'}
                  trend={metricsData?.paintersCompletedAllCourses.trend}
                  blocked={metricsData?.paintersCompletedAllCourses.blocked}
                  icon={TrophyIcon}
                  variant="blue"
                />
              </div>
              <div
                onClick={() => handleCardClick('pintores-sem-certificado')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Pintores sem Certificado"
                  value={metricsData?.paintersWithoutCertificate.value || '0'}
                  trend={metricsData?.paintersWithoutCertificate.trend}
                  blocked={metricsData?.paintersWithoutCertificate.blocked}
                  icon={SunIcon}
                  variant="blue"
                />
              </div>
            </>
          )}
        </StatsGrid>

        <StatsGrid columns={4}>
          {isMetricsLoading ? (
            <>
              <SkeletonMetricCard variant="dark" />
              <SkeletonMetricCard variant="dark" />
              <SkeletonMetricCard variant="dark" />
              <SkeletonMetricCard variant="dark" />
            </>
          ) : (
            <>
              <div>
                <MetricCard
                  title="Aulas Assistidas"
                  value={metricsData?.classesWatched.value || '0'}
                  trend={metricsData?.classesWatched.trend}
                  blocked={metricsData?.classesWatched.blocked}
                  icon={UserIcon}
                  variant="dark"
                />
              </div>
              <div>
                <MetricCard
                  title="Certificados Emitidos"
                  value={metricsData?.certificatesIssued.value || '0'}
                  trend={metricsData?.certificatesIssued.trend}
                  blocked={metricsData?.certificatesIssued.blocked}
                  icon={CameraIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('no-ache-seu-pintor')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="No Ache Seu Pintor"
                  value={metricsData?.inFindYourPainter.value || '0'}
                  trend={metricsData?.inFindYourPainter.trend}
                  blocked={metricsData?.inFindYourPainter.blocked}
                  icon={AcademicCapIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('pintores-com-resgate')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Pintores com Resgate"
                  value={metricsData?.paintersWithRedemption.value || '0'}
                  trend={metricsData?.paintersWithRedemption.trend}
                  blocked={metricsData?.paintersWithRedemption.blocked}
                  icon={GiftIcon}
                  variant="dark"
                />
              </div>
            </>
          )}
        </StatsGrid>

        <div className="space-y-4">
          {isChartsLoading ? (
            <SkeletonDailyBarChart title="Aulas assistidas por dia" />
          ) : (
            <TimeSeriesBarChart
              title="Aulas assistidas por dia"
              data={dailyBarChartData}
              maxValue={200}
              className="h-64 sm:h-72 md:h-80 lg:h-96"
            />
          )}
        </div>

        <div className="space-y-6">
          {isChartsLoading ? (
            <>
              <SkeletonPaginatedTable columns={3} rows={6} />
              <SkeletonPaginatedTable columns={3} rows={6} />
            </>
          ) : (
            <>
              <ProgressTable
                title="Top Aulas"
                data={topAulasData}
                maxValue={4500}
                className="min-h-64 max-h-96 overflow-y-auto"
                onSort={handleSort}
                isLoading={isChartsLoading}
                currentSort={filters.sortBy && filters.sortOrder ? {
                  sortBy: filters.sortBy,
                  sortOrder: filters.sortOrder
                } : undefined}
                columnHeaders={{
                  number: '#',
                  name: 'Aula',
                  percentage: '% Pintores',
                  value: 'Pintores'
                }}
              />
              <ProgressTable
                title="Top Cursos"
                data={topCursosData}
                maxValue={3400}
                className="min-h-64 max-h-96 overflow-y-auto"
                onSort={handleSort}
                isLoading={isChartsLoading}
                currentSort={filters.sortBy && filters.sortOrder ? {
                  sortBy: filters.sortBy,
                  sortOrder: filters.sortOrder
                } : undefined}
                columnHeaders={{
                  number: '#',
                  name: 'Curso',
                  percentage: '% Pintores',
                  value: 'Pintores'
                }}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
