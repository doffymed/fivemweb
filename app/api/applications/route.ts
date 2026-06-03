import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { applications, discordSessions } from '@/lib/schema'
import { eq } from 'drizzle-orm'
import crypto from 'crypto'
import { getDiscordUser } from '@/lib/discord-auth'

interface ApplicationData {
  name: string
  age: string
  characterBackstory: string
  characterName: string
  characterAge: string
  desiredRole: string
  rpExperience: string
}

export async function POST(request: NextRequest) {
  try {
    // Get Discord session from cookies
    const sessionId = request.cookies.get('discord_session_id')?.value

    if (!sessionId) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Get session from database
    const sessionResult = await db
      .select()
      .from(discordSessions)
      .where(eq(discordSessions.id, sessionId))
      .limit(1)

    if (sessionResult.length === 0) {
      return NextResponse.json({ error: 'Session not found' }, { status: 401 })
    }

    const session = sessionResult[0]

    // Fetch Discord user info
    const discordUser = await getDiscordUser(session.accessToken)

    const body: ApplicationData = await request.json()

    // Validate required fields
    if (
      !body.name ||
      !body.age ||
      !body.characterBackstory ||
      !body.characterName ||
      !body.characterAge ||
      !body.desiredRole ||
      !body.rpExperience
    ) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Check if user already has an application
    const existingApp = await db
      .select()
      .from(applications)
      .where(eq(applications.discordId, discordUser.id))
      .limit(1)

    let applicationId = crypto.randomUUID()

    if (existingApp.length > 0) {
      // Update existing application
      await db
        .update(applications)
        .set({
          name: body.name,
          age: body.age,
          characterName: body.characterName,
          characterAge: body.characterAge,
          characterBackstory: body.characterBackstory,
          desiredRole: body.desiredRole,
          rpExperience: body.rpExperience,
          status: 'pending',
          submittedAt: new Date(),
        })
        .where(eq(applications.id, existingApp[0].id))

      applicationId = existingApp[0].id
    } else {
      // Create new application
      await db.insert(applications).values({
        id: applicationId,
        discordId: discordUser.id,
        discordUsername: discordUser.username,
        discordAvatar: discordUser.avatar,
        name: body.name,
        age: body.age,
        characterName: body.characterName,
        characterAge: body.characterAge,
        characterBackstory: body.characterBackstory,
        desiredRole: body.desiredRole,
        rpExperience: body.rpExperience,
        status: 'pending',
        submittedAt: new Date(),
      })
    }

    return NextResponse.json(
      {
        message: 'Application submitted successfully',
        id: applicationId,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error('Application submission error:', error)
    return NextResponse.json({ error: 'Failed to process application' }, { status: 500 })
  }
}
