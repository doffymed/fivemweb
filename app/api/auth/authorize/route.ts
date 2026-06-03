import { getDiscordOAuthUrl } from '@/lib/discord-auth'

export async function GET() {
  const url = getDiscordOAuthUrl()
  return Response.redirect(url)
}
