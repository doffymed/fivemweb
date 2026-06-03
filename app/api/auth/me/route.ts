import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { discordSessions } from '@/lib/schema'
import { eq } from 'drizzle-orm'
import { getDiscordUser } from '@/lib/discord-auth'

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.cookies.get('discord_session_id')?.value

    if (!sessionId) {
      return new Response(JSON.stringify({ error: 'Not authenticated' }), { status: 401 })
    }

    const session = await db
      .select()
      .from(discordSessions)
      .where(eq(discordSessions.id, sessionId))
      .limit(1)

    if (session.length === 0) {
      return new Response(JSON.stringify({ error: 'Session not found' }), { status: 401 })
    }

    const sessionData = session[0]

    // Check if token expired
    if (sessionData.expiresAt && new Date() > sessionData.expiresAt) {
      return new Response(JSON.stringify({ error: 'Session expired' }), { status: 401 })
    }

    // Fetch user from Discord
    const user = await getDiscordUser(sessionData.accessToken)

    return new Response(JSON.stringify({ user }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Get user error:', error)
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 })
  }
}
