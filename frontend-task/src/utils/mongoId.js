const MONGO_ID = /^[a-f\d]{24}$/i

export function isValidMongoId(value) {
  return typeof value === 'string' && MONGO_ID.test(value)
}
