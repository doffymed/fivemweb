import { NextResponse } from 'next/server'

// In-memory stats storage (replace with database in production)
let stats = {
  activePlayers: 156,
  serverUptime: 99.8,
  discordMembers: 2847,
  lastUpdated: new Date().toISOString()
}

export async function GET() {
  return NextResponse.json({
    activePlayers: stats.activePlayers,
    serverUptime: stats.serverUptime,
    discordMembers: stats.discordMembers,
    lastUpdated: stats.lastUpdated
  })
}

export async function POST(request: Request) {
  try {
    const data = await request.json()

    if (data.activePlayers !== undefined) stats.activePlayers = data.activePlayers
    if (data.serverUptime !== undefined) stats.serverUptime = data.serverUptime
    if (data.discordMembers !== undefined) stats.discordMembers = data.discordMembers
    
    stats.lastUpdated = new Date().toISOString()

    return NextResponse.json({ success: true, stats })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update stats' }, { status: 400 })
  }
}
