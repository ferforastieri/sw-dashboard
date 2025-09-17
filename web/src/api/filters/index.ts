// Region API
export { getRegions, useRegions, type Region } from './regions'

// Cities API  
export { getCities, useCities, type City } from './cities'

// Coordinators API
export { getCoordinators, useCoordinators, type Coordinator } from './coordinators'

// Stores API
export { getStores, useStores, type Store } from './stores'

// Store Types API
export { getStoreTypes, useStoreTypes, type StoreType } from './store-types'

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
