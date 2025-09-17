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

export function SwProCoursesPage() {
  const { sidebarCollapsed, toggleSidebar } = useSidebarContext()
  const navigate = useNavigate()

  const handleCardClick = (cardType: string) => {
    // Navega para página de detalhes baseada no tipo do card
    navigate(`/detalhes/courses/${cardType}`)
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
  const topAulasData = [
    { id: 1, name: 'Aplicação Efeitos Especiais', percentage: 25, value: 4500, color: 'blue' as const },
    { id: 2, name: 'Efeito Especial Pérola', percentage: 15, value: 2900, color: 'green' as const },
    { id: 3, name: 'Marketing', percentage: 90, value: 1800, color: 'purple' as const },
    { id: 4, name: 'Como fazer orçamento', percentage: 25, value: 500, color: 'orange' as const },
  ]

  const topCursosData = [
    { id: 1, name: 'Efeito Especial', percentage: 25, value: 3400, color: 'blue' as const },
    { id: 2, name: 'Marketing', percentage: 15, value: 2900, color: 'green' as const },
    { id: 3, name: 'Dicas para negócios', percentage: 90, value: 1900, color: 'purple' as const },
    { id: 4, name: 'Cores para pintores', percentage: 25, value: 800, color: 'orange' as const },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="SW PRO CURSOS"
        subtitle="Análise e acompanhamento de cursos e aulas"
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
            onClick={() => handleCardClick('certificados-emitidos')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Certificados Emitidos"
              value="15,7 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={PlusIcon}
              variant="blue-light"
            />
          </div>
          <div
            onClick={() => handleCardClick('pintores-sem-certificado')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Pintores sem certificado"
              value="215,7 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={ChatBubbleLeftRightIcon}
              variant="blue-light"
            />
          </div>
          <div
            onClick={() => handleCardClick('aulas-assistidas')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Aulas Assistidas"
              value="7,2 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={SunIcon}
              variant="blue"
            />
          </div>
          <div
            onClick={() => handleCardClick('aulas-nao-concluidas')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="Aulas não concluídas"
              value="3,6 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={TrophyIcon}
              variant="blue"
            />
          </div>
        </StatsGrid>

        {/* Segunda linha de cards - Escuro */}
        <StatsGrid columns={4}>
          <div
            onClick={() => handleCardClick('no-ache-seu-pintor')}
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          >
            <MetricCard
              title="No Ache Seu Pintor"
              value="2,7 mil"
              trend={{ value: 1.0, label: 'mil', isPositive: true }}
              icon={UserIcon}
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
            onClick={() => handleCardClick('pintores-com-resgate-2')}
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
            title="Aulas assistidas por dia"
            data={dailyBarChartData}
            maxValue={200}
            className="h-64 sm:h-72 md:h-80 lg:h-96"
          />
        </div>

        {/* Tabelas de progresso */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProgressTable
            title="Top Aulas"
            data={topAulasData}
            maxValue={4500}
            className="h-64"
          />
          <ProgressTable
            title="Top Cursos"
            data={topCursosData}
            maxValue={3400}
            className="h-64"
          />
        </div>
      </div>
    </div>
  )
}
