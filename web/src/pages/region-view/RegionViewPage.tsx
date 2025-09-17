import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { MetricCard } from '@/components/ui/metric-card'
import { RegionalBarChart } from '@/components/ui/regional-bar-chart'
import { PaginatedTable } from '@/components/ui/paginated-table'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { columns } from './components'
import { useNavigate } from 'react-router-dom'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  CogIcon, 
  TrophyIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline'

export default function RegionViewPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  const handleCardClick = (cardType: string) => {
    // Navega para página de detalhes baseada no tipo do card
    navigate(`/detalhes/region/${cardType}`)
  }

  // Mock data for metric cards
  const metricCards = [
    {
      title: 'Pintores Cadastrados',
      value: '52,2 mil',
      trend: { value: 1.0, label: 'mil', isPositive: true },
      icon: PlusIcon,
      variant: 'blue' as const
    },
    {
      title: 'Pintores Ativos',
      value: '31,6 mil',
      subtitle: '20,6 mil Inativos',
      icon: ChatBubbleLeftRightIcon,
      variant: 'blue' as const
    },
    {
      title: 'Pontos Entregues',
      value: '215,7 mil',
      trend: { value: 1.0, label: 'mil', isPositive: true },
      icon: CogIcon,
      variant: 'blue' as const
    },
    {
      title: 'Pontos utilizados',
      value: '215,7 mil',
      trend: { value: 1.0, label: 'mil', isPositive: true },
      icon: TrophyIcon,
      variant: 'blue' as const
    },
    {
      title: 'Enviaram Notas',
      value: '7,2 mil',
      trend: { value: 1.0, label: 'mil', isPositive: true },
      icon: PlusIcon,
      variant: 'dark' as const
    },
    {
      title: 'Completaram Curso',
      value: '3,6 mil',
      trend: { value: 1.0, label: 'mil', isPositive: true },
      icon: AcademicCapIcon,
      variant: 'dark' as const
    },
    {
      title: 'No Ache Seu Pintor',
      value: '2,7 mil',
      trend: { value: 1.0, label: 'mil', isPositive: true },
      icon: CogIcon,
      variant: 'dark' as const
    },
    {
      title: 'Enviaram Vouchers',
      value: '1,2 mil',
      trend: { value: 1.0, label: 'mil', isPositive: true },
      icon: TrophyIcon,
      variant: 'dark' as const
    }
  ]

  // Mock data for regional bar charts
  const chartData = [
    {
      title: 'Pintores Cadastrados',
      data: [
        { label: 'SE', value: 15000 },
        { label: 'SP', value: 25000 },
        { label: 'NE', value: 12000 },
        { label: 'SUL', value: 18000 }
      ]
    },
    {
      title: 'Aulas Assistidas',
      data: [
        { label: 'SE', value: 12000 },
        { label: 'SP', value: 20000 },
        { label: 'NE', value: 10000 },
        { label: 'SUL', value: 15000 }
      ]
    },
    {
      title: 'Cursos Concluídos',
      data: [
        { label: 'SE', value: 8000 },
        { label: 'SP', value: 15000 },
        { label: 'NE', value: 6000 },
        { label: 'SUL', value: 10000 }
      ]
    },
    {
      title: 'Ache seu Pintor',
      data: [
        { label: 'SE', value: 5000 },
        { label: 'SP', value: 8000 },
        { label: 'NE', value: 4000 },
        { label: 'SUL', value: 6000 }
      ]
    },
    {
      title: 'Notas Enviadas',
      data: [
        { label: 'SE', value: 3000 },
        { label: 'SP', value: 5000 },
        { label: 'NE', value: 2500 },
        { label: 'SUL', value: 3500 }
      ]
    },
    {
      title: 'R$ Vendido',
      data: [
        { label: 'SE', value: 80000 },
        { label: 'SP', value: 120000 },
        { label: 'NE', value: 60000 },
        { label: 'SUL', value: 90000 }
      ]
    },
    {
      title: 'Pontos Entregues',
      data: [
        { label: 'SE', value: 10000 },
        { label: 'SP', value: 18000 },
        { label: 'NE', value: 8000 },
        { label: 'SUL', value: 12000 }
      ]
    },
    {
      title: 'Pontos Resgatados',
      data: [
        { label: 'SE', value: 6000 },
        { label: 'SP', value: 10000 },
        { label: 'NE', value: 5000 },
        { label: 'SUL', value: 7000 }
      ]
    }
  ]

  // Mock data for table
  const tableData = [
    {
      id: 1,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    },
    {
      id: 2,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    },
    {
      id: 3,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    },
    {
      id: 4,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    },
    {
      id: 5,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    },
    {
      id: 6,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    },
    {
      id: 7,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    },
    {
      id: 8,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    },
    {
      id: 9,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    },
    {
      id: 10,
      regiao: 'SPI',
      cadastrados: '1.000',
      cursos: '800',
      aulas: '700',
      acheSeuPintor: '800',
      notas: '15.800',
      vendido: 'R$ 120.203',
      qtdeVendida: '1.500.000',
      resgataram: '158',
      resgatado: 'R$ 2.500'
    }
  ]


  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard > Visão por Região"
        subtitle="Análise e acompanhamento por região"
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />
      
      <FilterBar />
      
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((card, index) => (
          <div
            key={index}
            onClick={() => handleCardClick(card.title.toLowerCase().replace(/\s+/g, '-'))}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title={card.title}
              value={card.value}
              trend={card.trend}
              icon={card.icon}
              variant={card.variant}
            />
          </div>
        ))}
      </div>
      
      {/* Regional Bar Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {chartData.map((chart, index) => (
          <RegionalBarChart
            key={index}
            title={chart.title}
            data={chart.data}
            maxValue={chart.title === 'R$ Vendido' ? 150000 : 25000}
            yAxisLabels={chart.title === 'R$ Vendido' ? ['25k', '20k', '15k', '10k', '5k', '0'] : ['25k', '20k', '15k', '10k', '5k', '0']}
          />
        ))}
      </div>
      
      {/* Paginated Data Table */}
      <PaginatedTable
        data={tableData}
        columns={columns}
        pageSize={10}
        totalItems={42}
        currentPage={1}
        onPageChange={() => {}}
        onPageSizeChange={() => {}}
      />
    </div>
  )
}
