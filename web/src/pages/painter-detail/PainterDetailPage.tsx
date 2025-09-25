import { PageHeader } from '@/components/shared/page-header'
import { PaginatedTable } from '@/components/ui'
import { SkeletonPaginatedTable } from '@/components/loading'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { useParams, useNavigate } from 'react-router-dom'
import { useDetailTableData } from '@/api/detail'
import { painterDetailColumns } from './components'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'

export default function PainterDetailPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const { origin, id } = useParams()
  const navigate = useNavigate()


  const { data: tableData, isLoading: tableLoading } = useDetailTableData({
    origin: origin!,
    id: id!,
    page: 1,
    pageSize: 10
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

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Detalhes`}
        subtitle="Dados detalhados"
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
              pageSize={10}
              totalItems={tableData?.totalItems || tableDataArray.length}
              onRowClick={handleRowClick}
            />
          )}
        </div>
      </div>
    </div>
  )
}