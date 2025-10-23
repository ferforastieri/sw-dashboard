import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { 
  MetricCard, 
  RegionalBarChart, 
  PaginatedTable
} from '@/components/ui'
import { 
  SkeletonMetricCard,
  SkeletonRegionalBarChart
} from '@/components/loading'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { columns } from './components'
import { useNavigate } from 'react-router-dom'
import { useRegionMetrics, useRegionCharts, useRegionTableData, useRegionDownload } from '@/api/region'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  CogIcon, 
  TrophyIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline'
import { formatPointsForCard } from '@/utils'
import { useState, useCallback } from 'react'
import { usePagination } from '@/hooks/usePagination'
import { useToast } from '@/contexts/toast-context'
import { useAuth } from '@/hooks/useAuth'

export default function RegionViewPage() {
  useSidebarContext()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { user } = useAuth()
  const { page, pageSize, handlePageChange, handlePageSizeChange } = usePagination()

  type FilterState = {
    region: string
    state: string
    city: string
    coordinator: string
    storeType: string
    store: string
    cluster: string
    startDate: string
    endDate: string
    paintersWithCourse: boolean
    inFindYourPainter: boolean
    sentNote: boolean
    redeemed: boolean
    activityLast90Days: boolean
    blocked: boolean
    idRevenda?: number
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
  }

  const [filters, setFilters] = useState<FilterState>({
    region: '',
    state: '',
    city: '',
    coordinator: '',
    storeType: '',
    store: '',
    cluster: '',
    startDate: '',
    endDate: '',
    paintersWithCourse: false,
    inFindYourPainter: false,
    sentNote: false,
    redeemed: false,
    activityLast90Days: false,
    blocked: false,
    idRevenda: user?.idRevenda,
  })

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters((prev) => {
      return { ...newFilters, sortBy: prev.sortBy, sortOrder: prev.sortOrder };
    });
  }

  const [searchTerm, setSearchTerm] = useState('')

  const { data: metricsData, isLoading: metricsLoading } = useRegionMetrics(filters)
  const { data: chartsData, isLoading: chartsLoading } = useRegionCharts(filters)
  const { data: tableData, isFetching: tableFetching } = useRegionTableData({
    page,
    pageSize,
    search: searchTerm,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
    ...filters
  })

  const downloadMutation = useRegionDownload()

  const handleSearch = useCallback((search: string) => {
    setSearchTerm(search)
    handlePageChange(1)
  }, [handlePageChange])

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
    if (filters.idRevenda) queryParams.set('idRevenda', filters.idRevenda.toString())
    
    const queryString = queryParams.toString()
    navigate(`/detalhes/region/${cardType}${queryString ? `?${queryString}` : ''}`)
  }


  const isMetricsLoading = metricsLoading
  const isChartsLoading = chartsLoading


  const metricCards = metricsData ? [
    {
      title: 'Pintores Cadastrados',
      value: metricsData.registeredPainters.value,
      trend: metricsData.registeredPainters.trend,
      blocked: metricsData.registeredPainters.blocked,
      icon: PlusIcon,
      variant: 'blue' as const,
      clickable: true
    },
    {
      title: 'Pintores Ativos',
      value: metricsData.activePainters.value,
      subtitle: metricsData.activePainters.subtitle,
      blocked: metricsData.activePainters.blocked,
      icon: ChatBubbleLeftRightIcon,
      variant: 'blue' as const,
      clickable: true
    },
    {
      title: 'Pontos Entregues',
      value: formatPointsForCard(metricsData.pointsDelivered.value),
      trend: metricsData.pointsDelivered.trend,
      blocked: metricsData.pointsDelivered.blocked,
      icon: CogIcon,
      variant: 'blue' as const,
      clickable: false
    },
    {
      title: 'Pontos Utilizados',
      value: formatPointsForCard(metricsData.pointsUsed.value),
      trend: metricsData.pointsUsed.trend,
      blocked: metricsData.pointsUsed.blocked,
      icon: TrophyIcon,
      variant: 'blue' as const,
      clickable: false
    },
    {
      title: 'Enviaram Notas',
      value: metricsData.sentNotes.value,
      trend: metricsData.sentNotes.trend,
      blocked: metricsData.sentNotes.blocked,
      icon: PlusIcon,
      variant: 'dark' as const,
      clickable: true
    },
    {
      title: 'Completaram Curso',
      value: metricsData.completedCourses.value,
      trend: metricsData.completedCourses.trend,
      blocked: metricsData.completedCourses.blocked,
      icon: AcademicCapIcon,
      variant: 'dark' as const,
      clickable: true
    },
    {
      title: 'Inscrições no Ache Seu Pintor',
      value: metricsData.inFindYourPainter.value,
      trend: metricsData.inFindYourPainter.trend,
      blocked: metricsData.inFindYourPainter.blocked,
      icon: CogIcon,
      variant: 'dark' as const,
      clickable: true
    },
    {
      title: 'Enviaram Vouchers',
      value: metricsData.sentVouchers.value,
      trend: metricsData.sentVouchers.trend,
      blocked: metricsData.sentVouchers.blocked,
      icon: TrophyIcon,
      variant: 'dark' as const,
      clickable: true
    }
  ] : []


  const chartData = chartsData?.charts || []


  return (
    <div className="space-y-6">
      <PageHeader
        title="Visão por Região"
        subtitle="Análise e acompanhamento por região"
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
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isMetricsLoading ? (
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
              onClick={card.clickable ? () => handleCardClick(card.title.toLowerCase().replace(/\s+/g, '-')) : undefined}
              className={card.clickable ? "cursor-pointer hover:scale-105 transition-transform duration-200" : ""}
            >
              <MetricCard
                title={card.title}
                value={card.value}
                trend={card.trend}
                blocked={card.blocked}
                icon={card.icon}
                variant={card.variant}
              />
            </div>
          ))
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isChartsLoading ? (
          <>
            <SkeletonRegionalBarChart title="Pintores" />
            <SkeletonRegionalBarChart title="R$ Vendido" />
            <SkeletonRegionalBarChart title="Qtde Vendida" />
            <SkeletonRegionalBarChart title="Pontos" />
          </>
        ) : (
          chartData.map((chart, index) => (
            <div key={index} className="h-72">
              <RegionalBarChart
                title={chart.title}
                data={chart.data}
                maxValue={chart.title === 'R$ Vendido' ? 150000 : 25000}
                yAxisLabels={chart.title === 'R$ Vendido' ? ['25k', '20k', '15k', '10k', '5k', '0'] : ['25k', '20k', '15k', '10k', '5k', '0']}
                className="h-full"
              />
            </div>
          ))
        )}
      </div>
      
      <PaginatedTable
        data={tableData?.data || []}
        columns={columns}
        loading={tableFetching && !tableData}
        pageSize={pageSize}
        totalItems={tableData?.totalItems || 0}
        currentPage={page}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        searchable={true}
        searchPlaceholder="Pesquisar regiões..."
        searchTerm={searchTerm}
        onSearch={handleSearch}
        onDownload={handleDownload}
        downloadFileName="regioes"
        isDownloading={downloadMutation.isPending}
        currentSort={filters.sortBy && filters.sortOrder ? { sortBy: filters.sortBy, sortOrder: filters.sortOrder } : undefined}
        onSortChange={(sortBy, sortOrder) => {
          setFilters((prev) => ({ ...prev, sortBy, sortOrder }))
          handlePageChange(1)
        }}
      />
    </div>
  )
}
