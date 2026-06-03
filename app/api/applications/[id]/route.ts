import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { applications } from '@/lib/schema'
import { eq } from 'drizzle-orm'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params

    const result = await db
      .select()
      .from(applications)
      .where(eq(applications.discordId, id))
      .limit(1)

    if (result.length === 0) {
      return new Response(JSON.stringify({ error: 'Application not found' }), { status: 404 })
    }

    return new Response(JSON.stringify(result[0]), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Get application error:', error)
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 })
  }
}
