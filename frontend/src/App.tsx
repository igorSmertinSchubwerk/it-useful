import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { AppRoutes } from './routes/AppRoutes'
import { I18nProvider } from './i18n/I18nProvider'
import { AuthProvider } from './features/auth/AuthProvider'
import { CropProvider } from './features/images/CropProvider'

export default function App({
  authenticationEnabled,
}: {
  authenticationEnabled?: boolean
}) {
  const [queryClient] = useState(() => new QueryClient())
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <AuthProvider enabled={authenticationEnabled}>
          <CropProvider>
            <AppRoutes />
          </CropProvider>
        </AuthProvider>
      </I18nProvider>
    </QueryClientProvider>
  )
}
