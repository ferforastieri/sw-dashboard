/**
 * Formata um CNPJ para o padrão 00.000.000/0000-00
 */
export function formatCNPJ(value: string): string {
  const cleanValue = value.replace(/\D/g, '')
  
  if (cleanValue.length === 0) return ''
  
  let formatted = cleanValue
  
  if (cleanValue.length > 2) {
    formatted = cleanValue.substring(0, 2) + '.' + cleanValue.substring(2)
  }
  if (cleanValue.length > 5) {
    formatted = cleanValue.substring(0, 2) + '.' + cleanValue.substring(2, 5) + '.' + cleanValue.substring(5)
  }
  if (cleanValue.length > 8) {
    formatted = cleanValue.substring(0, 2) + '.' + cleanValue.substring(2, 5) + '.' + cleanValue.substring(5, 8) + '/' + cleanValue.substring(8)
  }
  if (cleanValue.length > 12) {
    formatted = cleanValue.substring(0, 2) + '.' + cleanValue.substring(2, 5) + '.' + cleanValue.substring(5, 8) + '/' + cleanValue.substring(8, 12) + '-' + cleanValue.substring(12, 14)
  }
  
  return formatted
}

/**
 * Valida se um CNPJ é válido usando o algoritmo de validação
 */
export function validateCNPJ(cnpj: string): boolean {
  const cleanCNPJ = cnpj.replace(/\D/g, '')
  
  // Verifica se tem 14 dígitos
  if (cleanCNPJ.length !== 14) return false
  
  // Verifica se todos os dígitos são iguais (CNPJ inválido)
  if (/^(\d)\1{13}$/.test(cleanCNPJ)) return false
  
  // Validação do primeiro dígito verificador
  let sum = 0
  let weight = 5
  
  for (let i = 0; i < 12; i++) {
    sum += parseInt(cleanCNPJ[i]) * weight
    weight = weight === 2 ? 9 : weight - 1
  }
  
  const firstDigit = sum % 11 < 2 ? 0 : 11 - (sum % 11)
  
  if (parseInt(cleanCNPJ[12]) !== firstDigit) return false
  
  // Validação do segundo dígito verificador
  sum = 0
  weight = 6
  
  for (let i = 0; i < 13; i++) {
    sum += parseInt(cleanCNPJ[i]) * weight
    weight = weight === 2 ? 9 : weight - 1
  }
  
  const secondDigit = sum % 11 < 2 ? 0 : 11 - (sum % 11)
  
  return parseInt(cleanCNPJ[13]) === secondDigit
}

/**
 * Formata e valida um CNPJ, retornando o valor formatado e executando callback de erro se inválido
 */
export function formatAndValidateCNPJ(
  value: string, 
  onError?: () => void
): string {
  const formatted = formatCNPJ(value)
  const cleanValue = value.replace(/\D/g, '')
  
  // Só valida se tiver 14 dígitos completos
  if (cleanValue.length === 14) {
    if (!validateCNPJ(cleanValue)) {
      onError?.()
    }
  }
  
  return formatted
}
