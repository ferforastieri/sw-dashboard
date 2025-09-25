import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { FilterBar } from '@/components/shared/filter-bar'
import { PageHeader } from '@/components/shared/page-header'
import { 
  MetricCard, 
  StatsGrid, 
  SummaryTable,
  BarChart,
  DonutChart
} from '@/components/ui'
import { 
  SkeletonMetricCard,
  SkeletonSummaryTable
} from '@/components/loading'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { 
  useOverviewMetrics,
  useNotesData,
  useSalesData,
  useOverviewCharts
} from '@/api/overview'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  Cog6ToothIcon, 
  TrophyIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'

export function OverviewPage() {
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

  const handleCardClick = (cardType: string) => {
    navigate(`/detalhes/overview/${cardType}`)
  }

  const { data: metricsData, isLoading: metricsLoading } = useOverviewMetrics(filters)
  const { data: notesData, isLoading: notesLoading } = useNotesData(filters)
  const { data: salesData, isLoading: salesLoading } = useSalesData(filters)
  const { data: chartsData, isLoading: chartsLoading } = useOverviewCharts(filters)

  const isLoading = metricsLoading || notesLoading || salesLoading || chartsLoading

  return (
    <div className="space-y-6">
      <PageHeader
        title="Visão Geral"
        subtitle="Dashboard principal com métricas e indicadores gerais"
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
                onClick={() => handleCardClick('pintores')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title={metricsData?.painters.registered.title || "Pintores Cadastrados"}
                  value={metricsData?.painters.registered.value || "0"}
                  trend={metricsData?.painters.registered.trend}
                  icon={PlusIcon}
                  variant="blue-light"
                />
              </div>
              <div
                onClick={() => handleCardClick('pintores-ativos')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title={metricsData?.painters.active.title || "Pintores Ativos"}
                  value={metricsData?.painters.active.value || "0"}
                  trend={metricsData?.painters.active.trend}
                  icon={ChatBubbleLeftRightIcon}
                  variant="blue-light"
                />
              </div>
              <div
                onClick={() => handleCardClick('pontos-entregues')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title={metricsData?.points.delivered.title || "Pontos Entregues"}
                  value={metricsData?.points.delivered.value || "0"}
                  trend={metricsData?.points.delivered.trend}
                  icon={Cog6ToothIcon}
                  variant="blue"
                />
              </div>
              <div
                onClick={() => handleCardClick('pontos-utilizados')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title={metricsData?.points.used.title || "Pontos utilizados"}
                  value={metricsData?.points.used.value || "0"}
                  trend={metricsData?.points.used.trend}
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
                onClick={() => handleCardClick('notas')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title={metricsData?.activities.notes.title || "Enviaram Notas"}
                  value={metricsData?.activities.notes.value || "0"}
                  trend={metricsData?.activities.notes.trend}
                  icon={PlusIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('cursos')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title={metricsData?.activities.courses.title || "Completaram Curso"}
                  value={metricsData?.activities.courses.value || "0"}
                  trend={metricsData?.activities.courses.trend}
                  icon={DocumentTextIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('ache-seu-pintor')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title={metricsData?.activities.findYourPainter.title || "No Ache Seu Pintor"}
                  value={metricsData?.activities.findYourPainter.value || "0"}
                  trend={metricsData?.activities.findYourPainter.trend}
                  icon={Cog6ToothIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('vouchers')}
                className="cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <MetricCard
                  title={metricsData?.activities.vouchers.title || "Enviaram Vouchers"}
                  value={metricsData?.activities.vouchers.value || "0"}
                  trend={metricsData?.activities.vouchers.trend}
                  icon={TrophyIcon}
                  variant="dark"
                />
              </div>
            </>
          )}
        </StatsGrid>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {isLoading ? (
            <>
              <SkeletonSummaryTable title="Notas Enviadas x Vendas" variant="blue" />
              <SkeletonSummaryTable title="Produtos Resgatados" variant="pink" />
            </>
          ) : (
            <>
              <SummaryTable
                title="Notas Enviadas x Vendas"
                data={notesData?.data?.map(item => ({
                  label: item.painter,
                  value: item.notes
                })) || []}
                variant="blue"
              />
              <SummaryTable
                title="Produtos Resgatados"
                data={salesData?.data?.map(item => ({
                  label: item.region,
                  value: item.sold
                })) || []}
                variant="pink"
              />
            </>
          )}
        </div>

        {/* Seção de Gráficos */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Comparação de Períodos
          </h2>
          
          {/* Gráficos de Barras */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chartsData?.barCharts?.map((chart, index) => (
              <BarChart
                key={index}
                title={chart.title}
                data={{
                  label: chart.title,
                  previousPeriod: chart.data.previousPeriod,
                  selectedPeriod: chart.data.selectedPeriod
                }}
                colorScheme={index < 3 ? 'blue-green' : 'pink-blue'}
                maxValue={25000}
              />
            ))}
          </div>

          {/* Gráficos de Donut */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chartsData?.donutCharts?.map((chart, index) => (
              <DonutChart
                key={index}
                title={chart.title}
                data={chart.data.map(item => ({
                  ...item,
                  percentage: parseFloat(item.percentage)
                }))}
                showMagnifier={index === 2} // Mostrar lupa apenas no terceiro gráfico
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
