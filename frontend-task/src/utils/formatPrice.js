/**
 * Format catalog prices — backend stores amount as a number (no currency code).
 */
export function formatPrice(amount, locale = 'en') {
  const isArabic = locale.startsWith('ar')
  const value = Number(amount)
  if (!Number.isFinite(value)) return '—'

  if (isArabic) {
    return (
      new Intl.NumberFormat('ar-SA', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(value) + ' ر.س'
    )
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}
