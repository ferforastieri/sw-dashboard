/**
 * Formata um número de pontos para exibição
 * @param points - Número de pontos
 * @param options - Opções de formatação
 * @returns String formatada
 */
export function formatPoints(
  points: number | string | null | undefined,
  options: {
    showUnit?: boolean
    unit?: string
    decimals?: number
    compact?: boolean
  } = {}
): string {
  const {
    showUnit = true,
    unit = 'pts',
    decimals = 0,
    compact = false
  } = options

  if (points === null || points === undefined || points === '') {
    return showUnit ? `0 ${unit}` : '0'
  }

  const numPoints = typeof points === 'string' ? parseFloat(points) : points

  if (isNaN(numPoints)) {
    return showUnit ? `0 ${unit}` : '0'
  }

  if (compact && numPoints >= 1000) {
    if (numPoints >= 1000000) {
      const formatted = (numPoints / 1000000).toFixed(1)
      return showUnit ? `${formatted}M ${unit}` : `${formatted}M`
    } else if (numPoints >= 1000) {
      const formatted = (numPoints / 1000).toFixed(1)
      return showUnit ? `${formatted}k ${unit}` : `${formatted}k`
    }
  }

  const formatted = numPoints.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })

  return showUnit ? `${formatted} ${unit}` : formatted
}

/**
 * Formata pontos para exibição em tabelas
 * @param points - Número de pontos
 * @returns String formatada para tabela
 */
export function formatPointsForTable(points: number | string | null | undefined): string {
  return formatPoints(points, { showUnit: true, unit: 'pts', compact: true })
}

/**
 * Formata pontos para exibição em cards
 * @param points - Número de pontos
 * @returns String formatada para card
 */
export function formatPointsForCard(points: number | string | null | undefined): string {
  return formatPoints(points, { showUnit: true, unit: 'pts', compact: false })
}

/**
 * Formata pontos para exibição em gráficos
 * @param points - Número de pontos
 * @returns String formatada para gráfico
 */
export function formatPointsForChart(points: number | string | null | undefined): string {
  return formatPoints(points, { showUnit: false, compact: true })
}
