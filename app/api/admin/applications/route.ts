import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { applications } from '@/lib/schema'
import { desc } from 'drizzle-orm'

// TODO: Add proper admin authentication
export async function GET() {
  try {
    const apps = await db
      .select()
      .from(applications)
      .orderBy(desc(applications.submittedAt))

    return new Response(JSON.stringify(apps), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Get applications error:', error)
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 })
  }
}
