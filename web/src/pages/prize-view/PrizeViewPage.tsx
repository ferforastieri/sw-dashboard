import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { 
  MetricCardsGroup,
  DailyBarChart, 
  BarChart, 
  PaginatedTable
} from '@/components/ui'
import { 
  SkeletonDailyBarChart,
  SkeletonBarChart,
  SkeletonPaginatedTable
} from '@/components/loading'
import { columns } from './components'
import { usePrizeMetrics, usePrizeCharts, usePrizeTableData } from '@/api/prize'
import { useState } from 'react'
import { usePagination } from '@/hooks/usePagination'
import { 
  GiftIcon, 
  CurrencyDollarIcon, 
  ShoppingBagIcon,
  ChartBarIcon,
  CalculatorIcon
} from '@heroicons/react/24/outline'
import { formatCurrencyForCard } from '@/utils'

export default function PrizeViewPage() {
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

  const pagination = usePagination({ initialPage: 1, initialPageSize: 10 })

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters)
  }

  const { data: metricsData, isLoading: metricsLoading } = usePrizeMetrics(filters)
  const { data: chartsData, isLoading: chartsLoading } = usePrizeCharts(filters)
  const { data: tableData, isLoading: tableLoading } = usePrizeTableData({ 
    page: pagination.page, 
    pageSize: pagination.pageSize,
    ...filters
  })



  const isLoading = metricsLoading || chartsLoading || tableLoading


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
      value: formatCurrencyForCard(metricsData.valueRedeemed.value),
      icon: CurrencyDollarIcon,
      variant: 'pink' as const
    },
    {
      title: 'R$ Produtos Pontuados',
      value: formatCurrencyForCard(metricsData.valuePoints.value),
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
        title="Visão por Prêmios"
        subtitle="Análise e acompanhamento de resgates e prêmios"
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

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 lg:gap-6">
        <div className="xl:col-span-2">
          {isLoading ? (
            <SkeletonDailyBarChart title="R$ Resgatado x Mês" />
          ) : (
            <DailyBarChart
              title="R$ Resgatado x Mês"
              data={monthlyRedemptionData}
            />
          )}
        </div>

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
                colorScheme="pink-blue"
              />
            ))
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isLoading ? (
          <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        ) : (
          <MetricCardsGroup
            title="Métricas de Prêmios"
            variant="pink"
            data={metricCards.map(card => ({
              label: card.title,
              value: card.value,
              icon: card.icon
            }))}
          />
        )}
      </div>

      <div className="space-y-4">
        <div className="overflow-x-auto">
          {tableLoading ? (
            <SkeletonPaginatedTable columns={5} rows={5} />
          ) : (
            <PaginatedTable
              columns={columns}
              data={tableData?.data || []}
              pageSize={pagination.pageSize}
              totalItems={tableData?.totalItems || 0}
              currentPage={pagination.page}
              onPageChange={pagination.handlePageChange}
              onPageSizeChange={pagination.handlePageSizeChange}
            />
          )}
        </div>
      </div>
    </div>
  )
}
