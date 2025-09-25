/**
 * Formata um valor monetário para exibição
 * @param value - Valor monetário
 * @param options - Opções de formatação
 * @returns String formatada
 */
export function formatCurrency(
  value: number | string | null | undefined,
  options: {
    showSymbol?: boolean
    symbol?: string
    decimals?: number
    compact?: boolean
    locale?: string
  } = {}
): string {
  const {
    showSymbol = true,
    symbol = 'R$',
    decimals = 2,
    compact = false,
    locale = 'pt-BR'
  } = options

  // Se não há valor ou é null/undefined
  if (value === null || value === undefined || value === '') {
    return showSymbol ? `${symbol} 0,00` : '0,00'
  }

  // Converte para número
  let numValue: number;
  
  if (typeof value === 'string') {
    // Remove símbolos de moeda e espaços para extrair apenas o número
    const cleanValue = value.replace(/[R$\s]/g, '').replace(',', '.');
    numValue = parseFloat(cleanValue);
    console.log('🔍 [formatCurrency] String limpa:', cleanValue, 'Valor convertido:', numValue);
  } else {
    numValue = value;
  }

  // Se não é um número válido
  if (isNaN(numValue)) {
    console.log('🔍 [formatCurrency] Valor não é um número válido, retornando 0,00');
    return showSymbol ? `${symbol} 0,00` : '0,00'
  }

  // Formatação compacta para valores grandes
  if (compact && Math.abs(numValue) >= 1000) {
    if (Math.abs(numValue) >= 1000000) {
      const formatted = (numValue / 1000000).toFixed(1)
      return showSymbol ? `${symbol} ${formatted}M` : `${formatted}M`
    } else if (Math.abs(numValue) >= 1000) {
      const formatted = (numValue / 1000).toFixed(1)
      return showSymbol ? `${symbol} ${formatted}k` : `${formatted}k`
    }
  }

  // Formatação normal
  const formatted = numValue.toLocaleString(locale, {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })

  // Remove o símbolo R$ se não deve ser mostrado
  if (!showSymbol) {
    return formatted.replace('R$', '').trim()
  }

  return formatted
}

/**
 * Formata valor monetário para exibição em tabelas
 * @param value - Valor monetário
 * @returns String formatada para tabela
 */
export function formatCurrencyForTable(value: number | string | null | undefined): string {
  return formatCurrency(value, { showSymbol: true, symbol: 'R$', compact: true })
}

/**
 * Formata valor monetário para exibição em cards
 * @param value - Valor monetário
 * @returns String formatada para card
 */
export function formatCurrencyForCard(value: number | string | null | undefined): string {
  console.log('🔍 [formatCurrencyForCard] Valor recebido:', value, 'Tipo:', typeof value);
  const result = formatCurrency(value, { showSymbol: true, symbol: 'R$', compact: false });
  console.log('🔍 [formatCurrencyForCard] Resultado:', result);
  return result;
}

/**
 * Formata valor monetário para exibição em gráficos
 * @param value - Valor monetário
 * @returns String formatada para gráfico
 */
export function formatCurrencyForChart(value: number | string | null | undefined): string {
  return formatCurrency(value, { showSymbol: false, compact: true })
}

/**
 * Formata valor monetário para exibição em tooltips
 * @param value - Valor monetário
 * @returns String formatada para tooltip
 */
export function formatCurrencyForTooltip(value: number | string | null | undefined): string {
  return formatCurrency(value, { showSymbol: true, symbol: 'R$', compact: false })
}

/**
 * Formata valor monetário para exibição em resumos
 * @param value - Valor monetário
 * @returns String formatada para resumo
 */
export function formatCurrencyForSummary(value: number | string | null | undefined): string {
  return formatCurrency(value, { showSymbol: true, symbol: 'R$', compact: true })
}
