/**
 * Catalog rating display — prefers backend `ratingAvg` / `reviewCount` when present.
 */
export function deriveRating(productId, product) {
  const avg = product?.ratingAvg
  const count = product?.reviewCount
  if (
    avg != null &&
    Number.isFinite(Number(avg)) &&
    count != null &&
    Number.isFinite(Number(count))
  ) {
    return {
      score: Math.round(Number(avg) * 10) / 10,
      reviews: Math.max(0, Math.round(Number(count))),
    }
  }

  const s = String(productId ?? '')
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) >>> 0
  }
  const score = Math.round((4 + (h % 10) / 10) * 10) / 10
  const reviews = 24 + (h % 180)
  return { score, reviews }
}

/**
 * Flatten GET /menu payload (categories with nested products).
 */
export function flattenMenu(menu) {
  if (!Array.isArray(menu)) return []

  const rows = []
  for (const cat of menu) {
    const products = cat.products || []
    const cid = cat._id?.toString?.() ?? String(cat._id)
    for (const p of products) {
      rows.push({
        ...p,
        categoryId: cid,
        categoryName: cat.name,
        categoryArabicName: cat.arabicName,
      })
    }
  }
  return rows
}

export function filterCatalog(products, { categoryId, search }) {
  let list = products

  if (categoryId) {
    list = list.filter((p) => String(p.categoryId) === String(categoryId))
  }

  const q = String(search ?? '').trim().toLowerCase()
  if (q) {
    list = list.filter((p) => {
      const blob = [
        p.name,
        p.arabicName,
        p.description,
        p.arabicDescription,
        p.categoryName,
        p.categoryArabicName,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return blob.includes(q)
    })
  }

  return list
}
