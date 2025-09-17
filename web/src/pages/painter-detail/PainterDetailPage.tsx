import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { PaginatedTable } from '@/components/ui/paginated-table'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { useParams, useNavigate } from 'react-router-dom'
import { useDetailTableData, useDetailColumns } from '@/api/detail'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'

export default function PainterDetailPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const { origin, id } = useParams()
  const navigate = useNavigate()

  // Fetch data from APIs
  const { data: tableData, isLoading: tableLoading } = useDetailTableData({
    origin: origin!,
    id: id!,
    page: 1,
    pageSize: 10
  })

  const { data: columnsData, isLoading: columnsLoading } = useDetailColumns(origin!)

  // Função para gerar colunas dinâmicas baseadas na origem (fallback)
  const getColumns = () => {
    switch (origin) {
      case 'overview':
        return [
          { key: 'pintor', title: 'Pintor' },
          { key: 'regiao', title: 'Região' },
          { key: 'cursos', title: 'Cursos' },
          { key: 'aulas', title: 'Aulas' },
          { key: 'acheSeuPintor', title: 'Ache seu Pintor' },
          { key: 'notas', title: 'Notas' },
          { key: 'vendido', title: 'R$ Vendido' },
          { key: 'qtdeVendida', title: 'Qtde Vendida' },
          { key: 'resgates', title: 'Resgates' },
          { key: 'resgatado', title: 'R$ Resgatado' }
        ]
      case 'prize':
        return [
          { key: 'pintor', title: 'Pintor' },
          { key: 'resgates', title: 'Resgates' },
          { key: 'resgatado', title: 'R$ Resgatado' },
          { key: 'pontos', title: 'Pontos' },
          { key: 'premio', title: 'Prêmio' }
        ]
      case 'region':
        return [
          { key: 'regiao', title: 'Região' },
          { key: 'pintores', title: 'Pintores' },
          { key: 'vendido', title: 'R$ Vendido' },
          { key: 'qtdeVendida', title: 'Qtde Vendida' },
          { key: 'pontos', title: 'Pontos' }
        ]
      case 'store':
        return [
          { key: 'loja', title: 'Loja' },
          { key: 'pintores', title: 'Pintores' },
          { key: 'vendido', title: 'R$ Vendido' },
          { key: 'qtdeVendida', title: 'Qtde Vendida' },
          { key: 'pontos', title: 'Pontos' }
        ]
      case 'painter':
        return [
          { key: 'pintor', title: 'Pintor' },
          { key: 'regiao', title: 'Região' },
          { key: 'cursos', title: 'Cursos' },
          { key: 'aulas', title: 'Aulas' },
          { key: 'acheSeuPintor', title: 'Ache seu Pintor' },
          { key: 'notas', title: 'Notas' }
        ]
      case 'courses':
        return [
          { key: 'pintor', title: 'Pintor' },
          { key: 'certificado', title: 'Certificado' },
          { key: 'aulas', title: 'Aulas' },
          { key: 'cursos', title: 'Cursos' },
          { key: 'progresso', title: 'Progresso' },
          { key: 'notas', title: 'Notas' }
        ]
      default:
        return []
    }
  }

  // Loading state
  if (tableLoading || columnsLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          title={`Dashboard > Detalhes`}
          subtitle="Dados detalhados"
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={toggleSidebar}
        />
        <div className="flex items-center justify-center h-64">
          <div className="text-lg text-gray-600">Carregando dados...</div>
        </div>
      </div>
    )
  }

  // Use API data or fallback to mock data
  const columns = columnsData?.columns || getColumns()
  const tableDataArray = tableData?.data || []

  const handleBackClick = () => {
    navigate(-1) // Volta para a página anterior
  }

  const handleRowClick = (row: any) => {
    console.log('Row clicked:', row)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Dashboard > Detalhes`}
        subtitle="Dados detalhados"
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />
      
      {/* Back Button */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handleBackClick}
          className="flex items-center space-x-2 text-sherwin-blue hover:text-sherwin-blue-dark transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          <span className="text-sm font-medium">Voltar</span>
        </button>
      </div>
      
      <FilterBar />
      
      {/* Table Section */}
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <PaginatedTable
            columns={columns}
            data={tableDataArray}
            pageSize={10}
            totalItems={tableData?.totalItems || tableDataArray.length}
            onRowClick={handleRowClick}
          />
        </div>
      </div>
    </div>
  )
}