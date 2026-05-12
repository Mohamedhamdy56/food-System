import { QueryClient } from '@tanstack/react-query'

/**
 * Shared React Query client — use with `QueryClientProvider`.
 * Server state lives here; JWT lives in Zustand (`authStore`) and is attached by `apiClient`.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: import.meta.env.PROD,
      refetchOnReconnect: true,
      /** Keep errors in state for `isError` / UI; global UX uses Axios interceptor + toasts. */
      throwOnError: false,
    },
    mutations: {
      retry: 0,
      throwOnError: false,
    },
  },
})
