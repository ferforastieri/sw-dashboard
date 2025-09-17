import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { 
  MetricCard, 
  BarChart, 
  PaginatedTable
} from '@/components/ui'
import { 
  SkeletonMetricCard,
  SkeletonBarChart,
  SkeletonPaginatedTable
} from '@/components/loading'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { columns } from './components'
import { useNavigate } from 'react-router-dom'
import { useStoreMetrics, useStoreCharts, useStoreTableData } from '@/api/store'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  CogIcon, 
  TrophyIcon
} from '@heroicons/react/24/outline'

export default function StoreViewPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  // Fetch data from APIs
  const { data: metricsData, isLoading: metricsLoading } = useStoreMetrics()
  const { data: chartsData, isLoading: chartsLoading } = useStoreCharts()
  const { data: tableData, isLoading: tableLoading } = useStoreTableData({ page: 1, pageSize: 10 })

  const handleCardClick = (cardType: string) => {
    // Navigate to details page based on card type
    navigate(`/detalhes/store/${cardType}`)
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
    }
  ] : []

  // Prepare chart data from API
  const chartData = chartsData?.charts || []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard > Visão por Lojas"
        subtitle="Análise e acompanhamento por loja/revenda"
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />
      
      <FilterBar />
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 lg:gap-6">
        {/* Left Side - Metric Cards */}
        <div className="xl:col-span-2 grid grid-cols-2 gap-3 lg:gap-4">
          {isLoading ? (
            <>
              <SkeletonMetricCard variant="blue" />
              <SkeletonMetricCard variant="blue" />
              <SkeletonMetricCard variant="blue" />
              <SkeletonMetricCard variant="blue" />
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
                  subtitle={card.subtitle}
                  icon={card.icon}
                  variant={card.variant}
                />
              </div>
            ))
          )}
        </div>
        
        {/* Right Side - Bar Charts */}
        <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {isLoading ? (
            <>
              <SkeletonBarChart title="Pintores" />
              <SkeletonBarChart title="R$ Vendido" />
              <SkeletonBarChart title="Qtde Vendida" />
            </>
          ) : (
            chartData.map((chart, index) => (
              <BarChart
                key={index}
                title={chart.title}
                data={chart.data}
                maxValue={25000}
                colorScheme="blue-green"
              />
            ))
          )}
        </div>
      </div>
      
      {/* Table Section */}
      <div className="space-y-4">
        <div className="overflow-x-auto">
          {isLoading ? (
            <SkeletonPaginatedTable columns={5} rows={5} />
          ) : (
            <PaginatedTable
              columns={columns}
              data={tableData?.data || []}
              pageSize={10}
              totalItems={tableData?.totalItems || 0}
              onRowClick={(row) => handleCardClick(row.id)}
            />
          )}
        </div>
      </div>
    </div>
  )
}
