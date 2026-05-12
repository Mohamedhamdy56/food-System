/**
 * Normalize Axios / fetch-style errors from `{ success, message, details }` API envelopes.
 * @param {unknown} err
 * @param {string} fallback
 */
export function getApiErrorMessage(err, fallback) {
  const e = err && typeof err === 'object' ? err : null
  const data =
    e && 'response' in e && e.response?.data && typeof e.response.data === 'object'
      ? e.response.data
      : null

  if (data && typeof data.message === 'string' && data.message.trim()) {
    const base = data.message.trim()
    if (Array.isArray(data.details) && data.details.length > 0) {
      const parts = data.details
        .map((d) => (d && typeof d === 'object' ? d.message || d.msg : null))
        .filter((x) => typeof x === 'string' && x.trim())
      if (parts.length) return `${base}: ${parts.join(' ')}`
    }
    return base
  }

  if (e && 'message' in e && typeof e.message === 'string') {
    const m = e.message
    if (m === 'Network Error' || m === 'Request aborted') {
      return fallback
    }
    return m
  }

  return fallback
}

/**
 * @param {unknown} err
 */
export function isNetworkError(err) {
  if (!err || typeof err !== 'object') return false
  if (!('response' in err) || err.response == null) return true
  return false
}
