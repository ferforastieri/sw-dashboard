import { Column } from '@/components/ui/paginated-table'
import { formatCNPJ } from '@/utils'

export const columns: Column[] = [
  { key: 'store', title: 'Loja / Revenda', dataIndex: 'store' },
  { 
    key: 'cnpj', 
    title: 'CNPJ', 
    dataIndex: 'cnpj',
    render: (value) => formatCNPJ(value)
  },
  { key: 'region', title: 'Região', dataIndex: 'region' },
  { key: 'paintersInClub', title: 'Pintores no Clube', dataIndex: 'paintersInClub' },
  { key: 'sentNf', title: 'Envio NF', dataIndex: 'sentNf' },
  { key: 'sentVoucher', title: 'Enviou Voucher', dataIndex: 'sentVoucher' },
  { key: 'findYourPainter', title: 'Ache seu Pintor', dataIndex: 'findYourPainter' },
  { key: 'swProCourses', title: 'SW Pro Cursos', dataIndex: 'swProCourses' }
]
