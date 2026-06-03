'use client'

import { useState, useEffect } from 'react'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import type { DiscordUser } from '@/lib/discord-auth'

interface FormData {
  name: string
  age: string
  characterName: string
  characterAge: string
  characterBackstory: string
  desiredRole: string
  rpExperience: string
}

export default function ApplicationForm() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [formData, setFormData] = useState<FormData>({
    name: '',
    age: '',
    characterName: '',
    characterAge: '',
    characterBackstory: '',
    desiredRole: '',
    rpExperience: ''
  })

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  const [formLoading, setFormLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const validateForm = (): boolean => {
    if (!formData.name.trim()) { setError('Full name is required'); return false }
    if (!formData.age || parseInt(formData.age) < 13) { setError('You must be at least 13 years old'); return false }
    if (!formData.characterName.trim()) { setError('Character name is required'); return false }
    if (!formData.characterAge || parseInt(formData.characterAge) < 1) { setError('Valid character age is required'); return false }
    if (formData.characterBackstory.length < 50) { setError('Character backstory must be at least 50 characters'); return false }
    if (!formData.desiredRole) { setError('Please select a desired role'); return false }
    if (!formData.rpExperience) { setError('Please select your RP experience level'); return false }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!validateForm()) return

    setFormLoading(true)
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) throw new Error('Failed to submit application')
      setSubmitted(true)
      setTimeout(() => {
        router.push('/status')
      }, 2000)
    } catch (err) {
      setError('An error occurred while submitting your application. Please try again.')
    } finally {
      setFormLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-neutral-950 pt-24 pb-16 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-neutral-900/50 border border-green-500/50 rounded-lg p-12 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Application Submitted!</h2>
            <p className="text-neutral-400 text-lg mb-6">
              Thank you for applying to Sirius RP. Our admin team will review your application and contact you on Discord within 24-48 hours.
            </p>
            <p className="text-neutral-500 text-sm">
              Application ID will be sent to you via Discord
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-950 pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-neutral-300">Apply to </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              Sirius RP
            </span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Complete the application below and join our premium roleplay community. Our admin team will review your application and contact you shortly.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Personal Information Section */}
          <div className="bg-neutral-900/30 border border-neutral-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-cyan-500/30 flex items-center justify-center text-cyan-400 text-sm font-bold">1</span>
              Personal Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-neutral-300 text-sm font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-500 focus:border-cyan-500 focus:outline-none transition"
                />
              </div>
              <div>
                <label className="block text-neutral-300 text-sm font-semibold mb-2">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="18"
                  min="13"
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-500 focus:border-cyan-500 focus:outline-none transition"
                />
              </div>
            </div>
            <div className="mt-6">
              <label className="block text-neutral-300 text-sm font-semibold mb-2">Discord Username</label>
              <input
                type="text"
                value={user?.username || ''}
                disabled
                className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-4 py-3 text-neutral-400 placeholder-neutral-500 cursor-not-allowed"
              />
              <p className="text-neutral-500 text-xs mt-1">Auto-filled from your Discord account</p>
            </div>
          </div>

          {/* Character Information Section */}
          <div className="bg-neutral-900/30 border border-neutral-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-500/30 flex items-center justify-center text-blue-400 text-sm font-bold">2</span>
              Character Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-neutral-300 text-sm font-semibold mb-2">Character Name</label>
                <input
                  type="text"
                  name="characterName"
                  value={formData.characterName}
                  onChange={handleChange}
                  placeholder="Marcus Kane"
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-500 focus:border-cyan-500 focus:outline-none transition"
                />
              </div>
              <div>
                <label className="block text-neutral-300 text-sm font-semibold mb-2">Character Age</label>
                <input
                  type="number"
                  name="characterAge"
                  value={formData.characterAge}
                  onChange={handleChange}
                  placeholder="28"
                  min="1"
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-500 focus:border-cyan-500 focus:outline-none transition"
                />
              </div>
            </div>
            <div className="mt-6">
              <label className="block text-neutral-300 text-sm font-semibold mb-2">Character Backstory (min 50 characters)</label>
              <textarea
                name="characterBackstory"
                value={formData.characterBackstory}
                onChange={handleChange}
                placeholder="Tell us the story of your character. Where are they from? What brings them to the city? What are their goals and motivations?"
                rows={5}
                className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-500 focus:border-cyan-500 focus:outline-none transition resize-none"
              />
              <div className="text-neutral-500 text-sm mt-2">
                {formData.characterBackstory.length} / 50+ characters
              </div>
            </div>
          </div>

          {/* Role & Experience Section */}
          <div className="bg-neutral-900/30 border border-neutral-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-purple-500/30 flex items-center justify-center text-purple-400 text-sm font-bold">3</span>
              Role & Experience
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-neutral-300 text-sm font-semibold mb-2">Desired Role</label>
                <select
                  name="desiredRole"
                  value={formData.desiredRole}
                  onChange={handleChange}
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none transition"
                >
                  <option value="">Select a role...</option>
                  <option value="Law Enforcement">Law Enforcement</option>
                  <option value="Criminal">Criminal</option>
                  <option value="Business Owner">Business Owner</option>
                  <option value="Medic">Medic</option>
                  <option value="Mechanic">Mechanic</option>
                  <option value="Civilian">Civilian</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-neutral-300 text-sm font-semibold mb-2">RP Experience</label>
                <select
                  name="rpExperience"
                  value={formData.rpExperience}
                  onChange={handleChange}
                  className="w-full bg-neutral-800/50 border border-neutral-700 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none transition"
                >
                  <option value="">Select experience level...</option>
                  <option value="No Experience">No Experience</option>
                  <option value="Beginner (0-6 months)">Beginner (0-6 months)</option>
                  <option value="Intermediate (6 months - 2 years)">Intermediate (6 months - 2 years)</option>
                  <option value="Experienced (2+ years)">Experienced (2+ years)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={formLoading}
              className="flex-1 bg-cyan-500 text-black px-8 py-4 rounded-lg font-bold hover:bg-cyan-400 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {formLoading ? 'Submitting...' : 'Submit Application'}
              {!formLoading && <ArrowRight className="w-5 h-5" />}
            </button>
          </div>

          {/* Info */}
          <div className="bg-blue-500/10 border border-blue-500/50 rounded-lg p-4">
            <p className="text-blue-400 text-sm">
              By submitting this application, you agree to follow all server rules and guidelines. Our admin team will review your application and contact you within 24-48 hours.
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
