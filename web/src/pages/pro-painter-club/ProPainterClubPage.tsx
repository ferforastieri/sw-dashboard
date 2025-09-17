import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { FilterBar } from '@/components/shared/filter-bar'
import { PageHeader } from '@/components/shared/page-header'
import { MetricCard, StatsGrid, SummaryTable } from '@/components/ui'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  Cog6ToothIcon, 
  TrophyIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'

export function ProPainterClubPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()

  const handleFiltersChange = (filters: unknown) => {
    console.log('Filtros aplicados:', filters)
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

  return (
    <div className="space-y-6">
      <PageHeader
        title="Clube Pro Pintor"
        subtitle="Gestão e acompanhamento do programa de fidelidade"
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
          <MetricCard
            title="Pintores Cadastrados"
            value="52,2 mil"
            trend={{ value: 1.0, label: 'mil', isPositive: true }}
            icon={PlusIcon}
            variant="blue"
          />
          <MetricCard
            title="Pintores Ativos"
            value="31,6 mil"
            secondaryValue="20,6 mil Inativos"
            icon={ChatBubbleLeftRightIcon}
            variant="blue"
          />
          <MetricCard
            title="Pontos Entregues"
            value="215,7 mil"
            trend={{ value: 1.0, label: 'mil', isPositive: true }}
            icon={Cog6ToothIcon}
            variant="blue"
          />
          <MetricCard
            title="Pontos utilizados"
            value="215,7 mil"
            trend={{ value: 1.0, label: 'mil', isPositive: true }}
            icon={TrophyIcon}
            variant="blue"
          />
        </StatsGrid>

        <StatsGrid columns={4}>
          <MetricCard
            title="Enviaram Notas"
            value="7,2 mil"
            trend={{ value: 1.0, label: 'mil', isPositive: true }}
            icon={PlusIcon}
            variant="dark"
          />
          <MetricCard
            title="Completaram Curso"
            value="3,6 mil"
            trend={{ value: 1.0, label: 'mil', isPositive: true }}
            icon={DocumentTextIcon}
            variant="dark"
          />
          <MetricCard
            title="No Ache Seu Pintor"
            value="2,7 mil"
            trend={{ value: 1.0, label: 'mil', isPositive: true }}
            icon={Cog6ToothIcon}
            variant="dark"
          />
          <MetricCard
            title="Enviaram Vouchers"
            value="1,2 mil"
            trend={{ value: 1.0, label: 'mil', isPositive: true }}
            icon={TrophyIcon}
            variant="dark"
          />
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
      </div>
    </div>
  )
}
