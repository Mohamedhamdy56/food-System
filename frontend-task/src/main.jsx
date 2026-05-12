import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import './i18n/index.js'
import './index.css'
import { queryClient } from './services/queryClient.js'
import { router } from './routes/index.js'
import { AuthBootstrap } from './components/common/AuthBootstrap.jsx'
import { GlobalFetchingIndicator } from './components/common/GlobalFetchingIndicator.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthBootstrap />
      <GlobalFetchingIndicator />
      <RouterProvider router={router} />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1f2937',
            color: '#fff7ed',
            borderRadius: '9999px',
            padding: '12px 18px',
          },
          success: { iconTheme: { primary: '#ff7a00', secondary: '#fff' } },
        }}
      />
    </QueryClientProvider>
  </StrictMode>
)
