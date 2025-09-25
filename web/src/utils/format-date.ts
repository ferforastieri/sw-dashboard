/**
 * Formata uma data para exibição
 * @param date - Data (string, Date, ou timestamp)
 * @param options - Opções de formatação
 * @returns String formatada
 */
export function formatDate(
  date: string | Date | number | null | undefined,
  options: {
    format?: 'short' | 'medium' | 'long' | 'full' | 'time' | 'datetime' | 'custom'
    customFormat?: string
    locale?: string
    timezone?: string
    showTime?: boolean
    showSeconds?: boolean
    relative?: boolean
  } = {}
): string {
  const {
    format = 'medium',
    customFormat,
    locale = 'pt-BR',
    timezone = 'America/Sao_Paulo',
    showTime = false,
    showSeconds = false,
    relative = false
  } = options

  // Se não há data ou é null/undefined
  if (date === null || date === undefined || date === '') {
    return 'Data não disponível'
  }

  let dateObj: Date

  // Converte para Date object
  if (typeof date === 'string') {
    dateObj = new Date(date)
  } else if (typeof date === 'number') {
    dateObj = new Date(date)
  } else {
    dateObj = date
  }

  // Se não é uma data válida
  if (isNaN(dateObj.getTime())) {
    return 'Data inválida'
  }

  // Formatação relativa (ex: "há 2 dias")
  if (relative) {
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000)
    
    if (diffInSeconds < 60) {
      return 'agora'
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60)
      return `há ${minutes} minuto${minutes > 1 ? 's' : ''}`
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600)
      return `há ${hours} hora${hours > 1 ? 's' : ''}`
    } else if (diffInSeconds < 2592000) {
      const days = Math.floor(diffInSeconds / 86400)
      return `há ${days} dia${days > 1 ? 's' : ''}`
    } else if (diffInSeconds < 31536000) {
      const months = Math.floor(diffInSeconds / 2592000)
      return `há ${months} mês${months > 1 ? 'es' : ''}`
    } else {
      const years = Math.floor(diffInSeconds / 31536000)
      return `há ${years} ano${years > 1 ? 's' : ''}`
    }
  }

  // Formatação customizada
  if (format === 'custom' && customFormat) {
    return dateObj.toLocaleDateString(locale, {
      timeZone: timezone,
      ...parseCustomFormat(customFormat)
    })
  }

  // Formatações predefinidas
  const formatOptions: Intl.DateTimeFormatOptions = {
    timeZone: timezone
  }

  switch (format) {
    case 'short':
      formatOptions.day = '2-digit'
      formatOptions.month = '2-digit'
      formatOptions.year = '2-digit'
      break
    case 'medium':
      formatOptions.day = '2-digit'
      formatOptions.month = 'short'
      formatOptions.year = 'numeric'
      break
    case 'long':
      formatOptions.day = '2-digit'
      formatOptions.month = 'long'
      formatOptions.year = 'numeric'
      break
    case 'full':
      formatOptions.weekday = 'long'
      formatOptions.day = '2-digit'
      formatOptions.month = 'long'
      formatOptions.year = 'numeric'
      break
    case 'time':
      formatOptions.hour = '2-digit'
      formatOptions.minute = '2-digit'
      if (showSeconds) {
        formatOptions.second = '2-digit'
      }
      break
    case 'datetime':
      formatOptions.day = '2-digit'
      formatOptions.month = '2-digit'
      formatOptions.year = 'numeric'
      formatOptions.hour = '2-digit'
      formatOptions.minute = '2-digit'
      if (showSeconds) {
        formatOptions.second = '2-digit'
      }
      break
  }

  // Adiciona hora se solicitado
  if (showTime && format !== 'time' && format !== 'datetime') {
    formatOptions.hour = '2-digit'
    formatOptions.minute = '2-digit'
    if (showSeconds) {
      formatOptions.second = '2-digit'
    }
  }

  return dateObj.toLocaleDateString(locale, formatOptions)
}

/**
 * Formata data para exibição em tabelas
 * @param date - Data
 * @returns String formatada para tabela
 */
export function formatDateForTable(date: string | Date | number | null | undefined): string {
  return formatDate(date, { format: 'short' })
}

/**
 * Formata data para exibição em cards
 * @param date - Data
 * @returns String formatada para card
 */
export function formatDateForCard(date: string | Date | number | null | undefined): string {
  return formatDate(date, { format: 'medium' })
}

/**
 * Formata data para exibição em gráficos
 * @param date - Data
 * @returns String formatada para gráfico
 */
export function formatDateForChart(date: string | Date | number | null | undefined): string {
  return formatDate(date, { format: 'short' })
}

/**
 * Formata data para exibição em tooltips
 * @param date - Data
 * @returns String formatada para tooltip
 */
export function formatDateForTooltip(date: string | Date | number | null | undefined): string {
  return formatDate(date, { format: 'long', showTime: true })
}

/**
 * Formata data para exibição relativa
 * @param date - Data
 * @returns String formatada relativa
 */
export function formatDateRelative(date: string | Date | number | null | undefined): string {
  return formatDate(date, { relative: true })
}

/**
 * Formata data para exibição com hora
 * @param date - Data
 * @returns String formatada com hora
 */
export function formatDateTime(date: string | Date | number | null | undefined): string {
  return formatDate(date, { format: 'datetime' })
}

/**
 * Formata data para exibição de período
 * @param startDate - Data inicial
 * @param endDate - Data final
 * @returns String formatada do período
 */
export function formatDateRange(
  startDate: string | Date | number | null | undefined,
  endDate: string | Date | number | null | undefined
): string {
  const start = formatDate(startDate, { format: 'short' })
  const end = formatDate(endDate, { format: 'short' })
  return `${start} - ${end}`
}

/**
 * Parse custom format string to Intl.DateTimeFormatOptions
 * @param format - Custom format string
 * @returns Intl.DateTimeFormatOptions
 */
function parseCustomFormat(format: string): Intl.DateTimeFormatOptions {
  const options: Intl.DateTimeFormatOptions = {}
  
  if (format.includes('dd')) options.day = '2-digit'
  if (format.includes('d')) options.day = 'numeric'
  if (format.includes('MM')) options.month = '2-digit'
  if (format.includes('M')) options.month = 'numeric'
  if (format.includes('MMMM')) options.month = 'long'
  if (format.includes('MMM')) options.month = 'short'
  if (format.includes('yyyy')) options.year = 'numeric'
  if (format.includes('yy')) options.year = '2-digit'
  if (format.includes('HH')) options.hour = '2-digit'
  if (format.includes('H')) options.hour = 'numeric'
  if (format.includes('mm')) options.minute = '2-digit'
  if (format.includes('m')) options.minute = 'numeric'
  if (format.includes('ss')) options.second = '2-digit'
  if (format.includes('s')) options.second = 'numeric'
  
  return options
}
