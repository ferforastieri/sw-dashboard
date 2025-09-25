import { Column } from '@/components/ui/paginated-table'
import { formatCurrencyForTable } from '@/utils'

export const columns: Column[] = [
  { key: 'store', title: 'Loja / Revenda', dataIndex: 'store' },
  { key: 'registered', title: 'Pintores Cadastrados', dataIndex: 'registered' },
  { key: 'courses', title: 'Cursos Completados', dataIndex: 'courses' },
  { key: 'findYourPainter', title: 'Ache Seu Pintor', dataIndex: 'findYourPainter' },
  { key: 'notes', title: 'Notas Enviadas', dataIndex: 'notes' },
  { 
    key: 'sold', 
    title: 'R$ Vendido', 
    dataIndex: 'sold',
    render: (value) => formatCurrencyForTable(value)
  },
  { key: 'quantitySold', title: 'Qtde Vendida', dataIndex: 'quantitySold' },
  { key: 'redeemed', title: 'Resgatados', dataIndex: 'redeemed' }
]
