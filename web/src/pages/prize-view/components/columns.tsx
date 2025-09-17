import { Column } from '@/components/ui/paginated-table'

export const columns: Column[] = [
  { key: 'loja', title: 'Loja / Revenda' },
  { key: 'pintoresUnicos', title: 'Pintores únicos' },
  { key: 'qtdeTotal', title: 'Qtde Total' },
  { key: 'valorTotal', title: 'R$ Total' },
  { key: 'dataCadastro', title: 'Data de Cadastro' },
  { key: 'primeiroResgate', title: 'Primeiro Resgate' },
  { key: 'ultimoResgate', title: 'Último Resgate' }
]
