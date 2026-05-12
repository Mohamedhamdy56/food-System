import axios from 'axios'
import toast from 'react-hot-toast'
import i18n from '../../i18n/index.js'
import { useAuthStore } from '../../store/authStore.js'
import { getApiErrorMessage, isNetworkError } from '../../utils/apiError.js'

/**
 * Base URL for the backend API (`VITE_API_URL` or same-origin `/api/v1` proxy).
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '/api/v1'

/**
 * Axios instance used across the app.
 *
 * - **JWT**: Request interceptor reads `token` from Zustand `authStore` and sets `Authorization: Bearer …`.
 * - **Cookies**: `withCredentials: true` for cookie-based sessions if the API uses them.
 * - **Errors**: Interceptor toasts **network** failures and **401** (session cleared). Other statuses are surfaced by React Query / mutation handlers (avoid duplicate toasts). Opt-out: `{ skipGlobalErrorHandler: true }` on the request config.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

function isAuthFlowUrl(url) {
  if (typeof url !== 'string') return false
  return (
    url.includes('/auth/login') ||
    url.includes('/auth/register') ||
    url.includes('/auth/forgot-password') ||
    url.includes('/auth/verify-otp') ||
    url.includes('/auth/reset-password')
  )
}

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    const cfg = error.config ?? {}
    if (cfg.skipGlobalErrorHandler) {
      return Promise.reject(error)
    }

    const status = error.response?.status
    const url = cfg.url

    const networkFallback = i18n.t('errors.network', {
      defaultValue: 'Unable to reach the server. Check your connection.',
    })

    if (isNetworkError(error)) {
      const msg = getApiErrorMessage(error, networkFallback)
      toast.error(msg)
      return Promise.reject(error)
    }

    const message = getApiErrorMessage(
      error,
      i18n.t('errors.unexpected', { defaultValue: 'Something went wrong' })
    )

    if (import.meta.env.DEV && status && status >= 500) {
      console.error('[API]', cfg.method, url, message, error)
    }

    if (status === 401 && !isAuthFlowUrl(url)) {
      useAuthStore.getState().logout()
      toast.error(message)
    }

    return Promise.reject(error)
  }
)
