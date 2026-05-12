import { flattenMenu } from './menuCatalog.js'

/**
 * Build display rows from persisted guest lines + menu catalog.
 */
export function buildGuestCartRows(menuData, guestLines) {
  if (!guestLines || typeof guestLines !== 'object') return []

  const flat = flattenMenu(menuData ?? [])
  const byId = new Map(flat.map((p) => [String(p._id), p]))

  const rows = []
  for (const [id, qty] of Object.entries(guestLines)) {
    const q = Math.floor(Number(qty) || 0)
    if (q <= 0) continue

    const p = byId.get(String(id))
    if (!p) {
      rows.push({
        productId: id,
        missing: true,
        quantity: q,
        unitPrice: 0,
        lineTotal: 0,
        name: '',
        arabicName: '',
        image: '',
        stock: 0,
      })
      continue
    }

    const unitPrice = Number(p.price) || 0
    const stock = Number(p.stock) || 0

    rows.push({
      productId: String(p._id),
      missing: false,
      quantity: q,
      unitPrice,
      lineTotal: unitPrice * q,
      name: p.name,
      arabicName: p.arabicName,
      image: p.image || '',
      stock,
    })
  }

  return rows
}
