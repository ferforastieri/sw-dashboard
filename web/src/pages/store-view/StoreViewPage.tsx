import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { MetricCard } from '@/components/ui/metric-card'
import { BarChart } from '@/components/ui/bar-chart'
import { PaginatedTable } from '@/components/ui/paginated-table'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { columns } from './components'
import { useNavigate } from 'react-router-dom'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  CogIcon, 
  TrophyIcon
} from '@heroicons/react/24/outline'

export default function StoreViewPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  const handleCardClick = (cardType: string) => {
    // Navega para página de detalhes baseada no tipo do card
    navigate(`/detalhes/store/${cardType}`)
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
    }
  ]

  // Mock data for bar charts
  const chartData = [
    {
      title: 'Notas Enviadas',
      data: {
        label: 'Notas Enviadas',
        previousPeriod: 12000,
        selectedPeriod: 15000
      }
    },
    {
      title: 'Qtde. Vendido',
      data: {
        label: 'Qtde. Vendido',
        previousPeriod: 12000,
        selectedPeriod: 15000
      }
    },
    {
      title: 'R$ Vendido',
      data: {
        label: 'R$ Vendido',
        previousPeriod: 12000,
        selectedPeriod: 15000
      }
    }
  ]

  // Mock data for table
  const tableData = [
    {
      id: 1,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    },
    {
      id: 2,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    },
    {
      id: 3,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    },
    {
      id: 4,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    },
    {
      id: 5,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    },
    {
      id: 6,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    },
    {
      id: 7,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    },
    {
      id: 8,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    },
    {
      id: 9,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    },
    {
      id: 10,
      loja: 'Sherwin-Williams - ANANINDEUA GUANABARA',
      cnpj: '60872306012680',
      regiao: 'SPI',
      pintoresClube: '700',
      enviouNf: '800',
      enviouVoucher: '500',
      acheSeuPintor: '158',
      swProCursos: '158'
    }
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard > Visão por Lojas"
        subtitle="Análise e acompanhamento por loja/revenda"
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />
      
      <FilterBar />
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 lg:gap-6">
        {/* Left Side - Metric Cards */}
        <div className="xl:col-span-2 grid grid-cols-2 gap-3 lg:gap-4">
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
                subtitle={card.subtitle}
                icon={card.icon}
                variant={card.variant}
              />
            </div>
          ))}
        </div>
        
        {/* Right Side - Bar Charts */}
        <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {chartData.map((chart, index) => (
            <BarChart
              key={index}
              title={chart.title}
              data={chart.data}
              maxValue={25000}
              colorScheme="blue-green"
            />
          ))}
        </div>
      </div>
      
      {/* Table Section */}
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <PaginatedTable
            columns={columns}
            data={tableData}
            pageSize={10}
            totalItems={42}
            onRowClick={(row) => handleCardClick(row.id)}
          />
        </div>
      </div>
    </div>
  )
}
