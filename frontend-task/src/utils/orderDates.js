export function formatDateTime(iso, locale = 'en') {
  if (!iso) return ''
  try {
    const loc = locale?.startsWith('ar') ? 'ar-SA' : 'en-US'
    return new Intl.DateTimeFormat(loc, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso))
  } catch {
    return String(iso)
  }
}

/** Latest event timestamp for a status in tracking.timeline */
export function pickTimelineDate(timeline, status) {
  if (!Array.isArray(timeline)) return null
  const matches = timeline.filter((e) => e.orderStatus === status)
  if (!matches.length) return null
  const last = matches[matches.length - 1]
  return last.at || last.createdAt || null
}
