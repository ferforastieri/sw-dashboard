import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { FilterBar } from '@/components/shared/filter-bar'
import { PageHeader } from '@/components/shared/page-header'

export function ProPainterClubPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()

  const handleFiltersChange = (filters: unknown) => {
    console.log('Filtros aplicados:', filters)
    // Aqui você faria a chamada da API com os filtros
  }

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

      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Conteúdo da página em desenvolvimento...
        </h2>
        <p className="text-muted-foreground">
          Aqui virá o conteúdo específico do Clube Pro Pintor com gráficos,
          tabelas e métricas.
        </p>
      </div>
    </div>
  )
}
