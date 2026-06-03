import { NextRequest } from 'next/server'
import { exchangeCodeForToken, getDiscordUser } from '@/lib/discord-auth'
import { db } from '@/lib/db'
import { discordSessions, applications } from '@/lib/schema'
import { eq } from 'drizzle-orm'
import crypto from 'crypto'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get('code')
  const state = searchParams.get('state')

  if (!code) {
    return Response.redirect(new URL('/login?error=no_code', request.nextUrl.origin))
  }

  try {
    // Exchange code for token
    const tokenData = await exchangeCodeForToken(code)

    // Get Discord user info
    const discordUser = await getDiscordUser(tokenData.access_token)

    // Check if user has an application
    const existingApp = await db
      .select()
      .from(applications)
      .where(eq(applications.discordId, discordUser.id))
      .limit(1)

    // Create or update session
    const sessionId = crypto.randomUUID()
    const expiresAt = new Date(Date.now() + tokenData.expires_in * 1000)

    // Delete old session if exists
    const existingSession = await db
      .select()
      .from(discordSessions)
      .where(eq(discordSessions.discordId, discordUser.id))
      .limit(1)

    if (existingSession.length > 0) {
      await db
        .delete(discordSessions)
        .where(eq(discordSessions.discordId, discordUser.id))
    }

    // Create new session
    await db.insert(discordSessions).values({
      id: sessionId,
      discordId: discordUser.id,
      accessToken: tokenData.access_token,
      refreshToken: tokenData.refresh_token,
      expiresAt,
    })

    // Set session cookie
    const response = Response.redirect(
      new URL(existingApp.length > 0 ? '/status' : '/application', request.nextUrl.origin),
    )

    response.cookies.set({
      name: 'discord_session_id',
      value: sessionId,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: tokenData.expires_in,
    })

    return response
  } catch (error) {
    console.error('Discord callback error:', error)
    return Response.redirect(
      new URL(`/login?error=${encodeURIComponent(String(error))}`, request.nextUrl.origin),
    )
  }
}
