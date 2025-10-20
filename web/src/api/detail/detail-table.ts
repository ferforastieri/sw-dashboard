import { type UseQueryOptions, useQuery, useMutation } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface DetailTableRow {
  id: number
  [key: string]: string | number
}

export interface DetailTableData {
  data: DetailTableRow[]
  totalItems: number
  page: number
  pageSize: number
}

const routeMap: Record<string, Record<string, { fetch: string; download: string }>> = {
  overview: {
    'pintores': { fetch: '/overview/details/registered-painters', download: '/overview/details/registered-painters/download' },
    'pintores-ativos': { fetch: '/overview/details/active-painters', download: '/overview/details/active-painters/download' },
    'notas': { fetch: '/overview/details/sent-notes', download: '/overview/details/sent-notes/download' },
    'cursos': { fetch: '/overview/details/completed-courses', download: '/overview/details/completed-courses/download' },
    'ache-seu-pintor': { fetch: '/overview/details/find-your-painter', download: '/overview/details/find-your-painter/download' },
  },
  painter: {
    'pintores-inscritos': { fetch: '/painter/details/registered', download: '/painter/details/registered/download' },
    'pintores-com-nota': { fetch: '/painter/details/with-note', download: '/painter/details/with-note/download' },
    'pintores-com-contato': { fetch: '/painter/details/with-contact', download: '/painter/details/with-contact/download' },
    'clusterizados': { fetch: '/painter/details/clustered', download: '/painter/details/clustered/download' },
    'com-foto-perfil': { fetch: '/painter/details/with-profile-photo', download: '/painter/details/with-profile-photo/download' },
    'com-fotos-trabalhos': { fetch: '/painter/details/with-work-photos', download: '/painter/details/with-work-photos/download' },
    'com-todos-cursos': { fetch: '/painter/details/with-all-courses', download: '/painter/details/with-all-courses/download' },
    'pintores-com-resgate': { fetch: '/painter/details/with-redemption', download: '/painter/details/with-redemption/download' },
  },
  courses: {
    'pintores-inscritos': { fetch: '/courses/details/registered', download: '/courses/details/registered/download' },
    'pintores-com-nota': { fetch: '/courses/details/with-note', download: '/courses/details/with-note/download' },
    'concluiram-todos-os-cursos': { fetch: '/courses/details/completed-all', download: '/courses/details/completed-all/download' },
    'pintores-sem-certificado': { fetch: '/courses/details/without-certificate', download: '/courses/details/without-certificate/download' },
    'no-ache-seu-pintor': { fetch: '/courses/details/in-find-your-painter', download: '/courses/details/in-find-your-painter/download' },
    'pintores-com-resgate': { fetch: '/courses/details/with-redemption', download: '/courses/details/with-redemption/download' },
  },
  region: {
    'pintores-cadastrados': { fetch: '/region/details/registered', download: '/region/details/registered/download' },
    'pintores-ativos': { fetch: '/region/details/active', download: '/region/details/active/download' },
    'enviaram-notas': { fetch: '/region/details/sent-notes', download: '/region/details/sent-notes/download' },
    'completaram-curso': { fetch: '/region/details/completed-courses', download: '/region/details/completed-courses/download' },
    'inscricoes-no-ache-seu-pintor': { fetch: '/region/details/find-your-painter', download: '/region/details/find-your-painter/download' },
    'enviaram-vouchers': { fetch: '/region/details/sent-vouchers', download: '/region/details/sent-vouchers/download' },
  },
  store: {
    'pintores-ativos': { fetch: '/store/details/active', download: '/store/details/active/download' },
    'enviaram-notas': { fetch: '/store/details/sent-notes', download: '/store/details/sent-notes/download' },
    'completaram-curso': { fetch: '/store/details/completed-courses', download: '/store/details/completed-courses/download' },
    'inscricoes-no-ache-seu-pintor': { fetch: '/store/details/find-your-painter', download: '/store/details/find-your-painter/download' },
    'enviaram-vouchers': { fetch: '/store/details/sent-vouchers', download: '/store/details/sent-vouchers/download' },
  },
}

function normalizeId(rawId: string) {
  return rawId
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
}

function resolveDetailEndpoints(origin: string, id: string) {
  const safeId = normalizeId(id)
  const entry = routeMap[origin]?.[safeId]
  return {
    fetch: entry?.fetch ?? '/partner/details',
    download: entry?.download ?? '/partner/details/download',
  }
}

interface GetDetailTableParams {
  origin: string
  id: string
  page?: number
  pageSize?: number
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'

  idRevenda?: number
  region?: string
  state?: string
  city?: string
  coordinator?: string
  storeType?: string
  store?: string
  cluster?: string
  startDate?: string
  endDate?: string
  paintersWithCourse?: boolean
  inFindYourPainter?: boolean
  sentNote?: boolean
  redeemed?: boolean
  activityLast90Days?: boolean
  blocked?: boolean
}


export async function fetchDetailTableData(
  params: GetDetailTableParams
): Promise<DetailTableData> {
  const { 
    origin, 
    id, 
    page = 1, 
    pageSize = 10, 
    search, 
    sortBy,
    sortOrder,
    region,
    state,
    city,
    coordinator,
    storeType,
    store,
    cluster,
    startDate,
    endDate,
    paintersWithCourse,
    inFindYourPainter,
    sentNote,
    redeemed,
    activityLast90Days,
    blocked,
    idRevenda 
  } = params

  const { fetch } = resolveDetailEndpoints(origin, id)

  const baseParams = {
    page,
    pageSize,
    search,
    sortBy,
    sortOrder,
    region,
    state,
    city,
    coordinator,
    storeType,
    store,
    cluster,
    startDate,
    endDate,
    paintersWithCourse,
    inFindYourPainter,
    sentNote,
    redeemed,
    activityLast90Days,
    blocked,
    idRevenda
  }

  const response = await api.get(fetch, { params: baseParams })
  return response.data
}


export function useDetailTableData(
  params: GetDetailTableParams,
  options?: Partial<UseQueryOptions<DetailTableData, Error>>
) {
  return useQuery({
    queryKey: [
      'detail-table', 
      params.origin, 
      params.id, 
      params.page, 
      params.pageSize, 
      params.search,
      params.sortBy,
      params.sortOrder,
      params.region,
      params.state,
      params.city,
      params.coordinator,
      params.storeType,
      params.store,
      params.cluster,
      params.startDate,
      params.endDate,
      params.paintersWithCourse,
      params.inFindYourPainter,
      params.sentNote,
      params.redeemed,
      params.activityLast90Days,
      params.blocked,
      params.idRevenda
    ],
    queryFn: () => fetchDetailTableData(params),
    enabled: !!params.origin && !!params.id,
    ...options,
  })
}

export async function downloadDetailData(
  params: GetDetailTableParams
): Promise<Blob> {
  const { 
    origin, 
    id, 
    search, 
    sortBy,
    sortOrder,
    region,
    state,
    city,
    coordinator,
    storeType,
    store,
    cluster,
    startDate,
    endDate,
    paintersWithCourse,
    inFindYourPainter,
    sentNote,
    redeemed,
    activityLast90Days,
    blocked,
    idRevenda 
  } = params

  const { download } = resolveDetailEndpoints(origin, id)

  const baseParams = { 
    search, 
    sortBy,
    sortOrder,
    region,
    state,
    city,
    coordinator,
    storeType,
    store,
    cluster,
    startDate,
    endDate,
    paintersWithCourse,
    inFindYourPainter,
    sentNote,
    redeemed,
    activityLast90Days,
    blocked,
    idRevenda 
  }

  const response = await api.get(download, { params: baseParams, responseType: 'blob' })
  return response.data
}

export function useDetailDownload() {
  return useMutation({
    mutationFn: downloadDetailData,
    onSuccess: (blob) => {
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `detalhes-${new Date().toISOString().split('T')[0]}.csv`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    },
    onError: (error) => {
      console.error('Erro ao fazer download:', error)
    }
  })
}