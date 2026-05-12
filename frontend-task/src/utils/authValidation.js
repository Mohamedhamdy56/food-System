const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(value, requiredMsg, invalidMsg) {
  const v = String(value ?? '').trim()
  if (!v) return requiredMsg
  if (!EMAIL_RE.test(v)) return invalidMsg
  return ''
}

export function validatePassword(value, min = 8, requiredMsg, weakMsg) {
  const v = String(value ?? '')
  if (!v) return requiredMsg
  if (v.length < min) return weakMsg
  return ''
}

export function validateName(value, requiredMsg, shortMsg, min = 2) {
  const v = String(value ?? '').trim()
  if (!v) return requiredMsg
  if (v.length < min) return shortMsg
  return ''
}

export function validateOtp(value, invalidMsg) {
  const v = String(value ?? '').trim().replace(/\s/g, '')
  if (!/^\d{6}$/.test(v)) return invalidMsg
  return ''
}

export function validatePasswordConfirm(pw, confirm, mismatchMsg) {
  if (String(pw) !== String(confirm)) return mismatchMsg
  return ''
}
