/**
 * Normalize server cart `items[]` for UI rows.
 */
export function mapServerCartToRows(cart) {
  if (!cart?.items?.length) return []

  return cart.items.map((item) => {
    const p = item.product
    const prod = typeof p === 'object' && p ? p : {}
    const pid =
      prod._id != null ? String(prod._id) : String(item.product ?? '')

    const qty = Number(item.quantity) || 0
    const unit = Number(item.unitPrice) || 0
    const stock = Number(prod.stock)

    return {
      productId: pid,
      missing: false,
      name: prod.name || '—',
      arabicName: prod.arabicName || '',
      image: prod.image || '',
      unitPrice: unit,
      quantity: qty,
      stock: Number.isFinite(stock) ? stock : 0,
      lineTotal: unit * qty,
    }
  })
}
