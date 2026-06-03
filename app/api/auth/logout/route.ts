import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { discordSessions } from '@/lib/schema'
import { eq } from 'drizzle-orm'

export async function POST(request: NextRequest) {
  try {
    const sessionId = request.cookies.get('discord_session_id')?.value

    if (sessionId) {
      await db
        .delete(discordSessions)
        .where(eq(discordSessions.id, sessionId))
    }

    const response = new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    })

    response.cookies.set({
      name: 'discord_session_id',
      value: '',
      httpOnly: true,
      maxAge: 0,
    })

    return response
  } catch (error) {
    console.error('Logout error:', error)
    return new Response(JSON.stringify({ error: 'Logout failed' }), { status: 500 })
  }
}
