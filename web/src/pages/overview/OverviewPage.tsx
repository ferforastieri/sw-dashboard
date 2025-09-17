import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { FilterBar } from '@/components/shared/filter-bar'
import { PageHeader } from '@/components/shared/page-header'
import { 
  MetricCard, 
  StatsGrid, 
  SummaryTable
} from '@/components/ui'
import { 
  SkeletonMetricCard,
  SkeletonSummaryTable
} from '@/components/loading'
import { useNavigate } from 'react-router-dom'
import { 
  useOverviewMetrics,
  useNotesData,
  useSalesData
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

  const handleFiltersChange = (filters: unknown) => {
    console.log('Filtros aplicados:', filters)
  }

  const handleCardClick = (cardType: string) => {
    // Navega para página de detalhes baseada no tipo do card
    navigate(`/detalhes/overview/${cardType}`)
  }

  // Queries para buscar dados da API
  const { data: metricsData, isLoading: metricsLoading } = useOverviewMetrics()
  const { data: notesData, isLoading: notesLoading } = useNotesData()
  const { data: salesData, isLoading: salesLoading } = useSalesData()

  // Loading state
  const isLoading = metricsLoading || notesLoading || salesLoading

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

        {/* Tabelas de resumo */}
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

      </div>
    </div>
  )
}
