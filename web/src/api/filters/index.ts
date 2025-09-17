// Region API
export { getRegions, useRegions, type Region } from './regions'

// Cities API
export { type City, getCities, useCities } from './cities'
// Coordinators API
export {
  type Coordinator,
  getCoordinators,
  useCoordinators,
} from './coordinators'

// Store Types API
export { getStoreTypes, type StoreType, useStoreTypes } from './store-types'
// Stores API
export { getStores, type Store, useStores } from './stores'

// Static data (no API needed)
export const STATES = [
  { value: 'SP', label: 'São Paulo' },
  { value: 'RJ', label: 'Rio de Janeiro' },
  { value: 'MG', label: 'Minas Gerais' },
  { value: 'ES', label: 'Espírito Santo' },
  { value: 'PR', label: 'Paraná' },
  { value: 'SC', label: 'Santa Catarina' },
  { value: 'RS', label: 'Rio Grande do Sul' },
] as const

export const CLUSTERS = [
  { value: 'ouro', label: 'Ouro' },
  { value: 'prata', label: 'Prata' },
  { value: 'bronze', label: 'Bronze' },
] as const
