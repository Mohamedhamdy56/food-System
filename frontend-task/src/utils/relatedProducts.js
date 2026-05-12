/**
 * Pick up to `limit` other products in the same category (from flattened menu rows).
 */
export function getRelatedProducts(flatProducts, currentId, categoryId, limit = 4) {
  if (!Array.isArray(flatProducts) || !currentId) return []

  const cid = categoryId != null ? String(categoryId) : ''
  const pid = String(currentId)

  return flatProducts
    .filter((p) => String(p._id) !== pid)
    .filter((p) => (cid ? String(p.categoryId) === cid : true))
    .slice(0, limit)
}
