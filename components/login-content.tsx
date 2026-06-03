'use client'

import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export function LoginContent() {
  const { isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const error = searchParams.get('error')

  useEffect(() => {
    if (isAuthenticated && !loading) {
      router.push('/status')
    }
  }, [isAuthenticated, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <Card className="w-full max-w-md p-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Basic Roleplay</h1>
          <p className="text-gray-600">Join our community</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">Error: {decodeURIComponent(error)}</p>
          </div>
        )}

        <div className="space-y-4">
          <p className="text-gray-600 text-sm">
            Sign in with your Discord account to check your application status or submit a new
            application.
          </p>

          <a href="/api/auth/authorize">
            <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.3671a19.8062 19.8062 0 00-4.8851-1.5152.074.074 0 00-.0784.0371c-.211.3753-.444.8635-.607 1.25.6304.0933 1.2588.228 1.8736.42a.077.077 0 01.0076.1259c-.1258.1968-.2555.4069-.3838.6124a.07.07 0 01-.0638.0353c-3.196.5248-6.8714.5248-10.0378 0a.070.070 0 01-.062-.0365c-.1213-.2056-.2505-.4156-.3829-.6109a.078.078 0 01.0084-.1257 12.7900 12.7900 0 011.873-.42a.077.077 0 00.0742-.0372c.164-.4286.396-.9133.609-1.2932a.076.076 0 00-.0784-.0371 19.7892 19.7892 0 00-4.8854 1.515.077.077 0 00-.0378.0958c.5005 7.4886 3.748 14.7503 8.5441 14.7503 4.7286 0 7.9979-7.1286 8.3652-14.7433a.077.077 0 00-.0364-.0954z" />
              </svg>
              Login with Discord
            </Button>
          </a>

          <p className="text-gray-500 text-xs text-center mt-6">
            By logging in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </Card>
    </div>
  )
}
