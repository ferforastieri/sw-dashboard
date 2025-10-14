export function formatInteger(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === '') {
    return '0'
  }

  const numValue = typeof value === 'string' ? parseFloat(value) : value

  if (isNaN(numValue)) {
    return '0'
  }

  return parseInt(numValue.toString()).toLocaleString('pt-BR')
}

