import { PageHeader } from '@/components/shared/page-header'
import { PaginatedTable } from '@/components/ui'
import { SkeletonPaginatedTable } from '@/components/loading'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { useDetailTableData, useDetailDownload } from '@/api/detail'
import { painterDetailColumns } from './components'
import { usePagination } from '@/hooks/usePagination'
import { useState, useCallback } from 'react'
import { useToast } from '@/contexts/toast-context'
import { useAuth } from '@/hooks/useAuth'

export default function PainterDetailPage() {
  const { sidebarCollapsed } = useSidebarContext()
  const { origin, id } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { user } = useAuth()
  const pagination = usePagination({ initialPage: 1, initialPageSize: 10 })
  const [searchParams] = useSearchParams()

  const handleBackClick = () => {
    navigate(-1)
  }

  const [searchTerm, setSearchTerm] = useState('')

  const filters = {
    region: searchParams.get('region') || '',
    state: searchParams.get('state') || '',
    city: searchParams.get('city') || '',
    coordinator: searchParams.get('coordinator') || '',
    storeType: searchParams.get('storeType') || '',
    store: searchParams.get('store') || '',
    cluster: searchParams.get('cluster') || '',
    startDate: searchParams.get('startDate') || '',
    endDate: searchParams.get('endDate') || '',
    paintersWithCourse: searchParams.get('paintersWithCourse') === 'true',
    inFindYourPainter: searchParams.get('inFindYourPainter') === 'true',
    sentNote: searchParams.get('sentNote') === 'true',
    redeemed: searchParams.get('redeemed') === 'true',
    activityLast30Days: searchParams.get('activityLast30Days') === 'true',
  }

  const { data: tableData, isLoading: tableLoading } = useDetailTableData({
    origin: origin!,
    id: id!,
    page: pagination.page,
    pageSize: pagination.pageSize,
    search: searchTerm,
    idRevenda: user?.idRevenda as number | undefined,
    ...filters
  })

  const downloadMutation = useDetailDownload()

  const handleSearch = useCallback((search: string) => {
    setSearchTerm(search)
    pagination.handlePageChange(1) // Reset to first page when searching
  }, [pagination])

  const handleDownload = () => {
    const downloadParams = { 
      origin: origin!,
      id: id!,
      ...(searchTerm.trim() && { search: searchTerm }),
      idRevenda: user?.idRevenda as number | undefined,
      ...filters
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

  const isLoading = tableLoading
  const columns = painterDetailColumns
  const tableDataArray = tableData?.data || []


  const handleRowClick = (row: any) => {
    console.log('Row clicked:', row)
  }

  const getPageInfo = () => {
    switch (origin) {
      case 'overview':
        return {
          title: 'Detalhes - Visão Geral',
          subtitle: 'Dados detalhados da visão geral'
        }
      case 'prize':
        return {
          title: 'Detalhes - Visão por Prêmios',
          subtitle: 'Dados detalhados dos prêmios'
        }
      case 'region':
        return {
          title: 'Detalhes - Visão por Região',
          subtitle: 'Dados detalhados da região'
        }
      case 'store':
        return {
          title: 'Detalhes - Visão por Loja',
          subtitle: 'Dados detalhados da loja'
        }
      case 'painter':
        return {
          title: 'Detalhes - Ache Seu Pintor',
          subtitle: 'Dados detalhados dos pintores'
        }
      case 'courses':
        return {
          title: 'Detalhes - SW Pro Cursos',
          subtitle: 'Dados detalhados dos cursos'
        }
      default:
        return {
          title: 'Detalhes',
          subtitle: 'Dados detalhados'
        }
    }
  }

  const pageInfo = getPageInfo()


  return (
    <div className="space-y-6">
      <PageHeader
        title={pageInfo.title}
        subtitle={pageInfo.subtitle}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={handleBackClick}
      />
      
      <div className="space-y-4">
        <div className="overflow-x-auto">
          {isLoading ? (
            <SkeletonPaginatedTable columns={5} rows={5} />
          ) : (
            <PaginatedTable
              columns={columns}
              data={tableDataArray}
              pageSize={pagination.pageSize}
              totalItems={tableData?.totalItems || 0}
              currentPage={pagination.page}
              onPageChange={pagination.handlePageChange}
              onPageSizeChange={pagination.handlePageSizeChange}
              onRowClick={handleRowClick}
              searchable={true}
              searchPlaceholder="Pesquisar detalhes..."
              searchTerm={searchTerm}
              onSearch={handleSearch}
              onDownload={handleDownload}
              downloadFileName="detalhes"
              isDownloading={downloadMutation.isPending}
            />
          )}
        </div>
      </div>
    </div>
  )
}