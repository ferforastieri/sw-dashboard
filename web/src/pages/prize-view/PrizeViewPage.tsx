import { PageHeader } from '@/components/shared/page-header'
import { FilterBar } from '@/components/shared/filter-bar'
import { MetricCard } from '@/components/ui/metric-card'
import { DailyBarChart } from '@/components/ui/daily-bar-chart'
import { BarChart } from '@/components/ui/bar-chart'
import { PaginatedTable } from '@/components/ui/paginated-table'
import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { columns } from './components'
import { useNavigate } from 'react-router-dom'
import { 
  GiftIcon, 
  CurrencyDollarIcon, 
  ShoppingBagIcon,
  ChartBarIcon,
  CalculatorIcon
} from '@heroicons/react/24/outline'

export default function PrizeViewPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  const handleCardClick = (cardType: string) => {
    // Navega para página de detalhes baseada no tipo do card
    navigate(`/detalhes/prize/${cardType}`)
  }

  // Mock data for metric cards
  const metricCards = [
    {
      title: 'Pintores com Resgate',
      value: '8.900',
      icon: GiftIcon,
      variant: 'pink' as const
    },
    {
      title: 'Qtde. Produtos Resgatados',
      value: '1.233.900.000',
      icon: ShoppingBagIcon,
      variant: 'pink' as const
    },
    {
      title: 'R$ Produtos Resgatados',
      value: 'R$ 2.500.000.000',
      icon: CurrencyDollarIcon,
      variant: 'pink' as const
    },
    {
      title: 'R$ Produtos Pontuados',
      value: 'R$ 15.000.000.000',
      icon: ChartBarIcon,
      variant: 'pink' as const
    },
    {
      title: '% Custo de Resgates',
      value: '0,02%',
      icon: CalculatorIcon,
      variant: 'pink' as const
    }
  ]

  // Mock data for main bar chart (R$ Resgatado x Mês)
  const monthlyRedemptionData = [
    { date: '02/2025', value: 190 },
    { date: '03/2025', value: 185 },
    { date: '04/2025', value: 170 },
    { date: '05/2025', value: 160 },
    { date: '06/2025', value: 150 },
    { date: '07/2025', value: 140 },
    { date: '08/2025', value: 130 },
    { date: '09/2025', value: 120 },
    { date: '10/2025', value: 90 }
  ]

  // Mock data for comparison bar charts
  const comparisonCharts = [
    {
      title: 'Pintores c/ Resgate',
      data: {
        label: 'Pintores c/ Resgate',
        previousPeriod: 8500,
        selectedPeriod: 8900
      }
    },
    {
      title: 'Qtde. Resgatado',
      data: {
        label: 'Qtde. Resgatado',
        previousPeriod: 1200000,
        selectedPeriod: 1233900
      }
    },
    {
      title: 'R$. Resgatado',
      data: {
        label: 'R$. Resgatado',
        previousPeriod: 18500,
        selectedPeriod: 20000
      }
    }
  ]

  // Mock data for table
  const tableData = [
    {
      id: 1,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    },
    {
      id: 2,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    },
    {
      id: 3,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    },
    {
      id: 4,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    },
    {
      id: 5,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    },
    {
      id: 6,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    },
    {
      id: 7,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    },
    {
      id: 8,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    },
    {
      id: 9,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    },
    {
      id: 10,
      loja: 'Desempenadeira Alisatex Canto',
      pintoresUnicos: 700,
      qtdeTotal: 800,
      valorTotal: 'R$ 5.500',
      dataCadastro: '10/01/2025',
      primeiroResgate: '20/03/2025',
      ultimoResgate: '29/03/2025'
    }
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard > Visão por Prêmios"
        subtitle="Análise e acompanhamento de resgates e prêmios"
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />

      <FilterBar />

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 lg:gap-6">
        {/* Main Bar Chart */}
        <div className="xl:col-span-2">
          <DailyBarChart
            title="R$ Resgatado x Mês"
            data={monthlyRedemptionData}
            maxValue={200}
          />
        </div>

        {/* Comparison Charts */}
        <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-2">
          {comparisonCharts.map((chart, index) => (
            <BarChart
              key={index}
              title={chart.title}
              data={chart.data}
              maxValue={25000}
              colorScheme="pink-blue"
            />
          ))}
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
        {metricCards.map((card, index) => {
          // Cards rosa (pink) não são clicáveis
          const isClickable = card.variant !== 'pink'
          
          return (
            <div
              key={index}
              onClick={isClickable ? () => handleCardClick(card.title.toLowerCase().replace(/\s+/g, '-')) : undefined}
              className={isClickable ? "cursor-pointer hover:scale-105 transition-transform duration-200" : ""}
            >
              <MetricCard
                title={card.title}
                value={card.value}
                icon={card.icon}
                variant={card.variant}
              />
            </div>
          )
        })}
      </div>

      {/* Table Section */}
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <PaginatedTable
            columns={columns}
            data={tableData}
            pageSize={10}
            totalItems={42}
          />
        </div>
      </div>
    </div>
  )
}
