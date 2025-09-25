import { formatCurrencyForTable } from '@/utils'

export const painterDetailColumns = [
  { key: 'pintor', title: 'Pintor' },
  { key: 'regiao', title: 'Região' },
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
  { key: 'resgates', title: 'Resgates' },
  { 
    key: 'resgatado', 
    title: 'R$ Resgatado',
    render: (value) => formatCurrencyForTable(value)
  }
]
