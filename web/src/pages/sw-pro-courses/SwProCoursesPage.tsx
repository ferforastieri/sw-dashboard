import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { FilterBar } from '@/components/shared/filter-bar'
import { PageHeader } from '@/components/shared/page-header'
import { 
  DailyBarChart, 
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

export function SwProCoursesPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  const [filters, setFilters] = useState({
    region: '',
    state: '',
    city: '',
    coordinator: '',
    storeType: '',
    store: '',
    cluster: '',
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 dias atrás
    endDate: new Date().toISOString().split('T')[0], // hoje
    paintersWithCourse: false,
    inFindYourPainter: false,
    sentNote: false,
    redeemed: false,
    activityLast30Days: false,
  })

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters)
  }

  const { data: metricsData, isLoading: metricsLoading } = useCourseMetrics(filters)
  const { data: chartsData, isLoading: chartsLoading } = useCourseCharts(filters)

  const handleCardClick = (cardType: string) => {
    navigate(`/detalhes/courses/${cardType}`)
  }


  const isLoading = metricsLoading || chartsLoading


  const dailyBarChartData = chartsData?.dailyChart || []
  const topAulasData = chartsData?.topClasses || []
  const topCursosData = chartsData?.topCourses || []

  return (
    <div className="space-y-6">
      <PageHeader
        title="SW PRO CURSOS"
        subtitle="Análise e acompanhamento de cursos e aulas"
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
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
          activityLast30Days: true,
        }}
      />

      <div className="space-y-6">
        <StatsGrid columns={4}>
          {isLoading ? (
            <>
              <SkeletonMetricCard variant="blue-light" />
              <SkeletonMetricCard variant="blue-light" />
              <SkeletonMetricCard variant="blue" />
              <SkeletonMetricCard variant="blue" />
            </>
          ) : (
            <>
              <div
                onClick={() => handleCardClick('certificados-emitidos')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Certificados Emitidos"
                  value={metricsData?.certificatesIssued.value || '0'}
                  trend={metricsData?.certificatesIssued.trend}
                  icon={PlusIcon}
                  variant="blue-light"
                />
              </div>
              <div
                onClick={() => handleCardClick('pintores-sem-certificado')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Pintores sem certificado"
                  value={metricsData?.paintersWithoutCertificate.value || '0'}
                  trend={metricsData?.paintersWithoutCertificate.trend}
                  icon={ChatBubbleLeftRightIcon}
                  variant="blue-light"
                />
              </div>
              <div
                onClick={() => handleCardClick('aulas-assistidas')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Aulas Assistidas"
                  value={metricsData?.classesWatched.value || '0'}
                  trend={metricsData?.classesWatched.trend}
                  icon={SunIcon}
                  variant="blue"
                />
              </div>
              <div
                onClick={() => handleCardClick('aulas-nao-concluidas')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Aulas não concluídas"
                  value={metricsData?.classesNotCompleted.value || '0'}
                  trend={metricsData?.classesNotCompleted.trend}
                  icon={TrophyIcon}
                  variant="blue"
                />
              </div>
            </>
          )}
        </StatsGrid>

        <StatsGrid columns={4}>
          {isLoading ? (
            <>
              <SkeletonMetricCard variant="dark" />
              <SkeletonMetricCard variant="dark" />
              <SkeletonMetricCard variant="dark" />
              <SkeletonMetricCard variant="dark" />
            </>
          ) : (
            <>
              <div
                onClick={() => handleCardClick('no-ache-seu-pintor')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="No Ache Seu Pintor"
                  value={metricsData?.inFindYourPainter.value || '0'}
                  trend={metricsData?.inFindYourPainter.trend}
                  icon={UserIcon}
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
                  icon={CameraIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('com-todos-cursos')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Com Todos os Curso"
                  value={metricsData?.withAllCourses.value || '0'}
                  trend={metricsData?.withAllCourses.trend}
                  icon={AcademicCapIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('pintores-com-resgate-2')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Pintores com Resgate"
                  value={metricsData?.paintersWithRedemption2.value || '0'}
                  trend={metricsData?.paintersWithRedemption2.trend}
                  icon={GiftIcon}
                  variant="dark"
                />
              </div>
            </>
          )}
        </StatsGrid>

        <div className="space-y-4">
          {isLoading ? (
            <SkeletonDailyBarChart title="Aulas assistidas por dia" />
          ) : (
            <DailyBarChart
              title="Aulas assistidas por dia"
              data={dailyBarChartData}
              maxValue={200}
              className="h-64 sm:h-72 md:h-80 lg:h-96"
            />
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {isLoading ? (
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
              />
              <ProgressTable
                title="Top Cursos"
                data={topCursosData}
                maxValue={3400}
                className="min-h-64 max-h-96 overflow-y-auto"
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
