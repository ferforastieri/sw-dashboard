import { formatCurrencyForTable } from '@/utils'

export const painterDetailColumns = [
  { key: 'pintor', title: 'Pintor', sortable: false },
  { key: 'regiao', title: 'Região', sortable: false },
  { key: 'cursos', title: 'Cursos', sortable: false },
  { key: 'aulas', title: 'Aulas', sortable: false },
  { key: 'acheSeuPintor', title: 'Ache seu Pintor', sortable: false },
  { key: 'notas', title: 'Notas', sortable: false },
  { 
    key: 'vendido', 
    title: 'R$ Vendido',
    render: (value: unknown) => formatCurrencyForTable(value as number),
    sortable: false
  },
  { key: 'qtdeVendida', title: 'Qtde Vendida', sortable: false },
  { key: 'resgates', title: 'Resgates', sortable: false },
  { 
    key: 'resgatado', 
    title: 'R$ Resgatado',
    render: (value: unknown) => formatCurrencyForTable(value as number),
    sortable: false
  }
]
