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
import { columns } from './components'
import { useNavigate } from 'react-router-dom'
import { useStoreMetrics, useStoreCharts, useStoreTableData, useStoreDownload } from '@/api/store'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  CogIcon, 
  TrophyIcon
} from '@heroicons/react/24/outline'
import { formatPointsForCard } from '@/utils'
import { useState, useCallback } from 'react'
import { usePagination } from '@/hooks/usePagination'
import { useToast } from '@/contexts/toast-context'
import { useAuth } from '@/hooks/useAuth'

export default function StoreViewPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { user } = useAuth()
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
    idRevenda: user?.idRevenda,
  } as any)

  const pagination = usePagination({ initialPage: 1, initialPageSize: 10 })

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters)
  }

  const [searchTerm, setSearchTerm] = useState('')

  console.log('===== StoreViewPage DEBUG =====');
  console.log('user:', user);
  console.log('filters:', filters);
  console.log('filters.idRevenda:', filters.idRevenda);
  
  const { data: metricsData, isLoading: metricsLoading } = useStoreMetrics(filters)
  const { data: chartsData, isLoading: chartsLoading } = useStoreCharts(filters)
  const tableParams = {
    page: pagination.page,
    pageSize: pagination.pageSize,
    search: searchTerm,
    ...filters
  };
  console.log('tableParams sendo enviados:', tableParams);
  const { data: tableData, isLoading: tableLoading } = useStoreTableData(tableParams)
  
  const downloadMutation = useStoreDownload()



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
    if (filters.activityLast30Days) queryParams.set('activityLast30Days', 'true')
    if (filters.idRevenda) queryParams.set('idRevenda', filters.idRevenda.toString())
    
    const queryString = queryParams.toString()
    navigate(`/detalhes/store/${cardType}${queryString ? `?${queryString}` : ''}`)
  }

  const handleSearch = useCallback((search: string) => {
    setSearchTerm(search)
    pagination.handlePageChange(1) // Reset to first page when searching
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




  const isLoading = metricsLoading || chartsLoading || tableLoading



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
      value: formatPointsForCard(metricsData.pointsDelivered.value),
      trend: metricsData.pointsDelivered.trend,
      icon: CogIcon,
      variant: 'blue' as const
    },
    {
      title: 'Pontos utilizados',
      value: formatPointsForCard(metricsData.pointsUsed.value),
      trend: metricsData.pointsUsed.trend,
      icon: TrophyIcon,
      variant: 'blue' as const
    }
  ] : []


  const chartData = chartsData?.charts || []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Visão por Lojas"
        subtitle="Análise e acompanhamento por loja/revenda"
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
        <div className="xl:col-span-2 grid grid-cols-2 gap-3 lg:gap-4 items-stretch">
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
                  style={{ minHeight: '170px' }}
                />
              </div>
            ))
          )}
        </div>
        
        <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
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
                style={{ minHeight: '320px' }}
              />
            ))
          )}
        </div>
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
                  onRowClick={(row) => handleCardClick(row.id.toString())}
                  searchable={true}
                  searchPlaceholder="Pesquisar lojas..."
                  searchTerm={searchTerm}
                  onSearch={handleSearch}
                  onDownload={handleDownload}
                  downloadFileName="lojas"
                  isDownloading={downloadMutation.isPending}
                />
          )}
        </div>
      </div>
    </div>
  )
}
