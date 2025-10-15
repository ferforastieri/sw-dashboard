import { FilterBar } from '@/components/shared/filter-bar'
import { PageHeader } from '@/components/shared/page-header'
import { 
  MetricCard, 
  StatsGrid, 
  BarChart,
  DonutChart,
  MetricCardsGroup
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
import { useAuth } from '@/hooks/useAuth'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  Cog6ToothIcon, 
  TrophyIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'
import { formatPointsForCard, formatInteger } from '@/utils'

export function OverviewPage() {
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
  } as any)

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters)
  }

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
    navigate(`/detalhes/overview/${cardType}${queryString ? `?${queryString}` : ''}`)
  }

  const { data: metricsData, isLoading: metricsLoading } = useOverviewMetrics(filters)
  const { data: notesData, isLoading: notesLoading } = useNotesData(filters)
  const { data: salesData, isLoading: salesLoading } = useSalesData(filters)
  const { data: chartsData, isLoading: chartsLoading } = useOverviewCharts(filters)

  // Carregamento progressivo - não aguarda todos os endpoints
  const isMetricsLoading = metricsLoading
  const isNotesLoading = notesLoading
  const isSalesLoading = salesLoading
  const isChartsLoading = chartsLoading

  return (
    <div className="space-y-6">
      <PageHeader
        title="Visão Geral"
        subtitle="Dashboard principal com métricas e indicadores gerais"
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
                onClick={() => handleCardClick('pintores')}
                className="transition-transform duration-200 cursor-pointer hover:scale-105"
              >
                <MetricCard
                  title={metricsData?.painters.registered.title || "Pintores Cadastrados"}
                  value={metricsData?.painters.registered.value || "0"}
                  trend={metricsData?.painters.registered.trend}
                  blocked={metricsData?.painters.registered.blocked}
                  icon={PlusIcon}
                  variant="blue-light"
                />
              </div>
              <div
                onClick={() => handleCardClick('pintores-ativos')}
                className="transition-transform duration-200 cursor-pointer hover:scale-105"
              >
                <MetricCard
                  title={metricsData?.painters.active.title || "Pintores Ativos"}
                  value={metricsData?.painters.active.value || "0"}
                  trend={metricsData?.painters.active.trend}
                  blocked={metricsData?.painters.active.blocked}
                  icon={ChatBubbleLeftRightIcon}
                  variant="blue-light"
                />
              </div>
              <div
                onClick={() => handleCardClick('pontos-entregues')}
                className="transition-transform duration-200 cursor-pointer hover:scale-105"
              >
                <MetricCard
                  title={metricsData?.points.delivered.title || "Pontos Entregues"}
                  value={formatPointsForCard(metricsData?.points.delivered.value) || "0 pts"}
                  trend={metricsData?.points.delivered.trend}
                  blocked={metricsData?.points.delivered.blocked}
                  icon={Cog6ToothIcon}
                  variant="blue"
                />
              </div>
              <div
                onClick={() => handleCardClick('pontos-utilizados')}
                className="transition-transform duration-200 cursor-pointer hover:scale-105"
              >
                <MetricCard
                  title={metricsData?.points.used.title || "Pontos utilizados"}
                  value={formatPointsForCard(metricsData?.points.used.value) || "0 pts"}
                  trend={metricsData?.points.used.trend}
                  blocked={metricsData?.points.used.blocked}
                  icon={TrophyIcon}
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
              <div
                onClick={() => handleCardClick('notas')}
                className="transition-transform duration-200 cursor-pointer hover:scale-105"
              >
                <MetricCard
                  title={metricsData?.activities.notes.title || "Enviaram Notas"}
                  value={metricsData?.activities.notes.value || "0"}
                  trend={metricsData?.activities.notes.trend}
                  blocked={metricsData?.activities.notes.blocked}
                  icon={PlusIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('cursos')}
                className="transition-transform duration-200 cursor-pointer hover:scale-105"
              >
                <MetricCard
                  title={metricsData?.activities.courses.title || "Completaram Curso"}
                  value={metricsData?.activities.courses.value || "0"}
                  trend={metricsData?.activities.courses.trend}
                  blocked={metricsData?.activities.courses.blocked}
                  icon={DocumentTextIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('ache-seu-pintor')}
                className="transition-transform duration-200 cursor-pointer hover:scale-105"
              >
                <MetricCard
                  title={metricsData?.activities.findYourPainter.title || "No Ache Seu Pintor"}
                  value={metricsData?.activities.findYourPainter.value || "0"}
                  trend={metricsData?.activities.findYourPainter.trend}
                  blocked={metricsData?.activities.findYourPainter.blocked}
                  icon={Cog6ToothIcon}
                  variant="dark"
                />
              </div>
              <div
                onClick={() => handleCardClick('vouchers')}
                className="transition-transform duration-200 cursor-pointer hover:scale-105"
              >
                <MetricCard
                  title={metricsData?.activities.vouchers.title || "Enviaram Vouchers"}
                  value={metricsData?.activities.vouchers.value || "0"}
                  trend={metricsData?.activities.vouchers.trend}
                  blocked={metricsData?.activities.vouchers.blocked}
                  icon={TrophyIcon}
                  variant="dark"
                />
              </div>
            </>
          )}
        </StatsGrid>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {isNotesLoading || isSalesLoading ? (
            <>
              <SkeletonSummaryTable title="Notas Enviadas x Vendas" variant="blue" />
              <SkeletonSummaryTable title="Produtos Resgatados" variant="pink" />
            </>
          ) : (
            <>
              <MetricCardsGroup
                title="Notas Enviadas x Vendas"
                variant="blue"
                centered={true}
                data={notesData?.data?.map(item => [
                  {
                    label: 'Notas Enviadas',
                    value: formatInteger(item.notesCount)
                  },
                  {
                    label: 'Qtde. Produtos Vendidos',
                    value: formatInteger(item.productsSold)
                  },
                  {
                    label: 'R$ Produtos Pontuados',
                    value: `R$ ${parseFloat(item.pointsValue).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                  }
                ]).flat() || []}
              />
              <MetricCardsGroup
                title="Produtos Resgatados"
                variant="pink"
                centered={true}
                data={salesData?.data?.map(item => [
                  {
                    label: 'Pintores com resgate',
                    value: formatInteger(item.paintersWithRedemption)
                  },
                  {
                    label: 'Qtde. Produtos Resgatados',
                    value: formatInteger(item.productsRedeemed)
                  },
                  {
                    label: 'R$ Produtos Resgatados',
                    value: `R$ ${parseFloat(item.totalRedeemedValue).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                  }
                ]).flat() || []}
              />
            </>
          )}
        </div>


        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Comparação de Períodos
          </h2>
          

          <div className="grid grid-cols-1 gap-6 lg:flex lg:flex-wrap">
            {chartsData?.barCharts?.map((chart, index) => (
              <div key={index} className="w-full lg:flex-1 lg:min-w-0">
                <BarChart
                  title={chart.title}
                  data={{
                    label: chart.title,
                    previousPeriod: chart.data.previousPeriod,
                    selectedPeriod: chart.data.selectedPeriod
                  }}
                  colorScheme={index < 3 ? 'blue-green' : 'pink-blue'}
                  style={{ minHeight: '350px' }}
                />
              </div>
            ))}
          </div>


          {/* Temporariamente comentado */}
          {/* <div className="grid grid-cols-1 gap-6 lg:flex lg:flex-wrap">
            {chartsData?.donutCharts?.map((chart, index) => (
              <div key={index} className="w-full lg:flex-1 lg:min-w-0">
                <DonutChart
                  title={chart.title}
                  data={chart.data.map(item => ({
                    ...item,
                    percentage: parseFloat(item.percentage)
                  }))}
                  showMagnifier={index === 2}
                />
              </div>
            ))}
          </div> */}
        </div>

      </div>
    </div>
  )
}
