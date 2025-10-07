import { useMemo, useState, useEffect } from 'react'
import {
  useCities,
  useCoordinators,
  useRegions,
  useStores,
  useStoreTypes,
  useClusters,
  useStates,
} from '@/api/filters'
import { DatePicker, Select } from '@/components/ui'
import { FilterToggle } from './filter-toggle'
import { cn } from '@/lib'
import { useAuth } from '@/hooks/useAuth'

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

export interface FilterState {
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
  idRevenda?: number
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
  },
}: FilterBarProps) {
  const { user } = useAuth()
  
  const [filters, setFilters] = useState<FilterState>({
    region: '',
    state: '',
    city: '',
    coordinator: '',
    storeType: '',
    store: '',
    cluster: '',
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 dias atrás
    endDate: new Date().toISOString().split('T')[0], // hoje
    paintersWithCourse: false,
    inFindYourPainter: false,
    sentNote: false,
    redeemed: false,
    activityLast30Days: false,
    idRevenda: user?.idRevenda,
  })

  // Chama onFiltersChange sempre que os filtros mudarem (incluindo na montagem)
  useEffect(() => {
    if (onFiltersChange) {
      onFiltersChange(filters)
    }
  }, [filters, onFiltersChange])

  // Atualiza o idRevenda quando o usuário mudar
  useEffect(() => {
    if (user?.idRevenda) {
      setFilters(prev => ({
        ...prev,
        idRevenda: user.idRevenda
      }))
    }
  }, [user?.idRevenda])

  const { data: regionsData } = useRegions({
    idRevenda: filters.idRevenda,
  })
  const { data: statesData } = useStates({
    regionId: filters.region || undefined,
    idRevenda: filters.idRevenda,
  })
  const { data: citiesData } = useCities({
    stateCode: filters.state || undefined,
    regionId: filters.region || undefined,
    idRevenda: filters.idRevenda,
  })
  const { data: coordinatorsData } = useCoordinators({
    regionId: filters.region || undefined,
    idRevenda: filters.idRevenda,
  })
  const { data: storesData } = useStores({
    cityId: filters.city || undefined,
    storeTypeId: filters.storeType || undefined,
    coordinatorId: filters.coordinator || undefined,
    idRevenda: filters.idRevenda,
  })
  const { data: storeTypesData } = useStoreTypes()
  const { data: clustersData } = useClusters()

  const handleFilterChange = (
    key: keyof FilterState,
    value: string | boolean
  ) => {
    const newFilters = { ...filters, [key]: value }


    if (key === 'region') {
      newFilters.city = ''
      newFilters.coordinator = ''
      newFilters.store = ''
    }
    if (key === 'state') {
      newFilters.city = ''
      newFilters.store = ''
    }
    if (key === 'city' || key === 'storeType' || key === 'coordinator') {
      newFilters.store = ''
    }

    setFilters(newFilters)
    onFiltersChange?.(newFilters)
  }


  const regionOptions = useMemo(
    () =>
      regionsData?.items.map((region) => ({
        value: region.id,
        label: region.name,
      })) || [],
    [regionsData]
  )

  const stateOptions = useMemo(
    () =>
      statesData?.items.map((state) => ({
        value: state.code,
        label: state.name,
      })) || [],
    [statesData]
  )

  const cityOptions = useMemo(
    () =>
      citiesData?.items.map((city) => ({
        value: city.id,
        label: city.name,
      })) || [],
    [citiesData]
  )

  const coordinatorOptions = useMemo(
    () =>
      coordinatorsData?.items.map((coordinator) => ({
        value: coordinator.id,
        label: coordinator.name,
      })) || [],
    [coordinatorsData]
  )

  const storeTypeOptions = useMemo(
    () =>
      storeTypesData?.items.map((storeType) => ({
        value: storeType.id,
        label: storeType.name,
      })) || [],
    [storeTypesData]
  )

  const storeOptions = useMemo(
    () =>
      storesData?.items.map((store) => ({
        value: store.id,
        label: store.name,
      })) || [],
    [storesData]
  )

  const clusterOptions = useMemo(
    () =>
      clustersData?.items.map((cluster) => ({
        value: cluster.id,
        label: cluster.name,
      })) || [],
    [clustersData]
  )

  const selectFields = [
    {
      key: 'region',
      label: 'Região',
      options: regionOptions,
      visible: visibleFields.region,
    },
    {
      key: 'state',
      label: 'UF',
      options: stateOptions,
      visible: visibleFields.state,
    },
    {
      key: 'city',
      label: 'Cidade',
      options: cityOptions,
      visible: visibleFields.city,
    },
    {
      key: 'coordinator',
      label: 'Coordenador',
      options: coordinatorOptions,
      visible: visibleFields.coordinator,
    },
    {
      key: 'storeType',
      label: 'Tipo de Loja',
      options: storeTypeOptions,
      visible: visibleFields.storeType,
    },
    {
      key: 'store',
      label: 'Loja',
      options: storeOptions,
      visible: visibleFields.store,
    },
    {
      key: 'cluster',
      label: 'Cluster',
      options: clusterOptions,
      visible: visibleFields.cluster,
    },
  ].filter((field) => field.visible)

  const toggleFields = [
    {
      key: 'paintersWithCourse',
      label: 'PINTORES COM CURSO',
      visible: visibleFields.paintersWithCourse,
    },
    {
      key: 'inFindYourPainter',
      label: 'NO ACHE SEU PINTOR',
      visible: visibleFields.inFindYourPainter,
    },
    { key: 'sentNote', label: 'ENVIOU NOTA', visible: visibleFields.sentNote },
    { key: 'redeemed', label: 'RESGATOU', visible: visibleFields.redeemed },
    {
      key: 'activityLast30Days',
      label: 'COM ATIVIDADE 30 DIAS',
      visible: visibleFields.activityLast30Days,
    },
  ].filter((field) => field.visible)

  return (
    <div
      className={cn(
        'bg-card border rounded-2xl p-4 sm:p-6 shadow-sm space-y-4 sm:space-y-6',
        className
      )}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {selectFields.slice(0, -2).map((field) => (
          <Select
            key={field.key}
            label={field.label}
            placeholder="Selecione..."
            options={field.options}
            value={filters[field.key as keyof FilterState] as string}
             onChange={(value) =>
               handleFilterChange(
                 field.key as keyof FilterState,
                 value as string
               )
             }
             mode="single"
             searchable={true}
          />
        ))}
        
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {selectFields.slice(-2).map((field) => (
          <div key={field.key}>
            <Select
              label={field.label}
              placeholder="Selecione..."
              options={field.options}
              value={filters[field.key as keyof FilterState] as string}
               onChange={(value) =>
                 handleFilterChange(
                   field.key as keyof FilterState,
                   value as string
                 )
               }
               mode="single"
               searchable={true}
            />
          </div>
        ))}
        
        {visibleFields.dateRange && (
          <>
            <div className="relative">
              <DatePicker
                label="Data Inicial"
                value={filters.startDate}
                onChange={(value) => handleFilterChange('startDate', value)}
              />
            </div>
            <div className="relative">
              <DatePicker
                label="Data Final"
                value={filters.endDate}
                onChange={(value) => handleFilterChange('endDate', value)}
              />
            </div>
          </>
        )}
      </div>

      {toggleFields.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {toggleFields.map((field) => (
          <FilterToggle
            key={field.key}
            label={field.label}
            checked={filters[field.key as keyof FilterState] as boolean}
            onChange={(e) =>
              handleFilterChange(
                field.key as keyof FilterState,
                e.target.checked
              )
            }
          />
        ))}
        </div>
      )}
    </div>
  )
}
