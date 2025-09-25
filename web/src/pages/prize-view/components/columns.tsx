import { Column } from '@/components/ui/paginated-table'
import { formatDateForTable, formatCurrencyForTable } from '@/utils'

export const columns: Column[] = [
  { key: 'loja', title: 'Loja / Revenda' },
  { key: 'pintoresUnicos', title: 'Pintores únicos' },
  { key: 'qtdeTotal', title: 'Qtde Total' },
  { 
    key: 'valorTotal', 
    title: 'R$ Total',
    render: (value) => formatCurrencyForTable(value)
  },
  { 
    key: 'dataCadastro', 
    title: 'Data de Cadastro',
    render: (value) => formatDateForTable(value)
  },
  { 
    key: 'primeiroResgate', 
    title: 'Primeiro Resgate',
    render: (value) => formatDateForTable(value)
  },
  { 
    key: 'ultimoResgate', 
    title: 'Último Resgate',
    render: (value) => formatDateForTable(value)
  }
]
