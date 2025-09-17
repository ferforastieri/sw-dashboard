import { useState } from 'react'
import { Select, Toggle, DatePicker } from '@/components/ui'
import { cn } from '@/lib'

interface FilterBarProps {
  onFiltersChange?: (filters: FilterState) => void
  className?: string
  visibleFields?: {
    region?: boolean
    state?: boolean
    city?: boolean
    coordinator?: boolean
    storeType?: boolean
    store?: boolean
    cluster?: boolean
    dateRange?: boolean
    paintersWithCourse?: boolean
    inFindYourPainter?: boolean
    sentNote?: boolean
    redeemed?: boolean
    activityLast30Days?: boolean
  }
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

export function FilterBar({ 
  onFiltersChange, 
  className,
  visibleFields = {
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
  }
}: FilterBarProps) {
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

  const selectFields = [
    { key: 'region', label: 'Região', options: regionOptions, visible: visibleFields.region },
    { key: 'state', label: 'UF', options: stateOptions, visible: visibleFields.state },
    { key: 'city', label: 'Cidade', options: cityOptions, visible: visibleFields.city },
    { key: 'coordinator', label: 'Coordenador', options: coordinatorOptions, visible: visibleFields.coordinator },
    { key: 'storeType', label: 'Tipo de Loja', options: storeTypeOptions, visible: visibleFields.storeType },
    { key: 'store', label: 'Loja', options: storeOptions, visible: visibleFields.store },
    { key: 'cluster', label: 'Cluster', options: clusterOptions, visible: visibleFields.cluster },
  ].filter(field => field.visible)

  const toggleFields = [
    { key: 'paintersWithCourse', label: 'PINTORES COM CURSO', visible: visibleFields.paintersWithCourse },
    { key: 'inFindYourPainter', label: 'NO ACHE SEU PINTOR', visible: visibleFields.inFindYourPainter },
    { key: 'sentNote', label: 'ENVIOU NOTA', visible: visibleFields.sentNote },
    { key: 'redeemed', label: 'RESGATOU', visible: visibleFields.redeemed },
    { key: 'activityLast30Days', label: 'COM ATIVIDADE 30 DIAS', visible: visibleFields.activityLast30Days },
  ].filter(field => field.visible)

  return (
    <div className={cn('bg-card border rounded-lg p-6 shadow-sm space-y-6', className)}>
      {selectFields.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {selectFields.map((field) => (
            <Select
              key={field.key}
              label={field.label}
              placeholder="Selecione..."
              options={field.options}
              value={filters[field.key as keyof FilterState] as string}
              onChange={(e) => handleFilterChange(field.key as keyof FilterState, e.target.value)}
            />
          ))}
        </div>
      )}

      {visibleFields.dateRange && (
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
      )}

      {toggleFields.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {toggleFields.map((field) => (
            <Toggle
              key={field.key}
              label={field.label}
              checked={filters[field.key as keyof FilterState] as boolean}
              onChange={(e) => handleFilterChange(field.key as keyof FilterState, e.target.checked)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
