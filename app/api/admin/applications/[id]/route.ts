import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { applications } from '@/lib/schema'
import { eq } from 'drizzle-orm'

// TODO: Add proper admin authentication
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { status, reviewedBy } = body

    const result = await db
      .update(applications)
      .set({
        status,
        reviewedAt: new Date(),
        reviewedBy,
      })
      .where(eq(applications.id, id))
      .returning()

    return new Response(JSON.stringify(result[0]), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Update application error:', error)
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 })
  }
}
