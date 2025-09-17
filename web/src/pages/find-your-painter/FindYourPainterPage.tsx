import { useSidebarContext } from '@/components/layout/sidebar-layout'
import { FilterBar } from '@/components/shared/filter-bar'
import { PageHeader } from '@/components/shared/page-header'
import { 
  DailyBarChart, 
  MetricCard, 
  ProgressTable, 
  StatsGrid 
} from '@/components/ui'
import { useNavigate } from 'react-router-dom'
import { 
  PlusIcon, 
  ChatBubbleLeftRightIcon, 
  SunIcon, 
  TrophyIcon,
  UserIcon,
  CameraIcon,
  AcademicCapIcon,
  GiftIcon
} from '@heroicons/react/24/outline'

export function FindYourPainterPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  const handleCardClick = (cardType: string) => {
    // Navega para página de detalhes baseada no tipo do card
    navigate(`/detalhes/painter/${cardType}`)
  }

  const handleFiltersChange = (filters: unknown) => {
    console.log('Filtros aplicados:', filters)
  }

  // Dados para o gráfico de barras diário (conforme a imagem)
  const dailyBarChartData = [
    { date: '05/02', value: 200 },
    { date: '06/02', value: 180 },
    { date: '07/02', value: 180 },
    { date: '08/02', value: 120 },
    { date: '09/02', value: 110 },
    { date: '10/02', value: 100 },
    { date: '11/02', value: 100 },
    { date: '12/02', value: 100 },
    { date: '13/02', value: 90 },
    { date: '14/02', value: 90 },
  ]

  // Dados para as tabelas de progresso (conforme a imagem)
  const regionData = [
    { id: 1, name: 'SPI', percentage: 25, value: 450, color: 'blue' as const },
    { id: 2, name: 'NE', percentage: 15, value: 290, color: 'green' as const },
    { id: 3, name: 'SE', percentage: 90, value: 1800, color: 'purple' as const },
    { id: 4, name: 'SUL', percentage: 25, value: 500, color: 'orange' as const },
  ]

  const stateData = [
    { id: 1, name: 'SPI', percentage: 25, value: 450, color: 'blue' as const },
    { id: 2, name: 'NE', percentage: 15, value: 290, color: 'green' as const },
    { id: 3, name: 'SE', percentage: 90, value: 1800, color: 'purple' as const },
    { id: 4, name: 'SUL', percentage: 25, value: 500, color: 'orange' as const },
  ]

  const cityData = [
    { id: 1, name: 'São Paulo', percentage: 25, value: 450, color: 'blue' as const },
    { id: 2, name: 'Fortaleza', percentage: 15, value: 290, color: 'green' as const },
    { id: 3, name: 'Campinas', percentage: 90, value: 1800, color: 'purple' as const },
    { id: 4, name: 'Rio de Janeiro', percentage: 25, value: 500, color: 'orange' as const },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ache seu Pintor"
        subtitle="Análise e acompanhamento de pintores cadastrados"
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
        {/* Primeira linha de cards - Azul claro */}
        <StatsGrid columns={4}>
          <div
            onClick={() => handleCardClick('pintores-inscritos')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Pintores Inscritos"
              value="9,2 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={PlusIcon}
              variant="blue-light"
            />
          </div>
          <div
            onClick={() => handleCardClick('pintores-com-nota')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Pintores com Nota"
              value="1,6 mil"
              trend={{ value: 7.6, label: 'sem nota', isPositive: true }}
              icon={ChatBubbleLeftRightIcon}
              variant="blue-light"
            />
          </div>
          <div
            onClick={() => handleCardClick('pintores-com-contato')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Pintores com Contato"
              value="15,7 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={SunIcon}
              variant="blue"
            />
          </div>
          <div
            onClick={() => handleCardClick('clusterizados')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Clusterizados"
              value="5,7 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={TrophyIcon}
              variant="blue"
            />
          </div>
        </StatsGrid>

        {/* Segunda linha de cards - Escuro */}
        <StatsGrid columns={4}>
          <div
            onClick={() => handleCardClick('com-foto-perfil')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Com Foto de Perfil"
              value="7,2 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={UserIcon}
              variant="dark"
            />
          </div>
          <div
            onClick={() => handleCardClick('com-fotos-trabalhos')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Com fotos de trabalhos"
              value="1,6 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={CameraIcon}
              variant="dark"
            />
          </div>
          <div
            onClick={() => handleCardClick('com-todos-cursos')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Com Todos os Curso"
              value="2,7 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={AcademicCapIcon}
              variant="dark"
            />
          </div>
          <div
            onClick={() => handleCardClick('pintores-com-resgate')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Pintores com Resgate"
              value="1,2 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={GiftIcon}
              variant="dark"
            />
          </div>
        </StatsGrid>

        {/* Gráfico de barras diário */}
        <div className="space-y-4">
          <DailyBarChart
            title="Pintores cadastrados por dia"
            data={dailyBarChartData}
            maxValue={200}
            className="h-64 sm:h-72 md:h-80 lg:h-96"
          />
        </div>

        {/* Tabelas de progresso */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ProgressTable
            title="Região x pintores"
            data={regionData}
            maxValue={1800}
            className="h-64"
          />
          <ProgressTable
            title="UF x Pintores"
            data={stateData}
            maxValue={1800}
            className="h-64"
          />
          <ProgressTable
            title="Cidade x Pintores"
            data={cityData}
            maxValue={1800}
            className="h-64"
          />
        </div>
      </div>
    </div>
  )
}
