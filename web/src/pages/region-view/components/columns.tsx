import { Column } from '@/components/ui/paginated-table'
import { formatCurrencyForTable } from '@/utils'

export const columns: Column[] = [
  { key: 'regiao', title: 'Região' },
  { key: 'cadastrados', title: 'Cadastrados' },
  { key: 'cursos', title: 'Cursos' },
  { key: 'aulas', title: 'Aulas' },
  { key: 'acheSeuPintor', title: 'Ache seu Pintor' },
  { key: 'notas', title: 'Notas' },
  { 
    key: 'vendido', 
    title: 'R$ Vendido',
    render: (value) => formatCurrencyForTable(value)
  },
  { key: 'qtdeVendida', title: 'Qtde Vendida' },
  { key: 'resgataram', title: 'Resgataram' },
  { 
    key: 'resgatado', 
    title: 'R$ Resgatado',
    render: (value) => formatCurrencyForTable(value)
  }
]
