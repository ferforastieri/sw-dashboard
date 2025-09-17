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
import { usePainterMetrics, usePainterCharts } from '@/api/painter'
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

export function FindYourPainterPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  // Fetch data from APIs
  const { data: metricsData, isLoading: metricsLoading } = usePainterMetrics()
  const { data: chartsData, isLoading: chartsLoading } = usePainterCharts()

  const handleCardClick = (cardType: string) => {
    // Navigate to details page based on card type
    navigate(`/detalhes/painter/${cardType}`)
  }

  const handleFiltersChange = (filters: unknown) => {
    console.log('Filtros aplicados:', filters)
  }

  // Loading state
  const isLoading = metricsLoading || chartsLoading

  // Prepare data from API
  const dailyBarChartData = chartsData?.dailyChart || []
  const regionData = chartsData?.regionData || []
  const stateData = chartsData?.stateData || []
  const cityData = chartsData?.cityData || []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ache seu Pintor"
        subtitle="Análise e acompanhamento de pintores cadastrados"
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
        {/* Primeira linha de cards - Azul claro */}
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
                onClick={() => handleCardClick('pintores-inscritos')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Pintores Inscritos"
                  value={metricsData?.registeredPainters.value || '0'}
                  trend={metricsData?.registeredPainters.trend}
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
                  icon={ChatBubbleLeftRightIcon}
                  variant="blue-light"
                />
              </div>
              <div
                onClick={() => handleCardClick('pintores-com-contato')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Pintores com Contato"
                  value={metricsData?.paintersWithContact.value || '0'}
                  trend={metricsData?.paintersWithContact.trend}
                  icon={SunIcon}
                  variant="blue"
                />
              </div>
              <div
                onClick={() => handleCardClick('clusterizados')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Clusterizados"
                  value={metricsData?.clustered.value || '0'}
                  trend={metricsData?.clustered.trend}
                  icon={TrophyIcon}
                  variant="blue"
                />
              </div>
            </>
          )}
        </StatsGrid>

        {/* Segunda linha de cards - Escuro */}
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
                onClick={() => handleCardClick('com-foto-perfil')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Com Foto de Perfil"
                  value={metricsData?.withProfilePhoto.value || '0'}
                  trend={metricsData?.withProfilePhoto.trend}
                  icon={UserIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('com-fotos-trabalhos')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Com fotos de trabalhos"
                  value={metricsData?.withWorkPhotos.value || '0'}
                  trend={metricsData?.withWorkPhotos.trend}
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
                onClick={() => handleCardClick('pintores-com-resgate')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title="Pintores com Resgate"
                  value={metricsData?.paintersWithRedemption.value || '0'}
                  trend={metricsData?.paintersWithRedemption.trend}
                  icon={GiftIcon}
                  variant="dark"
                />
              </div>
            </>
          )}
        </StatsGrid>

        {/* Gráfico de barras diário */}
        <div className="space-y-4">
          {isLoading ? (
            <SkeletonDailyBarChart title="Pintores cadastrados por dia" />
          ) : (
            <DailyBarChart
              title="Pintores cadastrados por dia"
              data={dailyBarChartData}
              maxValue={200}
              className="h-64 sm:h-72 md:h-80 lg:h-96"
            />
          )}
        </div>

        {/* Tabelas de progresso */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <>
              <SkeletonPaginatedTable columns={3} rows={6} />
              <SkeletonPaginatedTable columns={3} rows={6} />
              <SkeletonPaginatedTable columns={3} rows={6} />
            </>
          ) : (
            <>
              <ProgressTable
                title="Região x pintores"
                data={regionData}
                maxValue={1800}
                className="h-64"
              />
              <ProgressTable
                title="UF x Pintores"
                data={stateData}
                maxValue={1800}
                className="h-64"
              />
              <ProgressTable
                title="Cidade x Pintores"
                data={cityData}
                maxValue={1800}
                className="h-64"
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
