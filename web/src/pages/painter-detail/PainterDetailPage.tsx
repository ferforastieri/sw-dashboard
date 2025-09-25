import { PageHeader } from '@/components/shared/page-header'
import { PaginatedTable } from '@/components/ui'
import { SkeletonPaginatedTable } from '@/components/loading'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { useParams, useNavigate } from 'react-router-dom'
import { useDetailTableData } from '@/api/detail'
import { painterDetailColumns } from './components'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { usePagination } from '@/hooks/usePagination'

export default function PainterDetailPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const { origin, id } = useParams()
  const navigate = useNavigate()
  const pagination = usePagination({ initialPage: 1, initialPageSize: 10 })

  const { data: tableData, isLoading: tableLoading } = useDetailTableData({
    origin: origin!,
    id: id!,
    page: pagination.page,
    pageSize: pagination.pageSize
  })

  const isLoading = tableLoading
  const columns = painterDetailColumns
  const tableDataArray = tableData?.data || []

  const handleBackClick = () => {
    navigate(-1) 
  }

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

  console.log('🔍 DEBUG - Origin:', origin)
  console.log('🔍 DEBUG - ID:', id)
  console.log('🔍 DEBUG - PageInfo:', pageInfo)

  return (
    <div className="space-y-6">
      <PageHeader
        title={pageInfo.title}
        subtitle={pageInfo.subtitle}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />
      
      <div className="flex items-center space-x-2">
        <button
          onClick={handleBackClick}
          className="flex items-center space-x-2 text-sherwin-blue hover:text-sherwin-blue-dark transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          <span className="text-sm font-medium">Voltar</span>
        </button>
      </div>
      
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
            />
          )}
        </div>
      </div>
    </div>
  )
}