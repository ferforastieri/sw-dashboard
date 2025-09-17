import { Column } from '@/components/ui/paginated-table'

export const columns: Column[] = [
  { key: 'loja', title: 'Loja / Revenda' },
  { key: 'cnpj', title: 'CNPJ' },
  { key: 'regiao', title: 'Região' },
  { key: 'pintoresClube', title: 'Pintores no Clube' },
  { key: 'enviouNf', title: 'Enviou NF' },
  { key: 'enviouVoucher', title: 'Enviou Voucher' },
  { key: 'acheSeuPintor', title: 'Ache Seu Pintor' },
  { key: 'swProCursos', title: 'SW PRO Cursos' }
]
