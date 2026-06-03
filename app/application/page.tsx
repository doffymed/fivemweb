'use client'

import { AuthProvider } from '@/lib/auth-context'
import ApplicationForm from '@/components/application-form'

export default function ApplicationPage() {
  return (
    <AuthProvider>
      <ApplicationForm />
    </AuthProvider>
  )
}
