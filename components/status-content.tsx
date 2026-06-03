'use client'

import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getDiscordAvatarUrl } from '@/lib/discord-auth'

interface ApplicationData {
  id: string
  discordId: string
  discordUsername: string
  discordAvatar: string | null
  name: string
  age?: string
  characterName?: string
  characterAge?: string
  characterBackstory?: string
  desiredRole?: string
  rpExperience?: string
  status: 'pending' | 'approved' | 'denied'
  submittedAt: string
  reviewedAt?: string
  reviewedBy?: string
}

export function StatusContent() {
  const { user, loading, isAuthenticated, logout } = useAuth()
  const router = useRouter()
  const [applicationData, setApplicationData] = useState<ApplicationData | null>(null)
  const [appLoading, setAppLoading] = useState(true)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  useEffect(() => {
    if (user?.id) {
      fetchApplicationStatus()
    }
  }, [user])

  async function fetchApplicationStatus() {
    try {
      const response = await fetch(`/api/applications/${user?.id}`)
      if (response.ok) {
        const data = await response.json()
        setApplicationData(data)
      }
    } catch (error) {
      console.error('Failed to fetch application:', error)
    } finally {
      setAppLoading(false)
    }
  }

  if (loading || appLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <Card className="w-full max-w-2xl p-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your status...</p>
          </div>
        </Card>
      </div>
    )
  }

  const avatarUrl = user ? getDiscordAvatarUrl(user.id, user.avatar) : ''

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Application Status</h1>
          <Button variant="outline" onClick={logout}>
            Logout
          </Button>
        </div>

        {/* User Info Card */}
        <Card className="mb-6 p-6">
          <div className="flex items-center gap-4 mb-6">
            <img
              src={avatarUrl}
              alt={user?.username}
              className="w-16 h-16 rounded-full"
            />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{user?.username}</h2>
              <p className="text-gray-600">Discord ID: {user?.id}</p>
            </div>
          </div>
        </Card>

        {/* Application Status */}
        {applicationData ? (
          <Card className="p-6">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Your Application</h3>
                <div
                  className={`px-4 py-2 rounded-full font-semibold ${
                    applicationData.status === 'approved'
                      ? 'bg-green-100 text-green-800'
                      : applicationData.status === 'denied'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {applicationData.status.charAt(0).toUpperCase() + applicationData.status.slice(1)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Name</label>
                  <p className="text-gray-900 font-medium">{applicationData.name}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Age</label>
                  <p className="text-gray-900 font-medium">{applicationData.age || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Character Name</label>
                  <p className="text-gray-900 font-medium">{applicationData.characterName || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Character Age</label>
                  <p className="text-gray-900 font-medium">{applicationData.characterAge || 'N/A'}</p>
                </div>
              </div>

              {applicationData.characterBackstory && (
                <div className="mb-6">
                  <label className="block text-sm text-gray-600 mb-2">Character Backstory</label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded">{applicationData.characterBackstory}</p>
                </div>
              )}

              {applicationData.desiredRole && (
                <div className="mb-6">
                  <label className="block text-sm text-gray-600 mb-1">Desired Role</label>
                  <p className="text-gray-900 font-medium">{applicationData.desiredRole}</p>
                </div>
              )}

              <div className="border-t pt-4">
                <p className="text-sm text-gray-500">
                  Submitted on {new Date(applicationData.submittedAt).toLocaleDateString()}
                </p>
                {applicationData.reviewedAt && (
                  <p className="text-sm text-gray-500">
                    Reviewed on {new Date(applicationData.reviewedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>

            {applicationData.status === 'pending' && (
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() => router.push('/application')}
              >
                Edit Application
              </Button>
            )}
          </Card>
        ) : (
          <Card className="p-6 text-center">
            <p className="text-gray-600 mb-4">You haven&apos;t submitted an application yet.</p>
            <Button
              className="bg-indigo-600 hover:bg-indigo-700"
              onClick={() => router.push('/application')}
            >
              Submit Application
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}
