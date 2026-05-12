/** Happy-path fulfilment statuses (matches backend ORDER_STATUS subset). */
export const ORDER_PIPELINE = [
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'ON_THE_WAY',
  'DELIVERED',
]

/** Full set including terminal states (admin status controls). */
export const ALL_ORDER_STATUSES = [...ORDER_PIPELINE, 'CANCELLED']

export function pipelineIndex(status) {
  if (!status || status === 'CANCELLED') return -1
  const i = ORDER_PIPELINE.indexOf(status)
  return i >= 0 ? i : 0
}

export function isPipelineStatus(status) {
  return ORDER_PIPELINE.includes(status)
}
