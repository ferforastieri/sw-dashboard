import { useState } from 'react'
import { Select, Toggle, DatePicker } from '@/components/ui'
import { cn } from '@/lib'

interface FilterBarProps {
  onFiltersChange?: (filters: FilterState) => void
  className?: string
}

interface FilterState {
  region: string
  state: string
  city: string
  coordinator: string
  storeType: string
  store: string
  cluster: string
  startDate: string
  endDate: string
  paintersWithCourse: boolean
  inFindYourPainter: boolean
  sentNote: boolean
  redeemed: boolean
  activityLast30Days: boolean
}

export function FilterBar({ onFiltersChange, className }: FilterBarProps) {
  const [filters, setFilters] = useState<FilterState>({
    region: '',
    state: '',
    city: '',
    coordinator: '',
    storeType: '',
    store: '',
    cluster: '',
    startDate: '',
    endDate: '',
    paintersWithCourse: false,
    inFindYourPainter: false,
    sentNote: false,
    redeemed: false,
    activityLast30Days: false,
  })

  const handleFilterChange = (key: keyof FilterState, value: string | boolean) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange?.(newFilters)
  }

  const regionOptions = [
    { value: 'SP1', label: 'SP1' },
    { value: 'SP2', label: 'SP2' },
    { value: 'RJ', label: 'RJ' },
  ]

  const stateOptions = [
    { value: 'SP', label: 'SP' },
    { value: 'RJ', label: 'RJ' },
    { value: 'MG', label: 'MG' },
  ]

  const cityOptions = [
    { value: 'taboao-da-serra', label: 'Taboão da Serra' },
    { value: 'sao-paulo', label: 'São Paulo' },
    { value: 'rio-de-janeiro', label: 'Rio de Janeiro' },
  ]

  const coordinatorOptions = [
    { value: 'joao-silva', label: 'João da Silva' },
    { value: 'maria-santos', label: 'Maria Santos' },
  ]

  const storeTypeOptions = [
    { value: 'revenda-master', label: 'Revenda Master' },
    { value: 'revenda-plus', label: 'Revenda Plus' },
    { value: 'loja-propria', label: 'Loja Própria' },
  ]

  const storeOptions = [
    { value: 'loja-cassol-fortaleza-centro', label: 'Loja Cassol - Fortaleza - Centro' },
    { value: 'loja-tintas-mc', label: 'Loja Tintas MC' },
  ]

  const clusterOptions = [
    { value: 'ouro', label: 'Ouro' },
    { value: 'prata', label: 'Prata' },
    { value: 'bronze', label: 'Bronze' },
  ]

  return (
    <div className={cn('bg-card border rounded-lg p-6 shadow-sm space-y-6', className)}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        <Select
          label="Região"
          placeholder="Selecione..."
          options={regionOptions}
          value={filters.region}
          onChange={(e) => handleFilterChange('region', e.target.value)}
        />

        <Select
          label="UF"
          placeholder="Selecione..."
          options={stateOptions}
          value={filters.state}
          onChange={(e) => handleFilterChange('state', e.target.value)}
        />

        <Select
          label="Cidade"
          placeholder="Selecione..."
          options={cityOptions}
          value={filters.city}
          onChange={(e) => handleFilterChange('city', e.target.value)}
        />

        <Select
          label="Coordenador"
          placeholder="Selecione..."
          options={coordinatorOptions}
          value={filters.coordinator}
          onChange={(e) => handleFilterChange('coordinator', e.target.value)}
        />

        <Select
          label="Tipo de Loja"
          placeholder="Selecione..."
          options={storeTypeOptions}
          value={filters.storeType}
          onChange={(e) => handleFilterChange('storeType', e.target.value)}
        />

        <Select
          label="Loja"
          placeholder="Selecione..."
          options={storeOptions}
          value={filters.store}
          onChange={(e) => handleFilterChange('store', e.target.value)}
        />

        <Select
          label="Cluster"
          placeholder="Selecione..."
          options={clusterOptions}
          value={filters.cluster}
          onChange={(e) => handleFilterChange('cluster', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DatePicker
          label="De:"
          value={filters.startDate}
          onChange={(e) => handleFilterChange('startDate', e.target.value)}
        />

        <DatePicker
          label="Até:"
          value={filters.endDate}
          onChange={(e) => handleFilterChange('endDate', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <Toggle
          label="PINTORES COM CURSO"
          checked={filters.paintersWithCourse}
          onChange={(e) => handleFilterChange('paintersWithCourse', e.target.checked)}
        />

        <Toggle
          label="NO ACHE SEU PINTOR"
          checked={filters.inFindYourPainter}
          onChange={(e) => handleFilterChange('inFindYourPainter', e.target.checked)}
        />

        <Toggle
          label="ENVIOU NOTA"
          checked={filters.sentNote}
          onChange={(e) => handleFilterChange('sentNote', e.target.checked)}
        />

        <Toggle
          label="RESGATOU"
          checked={filters.redeemed}
          onChange={(e) => handleFilterChange('redeemed', e.target.checked)}
        />

        <Toggle
          label="COM ATIVIDADE 30 DIAS"
          checked={filters.activityLast30Days}
          onChange={(e) => handleFilterChange('activityLast30Days', e.target.checked)}
        />
      </div>
    </div>
  )
}
