import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { 
  MetricCard, 
  DailyBarChart, 
  BarChart, 
  PaginatedTable
} from '@/components/ui'
import { 
  SkeletonMetricCard,
  SkeletonDailyBarChart,
  SkeletonBarChart,
  SkeletonPaginatedTable
} from '@/components/loading'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { columns } from './components'
import { useNavigate } from 'react-router-dom'
import { usePrizeMetrics, usePrizeCharts, usePrizeTableData } from '@/api/prize'
import { 
  GiftIcon, 
  CurrencyDollarIcon, 
  ShoppingBagIcon,
  ChartBarIcon,
  CalculatorIcon
} from '@heroicons/react/24/outline'

export default function PrizeViewPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  // Fetch data from APIs
  const { data: metricsData, isLoading: metricsLoading } = usePrizeMetrics()
  const { data: chartsData, isLoading: chartsLoading } = usePrizeCharts()
  const { data: tableData, isLoading: tableLoading } = usePrizeTableData({ page: 1, pageSize: 10 })

  const handleCardClick = (cardType: string) => {
    // Navigate to details page based on card type
    navigate(`/detalhes/prize/${cardType}`)
  }

  // Loading state
  const isLoading = metricsLoading || chartsLoading || tableLoading

  // Prepare metric cards from API data
  const metricCards = metricsData ? [
    {
      title: 'Pintores com Resgate',
      value: metricsData.paintersWithRedemption.value,
      icon: GiftIcon,
      variant: 'pink' as const
    },
    {
      title: 'Qtde. Produtos Resgatados',
      value: metricsData.productsRedeemed.value,
      icon: ShoppingBagIcon,
      variant: 'pink' as const
    },
    {
      title: 'R$ Produtos Resgatados',
      value: metricsData.valueRedeemed.value,
      icon: CurrencyDollarIcon,
      variant: 'pink' as const
    },
    {
      title: 'R$ Produtos Pontuados',
      value: metricsData.valuePoints.value,
      icon: ChartBarIcon,
      variant: 'pink' as const
    },
    {
      title: '% Custo de Resgates',
      value: metricsData.redemptionCost.value,
      icon: CalculatorIcon,
      variant: 'pink' as const
    }
  ] : []

  // Prepare chart data from API
  const monthlyRedemptionData = chartsData?.monthlyRedemption || []
  const comparisonCharts = chartsData ? [
    {
      title: 'Pintores c/ Resgate',
      data: chartsData.comparison.paintersWithRedemption
    },
    {
      title: 'Qtde. Resgatado',
      data: chartsData.comparison.quantityRedeemed
    },
    {
      title: 'R$. Resgatado',
      data: chartsData.comparison.valueRedeemed
    }
  ] : []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard > Visão por Prêmios"
        subtitle="Análise e acompanhamento de resgates e prêmios"
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />

      <FilterBar />

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 lg:gap-6">
        {/* Main Bar Chart */}
        <div className="xl:col-span-2">
          {isLoading ? (
            <SkeletonDailyBarChart title="R$ Resgatado x Mês" />
          ) : (
            <DailyBarChart
              title="R$ Resgatado x Mês"
              data={monthlyRedemptionData}
              maxValue={200}
            />
          )}
        </div>

        {/* Comparison Charts */}
        <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-2">
          {isLoading ? (
            <>
              <SkeletonBarChart title="Pintores c/ Resgate" />
              <SkeletonBarChart title="Qtde. Resgatado" />
              <SkeletonBarChart title="R$. Resgatado" />
            </>
          ) : (
            comparisonCharts.map((chart, index) => (
              <BarChart
                key={index}
                title={chart.title}
                data={chart.data}
                maxValue={25000}
                colorScheme="pink-blue"
              />
            ))
          )}
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
        {isLoading ? (
          <>
            <SkeletonMetricCard variant="pink" />
            <SkeletonMetricCard variant="pink" />
            <SkeletonMetricCard variant="pink" />
            <SkeletonMetricCard variant="pink" />
            <SkeletonMetricCard variant="pink" />
          </>
        ) : (
          metricCards.map((card, index) => {
            // Cards rosa (pink) não são clicáveis
            const isClickable = card.variant !== 'pink'
            
            return (
              <div
                key={index}
                onClick={isClickable ? () => handleCardClick(card.title.toLowerCase().replace(/\s+/g, '-')) : undefined}
                className={isClickable ? "cursor-pointer hover:scale-105 transition-transform duration-200" : ""}
              >
                <MetricCard
                  title={card.title}
                  value={card.value}
                  icon={card.icon}
                  variant={card.variant}
                />
              </div>
            )
          })
        )}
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
            />
          )}
        </div>
      </div>
    </div>
  )
}
