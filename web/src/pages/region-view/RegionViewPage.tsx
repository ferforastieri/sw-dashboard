import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { 
  MetricCard, 
  RegionalBarChart, 
  PaginatedTable
} from '@/components/ui'
import { 
  SkeletonMetricCard,
  SkeletonRegionalBarChart,
  SkeletonPaginatedTable
} from '@/components/loading'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { columns } from './components'
import { useNavigate } from 'react-router-dom'
import { useRegionMetrics, useRegionCharts, useRegionTableData } from '@/api/region'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  CogIcon, 
  TrophyIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline'

export default function RegionViewPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  // Fetch data from APIs
  const { data: metricsData, isLoading: metricsLoading } = useRegionMetrics()
  const { data: chartsData, isLoading: chartsLoading } = useRegionCharts()
  const { data: tableData, isLoading: tableLoading } = useRegionTableData({ page: 1, pageSize: 10 })

  const handleCardClick = (cardType: string) => {
    // Navigate to details page based on card type
    navigate(`/detalhes/region/${cardType}`)
  }

  // Loading state
  const isLoading = metricsLoading || chartsLoading || tableLoading

  // Prepare metric cards from API data
  const metricCards = metricsData ? [
    {
      title: 'Pintores Cadastrados',
      value: metricsData.registeredPainters.value,
      trend: metricsData.registeredPainters.trend,
      icon: PlusIcon,
      variant: 'blue' as const
    },
    {
      title: 'Pintores Ativos',
      value: metricsData.activePainters.value,
      subtitle: metricsData.activePainters.subtitle,
      icon: ChatBubbleLeftRightIcon,
      variant: 'blue' as const
    },
    {
      title: 'Pontos Entregues',
      value: metricsData.pointsDelivered.value,
      trend: metricsData.pointsDelivered.trend,
      icon: CogIcon,
      variant: 'blue' as const
    },
    {
      title: 'Pontos utilizados',
      value: metricsData.pointsUsed.value,
      trend: metricsData.pointsUsed.trend,
      icon: TrophyIcon,
      variant: 'blue' as const
    },
    {
      title: 'Enviaram Notas',
      value: metricsData.sentNotes.value,
      trend: metricsData.sentNotes.trend,
      icon: PlusIcon,
      variant: 'dark' as const
    },
    {
      title: 'Completaram Curso',
      value: metricsData.completedCourses.value,
      trend: metricsData.completedCourses.trend,
      icon: AcademicCapIcon,
      variant: 'dark' as const
    },
    {
      title: 'No Ache Seu Pintor',
      value: metricsData.inFindYourPainter.value,
      trend: metricsData.inFindYourPainter.trend,
      icon: CogIcon,
      variant: 'dark' as const
    },
    {
      title: 'Enviaram Vouchers',
      value: metricsData.sentVouchers.value,
      trend: metricsData.sentVouchers.trend,
      icon: TrophyIcon,
      variant: 'dark' as const
    }
  ] : []

  // Prepare chart data from API
  const chartData = chartsData?.charts || []


  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard > Visão por Região"
        subtitle="Análise e acompanhamento por região"
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />
      
      <FilterBar />
      
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading ? (
          <>
            <SkeletonMetricCard variant="blue" />
            <SkeletonMetricCard variant="blue" />
            <SkeletonMetricCard variant="blue" />
            <SkeletonMetricCard variant="blue" />
            <SkeletonMetricCard variant="dark" />
            <SkeletonMetricCard variant="dark" />
            <SkeletonMetricCard variant="dark" />
            <SkeletonMetricCard variant="dark" />
          </>
        ) : (
          metricCards.map((card, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(card.title.toLowerCase().replace(/\s+/g, '-'))}
              className="cursor-pointer hover:scale-105 transition-transform duration-200"
            >
              <MetricCard
                title={card.title}
                value={card.value}
                trend={card.trend}
                icon={card.icon}
                variant={card.variant}
              />
            </div>
          ))
        )}
      </div>
      
      {/* Regional Bar Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading ? (
          <>
            <SkeletonRegionalBarChart title="Pintores" />
            <SkeletonRegionalBarChart title="R$ Vendido" />
            <SkeletonRegionalBarChart title="Qtde Vendida" />
            <SkeletonRegionalBarChart title="Pontos" />
          </>
        ) : (
          chartData.map((chart, index) => (
            <RegionalBarChart
              key={index}
              title={chart.title}
              data={chart.data}
              maxValue={chart.title === 'R$ Vendido' ? 150000 : 25000}
              yAxisLabels={chart.title === 'R$ Vendido' ? ['25k', '20k', '15k', '10k', '5k', '0'] : ['25k', '20k', '15k', '10k', '5k', '0']}
            />
          ))
        )}
      </div>
      
      {/* Paginated Data Table */}
      {isLoading ? (
        <SkeletonPaginatedTable columns={5} rows={5} />
      ) : (
        <PaginatedTable
          data={tableData?.data || []}
          columns={columns}
          pageSize={10}
          totalItems={tableData?.totalItems || 0}
          currentPage={1}
          onPageChange={() => {}}
          onPageSizeChange={() => {}}
        />
      )}
    </div>
  )
}
