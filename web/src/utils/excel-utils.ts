import * as XLSX from 'xlsx'

export interface Column<T = any> {
  key: string
  title: string
  dataIndex?: keyof T
  render?: (value: any, record: T, index: number) => React.ReactNode
  width?: string | number
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
}

/**
 * Gera dados formatados para Excel a partir de dados e colunas
 * @param data Array de dados para converter
 * @param columns Definição das colunas
 * @returns Array de objetos com os dados formatados
 */
export const generateExcelData = (data: any[], columns: Column<any>[]): any[] => {
  return data.map(record => {
    const row: any = {}
    columns.forEach(col => {
      const value = record[col.dataIndex || col.key]
      row[col.title] = value
    })
    return row
  })
}

/**
 * Faz download de um arquivo XLSX
 * @param data Array de dados para converter
 * @param columns Definição das colunas
 * @param filename Nome do arquivo (sem extensão)
 */
export const downloadXLSX = (data: any[], columns: Column<any>[], filename: string): void => {
  const worksheet = XLSX.utils.json_to_sheet(generateExcelData(data, columns))
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Dados')
  
  // Gerar arquivo e fazer download
  XLSX.writeFile(workbook, `${filename}.xlsx`)
}

/**
 * Gera e faz download de XLSX em uma única operação
 * @param data Array de dados para converter
 * @param columns Definição das colunas
 * @param filename Nome do arquivo (sem extensão)
 */
export const generateAndDownloadXLSX = (
  data: any[], 
  columns: Column<any>[], 
  filename: string
): void => {
  downloadXLSX(data, columns, filename)
}
