import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { FilterBar } from '@/components/shared/filter-bar'
import { PageHeader } from '@/components/shared/page-header'
import { BarChart, DonutChart, MetricCard, StatsGrid, SummaryTable } from '@/components/ui'
import { useNavigate } from 'react-router-dom'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  Cog6ToothIcon, 
  TrophyIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'

export function OverviewPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  const handleFiltersChange = (filters: unknown) => {
    console.log('Filtros aplicados:', filters)
  }

  const handleCardClick = (cardType: string) => {
    // Navega para página de detalhes baseada no tipo do card
    navigate(`/detalhes/overview/${cardType}`)
  }

  const notesData = [
    { label: 'Notas Enviadas', value: '8.900' },
    { label: 'Qtde. Produtos Vendidos', value: '1.233.900' },
    { label: 'R$ Produtos Pontuados', value: 'R$ 14.333.900' }
  ]

  const redemptionData = [
    { label: 'Pintores com Resgate', value: '8.900' },
    { label: 'Qtde. Produtos Resgatados', value: '1.233.900' },
    { label: 'R$ Produtos Resgatados', value: 'R$ 14.333.900' }
  ]

  // Dados para gráficos de barras
  const barChartData = [
    { title: 'Notas Enviadas', data: { label: 'Notas Enviadas', previousPeriod: 12500, selectedPeriod: 14500 }, colorScheme: 'blue-green' as const },
    { title: 'Qtde. Vendida', data: { label: 'Qtde. Vendida', previousPeriod: 12500, selectedPeriod: 14500 }, colorScheme: 'blue-green' as const },
    { title: 'R$ Vendido', data: { label: 'R$ Vendido', previousPeriod: 12500, selectedPeriod: 14500 }, colorScheme: 'blue-green' as const },
    { title: 'Pintores c/ Resgate', data: { label: 'Pintores c/ Resgate', previousPeriod: 12500, selectedPeriod: 14500 }, colorScheme: 'pink-blue' as const },
    { title: 'Qtde. Resgatado', data: { label: 'Qtde. Resgatado', previousPeriod: 12500, selectedPeriod: 14500 }, colorScheme: 'pink-blue' as const },
    { title: 'R$. Resgatado', data: { label: 'R$. Resgatado', previousPeriod: 12500, selectedPeriod: 14500 }, colorScheme: 'pink-blue' as const },
  ]

  // Dados para gráficos de donut
  const donutChartData = [
    { title: 'Pontos por Nota', data: [{ label: 'Pontos por Nota', value: 25.7, percentage: 25.7, color: '#003C82' }], showMagnifier: false },
    { title: 'Pontos Ache Seu Pintor', data: [{ label: 'Pontos Ache Seu Pintor', value: 25.7, percentage: 25.7, color: '#003C82' }], showMagnifier: false },
    { title: 'Pontos por Curso', data: [{ label: 'Pontos por Curso', value: 25.7, percentage: 25.7, color: '#003C82' }], showMagnifier: false },
    { title: 'Pontos por Vouchers', data: [{ label: 'Pontos por Vouchers', value: 25.7, percentage: 25.7, color: '#003C82' }], showMagnifier: false },
    { title: 'Pontos por Tecnicos', data: [{ label: 'Pontos por Tecnicos', value: 25.7, percentage: 25.7, color: '#003C82' }], showMagnifier: false },
    { title: 'R$ Vendido x Resgate', data: [{ label: 'R$ Vendido x Resgate', value: 25.7, percentage: 25.7, color: '#003C82' }], showMagnifier: false },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Visão Geral"
        subtitle="Dashboard principal com métricas e indicadores gerais"
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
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

      <div className="space-y-6">
        <StatsGrid columns={4}>
          <div
            onClick={() => handleCardClick('pintores')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Pintores Cadastrados"
              value="52,2 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={PlusIcon}
              variant="blue-light"
            />
          </div>
          <div
            onClick={() => handleCardClick('pintores-ativos')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Pintores Ativos"
              value="31,6 mil"
              trend={{ value: 20.6, label: 'mil Inativos', isPositive: true }}
              icon={ChatBubbleLeftRightIcon}
              variant="blue-light"
            />
          </div>
          <div
            onClick={() => handleCardClick('pontos-entregues')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Pontos Entregues"
              value="215,7 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={Cog6ToothIcon}
              variant="blue"
            />
          </div>
          <div
            onClick={() => handleCardClick('pontos-utilizados')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Pontos utilizados"
              value="215,7 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={TrophyIcon}
              variant="blue"
            />
          </div>
        </StatsGrid>

        <StatsGrid columns={4}>
          <div
            onClick={() => handleCardClick('notas')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Enviaram Notas"
              value="7,2 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={PlusIcon}
              variant="dark"
            />
          </div>
          <div
            onClick={() => handleCardClick('cursos')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Completaram Curso"
              value="3,6 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={DocumentTextIcon}
              variant="dark"
            />
          </div>
          <div
            onClick={() => handleCardClick('ache-seu-pintor')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="No Ache Seu Pintor"
              value="2,7 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={Cog6ToothIcon}
              variant="dark"
            />
          </div>
          <div
            onClick={() => handleCardClick('vouchers')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Enviaram Vouchers"
              value="1,2 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={TrophyIcon}
              variant="dark"
            />
          </div>
        </StatsGrid>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SummaryTable
            title="Notas Enviadas x Vendas"
            data={notesData}
            variant="blue"
          />
          <SummaryTable
            title="Produtos Resgatados"
            data={redemptionData}
            variant="pink"
          />
        </div>

        {/* Seção de Gráficos de Barras */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {barChartData.map((chart, index) => (
              <BarChart
                key={index}
                title={chart.title}
                data={chart.data}
                maxValue={25000}
                colorScheme={chart.colorScheme}
                className="h-64"
              />
            ))}
          </div>
        </div>

        {/* Seção de Gráficos de Donut */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {donutChartData.map((chart, index) => (
              <DonutChart
                key={index}
                title={chart.title}
                data={chart.data}
                showMagnifier={chart.showMagnifier}
                className="h-64"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
