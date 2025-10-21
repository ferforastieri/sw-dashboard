import { PageHeader } from '@/components/shared/page-header'
import { FilterBar, FilterState as BaseFilterState } from '@/components/shared/filter-bar'
import { 
  MetricCardsGroup,
  TimeSeriesBarChart, 
  BarChart, 
  PaginatedTable
} from '@/components/ui'
import { 
  SkeletonDailyBarChart,
  SkeletonBarChart
} from '@/components/loading'
import { columns } from './components'
import { usePrizeMetrics, usePrizeCharts, usePrizeTableData, usePrizeDownload } from '@/api/prize'
import { useState, useCallback } from 'react'
import { usePagination } from '@/hooks/usePagination'
import { useToast } from '@/contexts/toast-context'
import { useAuth } from '@/hooks/useAuth'
import { 
  GiftIcon, 
  CurrencyDollarIcon, 
  ShoppingBagIcon,
  ChartBarIcon,
  CalculatorIcon
} from '@heroicons/react/24/outline'
import { formatCurrencyForCard, formatInteger } from '@/utils'

interface FilterState extends BaseFilterState {
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export default function PrizeViewPage() {
  const { showToast } = useToast()
  const { user } = useAuth()
  const [filters, setFilters] = useState<FilterState>({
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
  })

  const pagination = usePagination({ initialPage: 1, initialPageSize: 10 })

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters((prev) => {
      return { ...newFilters, sortBy: prev.sortBy, sortOrder: prev.sortOrder };
    });
  }

  const [searchTerm, setSearchTerm] = useState('')

  const { data: metricsData, isLoading: metricsLoading } = usePrizeMetrics(filters)
  const { data: chartsData, isLoading: chartsLoading } = usePrizeCharts(filters)

  const { data: tableData, isFetching: tableFetching } = usePrizeTableData({ 
    page: pagination.page, 
    pageSize: pagination.pageSize,
    search: searchTerm,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
    ...filters
  })

  const downloadMutation = usePrizeDownload()

  const handleSearch = useCallback((search: string) => {
    setSearchTerm(search)
    pagination.handlePageChange(1)
  }, [pagination])

  const handleDownload = () => {
    const downloadParams = { 
      ...filters,
      ...(searchTerm.trim() && { search: searchTerm })
    }
    downloadMutation.mutate(downloadParams, {
      onSuccess: () => {
        showToast('success', 'Download iniciado', 'O arquivo está sendo baixado...')
      },
      onError: () => {
        showToast('error', 'Erro no download', 'Não foi possível baixar o arquivo. Tente novamente.')
      }
    })
  }



  const isMetricsLoading = metricsLoading
  const isChartsLoading = chartsLoading


  const metricCards = metricsData ? [
    {
      title: 'Pintores com Resgate',
      value: formatInteger(metricsData.paintersWithRedemption.value),
      blocked: metricsData.paintersWithRedemption.blocked,
      icon: GiftIcon,
      variant: 'pink' as const
    },
    {
      title: 'Qtde. Produtos Resgatados',
      value: formatInteger(metricsData.productsRedeemed.value),
      blocked: metricsData.productsRedeemed.blocked,
      icon: ShoppingBagIcon,
      variant: 'pink' as const
    },
    {
      title: 'R$ Produtos Resgatados',
      value: formatCurrencyForCard(metricsData.valueRedeemed.value),
      blocked: metricsData.valueRedeemed.blocked,
      icon: CurrencyDollarIcon,
      variant: 'pink' as const
    },
    {
      title: 'R$ Produtos Pontuados',
      value: formatCurrencyForCard(metricsData.valuePoints.value),
      blocked: metricsData.valuePoints.blocked,
      icon: ChartBarIcon,
      variant: 'pink' as const
    },
    {
      title: '% Custo de Resgates',
      value: metricsData.redemptionCost.value,
      blocked: metricsData.redemptionCost.blocked,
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
          activityLast90Days: true,
          blocked: true,
        }}
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-5 lg:gap-6">
        <div className="xl:col-span-2">
          {isChartsLoading ? (
            <SkeletonDailyBarChart title="R$ Resgatado x Mês" />
          ) : (
            <TimeSeriesBarChart
              title="R$ Resgatado x Mês"
              data={monthlyRedemptionData}
              style={{ minHeight: '350px' }}
              showDay={false}
            />
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 xl:col-span-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-2">
          {isChartsLoading ? (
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
                style={{ minHeight: '350px' }}
              />
            ))
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isMetricsLoading ? (
          <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        ) : (
          <MetricCardsGroup
            title=""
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
          <PaginatedTable
            columns={columns}
            data={tableData?.data || []}
            loading={tableFetching && !tableData}
            pageSize={pagination.pageSize}
            totalItems={tableData?.totalItems || 0}
            currentPage={pagination.page}
            onPageChange={pagination.handlePageChange}
            onPageSizeChange={pagination.handlePageSizeChange}
            searchable={true}
            searchPlaceholder="Pesquisar prêmios..."
            searchTerm={searchTerm}
            onSearch={handleSearch}
            onDownload={handleDownload}
            downloadFileName="premios"
          isDownloading={downloadMutation.isPending}
          currentSort={filters.sortBy && filters.sortOrder ? { sortBy: filters.sortBy, sortOrder: filters.sortOrder } : undefined}
          onSortChange={(sortBy, sortOrder) => {
            setFilters((prev) => ({ ...prev, sortBy, sortOrder }));
            pagination.handlePageChange(1);
          }}
          />
        </div>
      </div>
    </div>
  )
}
