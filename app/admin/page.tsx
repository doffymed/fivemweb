'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Application {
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

export default function AdminPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedApp, setSelectedApp] = useState<Application | null>(null)

  useEffect(() => {
    fetchApplications()
  }, [])

  async function fetchApplications() {
    try {
      const response = await fetch('/api/admin/applications')
      if (response.ok) {
        const data = await response.json()
        setApplications(data)
      }
    } catch (error) {
      console.error('Failed to fetch applications:', error)
    } finally {
      setLoading(false)
    }
  }

  async function updateApplicationStatus(id: string, status: 'approved' | 'denied') {
    try {
      const response = await fetch(`/api/admin/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          reviewedBy: 'admin', // TODO: Add proper admin authentication
        }),
      })

      if (response.ok) {
        const updatedApp = await response.json()
        setApplications(apps => apps.map(app => (app.id === id ? updatedApp : app)))
        setSelectedApp(null)
      }
    } catch (error) {
      console.error('Failed to update application:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading applications...</p>
      </div>
    )
  }

  const pendingApps = applications.filter(app => app.status === 'pending')
  const approvedApps = applications.filter(app => app.status === 'approved')
  const deniedApps = applications.filter(app => app.status === 'denied')

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <div className="text-3xl font-bold text-blue-600">{pendingApps.length}</div>
            <p className="text-gray-600">Pending Applications</p>
          </Card>
          <Card className="p-6">
            <div className="text-3xl font-bold text-green-600">{approvedApps.length}</div>
            <p className="text-gray-600">Approved</p>
          </Card>
          <Card className="p-6">
            <div className="text-3xl font-bold text-red-600">{deniedApps.length}</div>
            <p className="text-gray-600">Denied</p>
          </Card>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {/* Pending Applications */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Pending Review</h2>
            <div className="space-y-3">
              {pendingApps.map(app => (
                <Card
                  key={app.id}
                  className={`p-4 cursor-pointer transition ${
                    selectedApp?.id === app.id
                      ? 'bg-blue-50 border-blue-500'
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedApp(app)}
                >
                  <p className="font-semibold text-gray-900">{app.name}</p>
                  <p className="text-sm text-gray-600">{app.discordUsername}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(app.submittedAt).toLocaleDateString()}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* Selected Application Details */}
          {selectedApp && (
            <div className="col-span-2">
              <Card className="p-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedApp.name}</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Discord Username</label>
                      <p className="font-medium text-gray-900">{selectedApp.discordUsername}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">Age</label>
                        <p className="font-medium text-gray-900">{selectedApp.age}</p>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-600 mb-1">Character Name</label>
                        <p className="font-medium text-gray-900">{selectedApp.characterName}</p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Character Age</label>
                      <p className="font-medium text-gray-900">{selectedApp.characterAge}</p>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Desired Role</label>
                      <p className="font-medium text-gray-900">{selectedApp.desiredRole}</p>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-600 mb-1">RP Experience</label>
                      <p className="font-medium text-gray-900">{selectedApp.rpExperience}</p>
                    </div>

                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Character Backstory</label>
                      <p className="text-gray-900 bg-gray-50 p-3 rounded">
                        {selectedApp.characterBackstory}
                      </p>
                    </div>

                    {selectedApp.status === 'pending' && (
                      <div className="flex gap-4 pt-4 border-t">
                        <Button
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => updateApplicationStatus(selectedApp.id, 'approved')}
                        >
                          Approve
                        </Button>
                        <Button
                          className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                          onClick={() => updateApplicationStatus(selectedApp.id, 'denied')}
                        >
                          Deny
                        </Button>
                      </div>
                    )}

                    {selectedApp.status !== 'pending' && (
                      <div className="pt-4 border-t">
                        <p className="text-sm text-gray-600">
                          Status: <span className="font-semibold capitalize">{selectedApp.status}</span>
                        </p>
                        {selectedApp.reviewedAt && (
                          <p className="text-sm text-gray-600">
                            Reviewed: {new Date(selectedApp.reviewedAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {!selectedApp && (
          <div className="mt-8 text-center text-gray-600">
            <p>Select an application to review</p>
          </div>
        )}
      </div>
    </div>
  )
}
