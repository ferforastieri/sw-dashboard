import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { PaginatedTable } from '@/components/ui/paginated-table'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'

export default function PainterDetailPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const { origin, id } = useParams()
  const navigate = useNavigate()

  // Função para gerar colunas dinâmicas baseadas na origem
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

  // Função para gerar dados específicos baseados na origem
  const getTableData = () => {
    switch (origin) {
      case 'overview':
        return [
          {
            id: 1,
            pintor: 'José Edson da Silva',
            regiao: 'SPI',
            cursos: '3',
            aulas: '10',
            acheSeuPintor: 'SIM',
            notas: '15.800',
            vendido: 'R$ 120.203',
            qtdeVendida: '1.500.000',
            resgates: '10',
            resgatado: 'R$ 2.500'
          },
          {
            id: 2,
            pintor: 'Maria Santos Oliveira',
            regiao: 'SPI',
            cursos: '2',
            aulas: '8',
            acheSeuPintor: 'NÃO',
            notas: '12.400',
            vendido: 'R$ 95.600',
            qtdeVendida: '1.200.000',
            resgates: '7',
            resgatado: 'R$ 1.800'
          },
          {
            id: 3,
            pintor: 'Carlos Eduardo Lima',
            regiao: 'SPI',
            cursos: '4',
            aulas: '15',
            acheSeuPintor: 'SIM',
            notas: '18.200',
            vendido: 'R$ 145.300',
            qtdeVendida: '1.800.000',
            resgates: '12',
            resgatado: 'R$ 3.200'
          }
        ]
      case 'prize':
        return [
          {
            id: 1,
            pintor: 'José Edson da Silva',
            resgates: '10',
            resgatado: 'R$ 2.500',
            pontos: '15.800',
            premio: 'Tinta Premium'
          },
          {
            id: 2,
            pintor: 'Maria Santos Oliveira',
            resgates: '7',
            resgatado: 'R$ 1.800',
            pontos: '12.400',
            premio: 'Rolo Profissional'
          },
          {
            id: 3,
            pintor: 'Carlos Eduardo Lima',
            resgates: '12',
            resgatado: 'R$ 3.200',
            pontos: '18.200',
            premio: 'Kit Completo'
          }
        ]
      case 'region':
        return [
          {
            id: 1,
            regiao: 'SPI',
            pintores: '156',
            vendido: 'R$ 120.203',
            qtdeVendida: '1.500.000',
            pontos: '15.800'
          },
          {
            id: 2,
            regiao: 'SPII',
            pintores: '98',
            vendido: 'R$ 95.600',
            qtdeVendida: '1.200.000',
            pontos: '12.400'
          },
          {
            id: 3,
            regiao: 'RJ',
            pintores: '87',
            vendido: 'R$ 145.300',
            qtdeVendida: '1.800.000',
            pontos: '18.200'
          }
        ]
      case 'store':
        return [
          {
            id: 1,
            loja: 'Loja Centro',
            pintores: '156',
            vendido: 'R$ 120.203',
            qtdeVendida: '1.500.000',
            pontos: '15.800'
          },
          {
            id: 2,
            loja: 'Loja Norte',
            pintores: '98',
            vendido: 'R$ 95.600',
            qtdeVendida: '1.200.000',
            pontos: '12.400'
          },
          {
            id: 3,
            loja: 'Loja Sul',
            pintores: '87',
            vendido: 'R$ 145.300',
            qtdeVendida: '1.800.000',
            pontos: '18.200'
          }
        ]
      case 'painter':
        return [
          {
            id: 1,
            pintor: 'José Edson da Silva',
            regiao: 'SPI',
            cursos: '3',
            aulas: '10',
            acheSeuPintor: 'SIM',
            notas: '15.800'
          },
          {
            id: 2,
            pintor: 'Maria Santos Oliveira',
            regiao: 'SPI',
            cursos: '2',
            aulas: '8',
            acheSeuPintor: 'NÃO',
            notas: '12.400'
          },
          {
            id: 3,
            pintor: 'Carlos Eduardo Lima',
            regiao: 'SPI',
            cursos: '4',
            aulas: '15',
            acheSeuPintor: 'SIM',
            notas: '18.200'
          }
        ]
      case 'courses':
        return [
          {
            id: 1,
            pintor: 'José Edson da Silva',
            certificado: 'SIM',
            aulas: '10',
            cursos: '3',
            progresso: '85%',
            notas: '15.800'
          },
          {
            id: 2,
            pintor: 'Maria Santos Oliveira',
            certificado: 'NÃO',
            aulas: '8',
            cursos: '2',
            progresso: '60%',
            notas: '12.400'
          },
          {
            id: 3,
            pintor: 'Carlos Eduardo Lima',
            certificado: 'SIM',
            aulas: '15',
            cursos: '4',
            progresso: '95%',
            notas: '18.200'
          }
        ]
      default:
        return []
    }
  }

  const tableData = getTableData()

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
            columns={getColumns()}
            data={tableData}
            pageSize={10}
            totalItems={tableData.length}
            onRowClick={handleRowClick}
          />
        </div>
      </div>
    </div>
  )
}