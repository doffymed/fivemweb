export const DISCORD_API_BASE = 'https://discord.com/api/v10'

export interface DiscordUser {
  id: string
  username: string
  avatar: string | null
  discriminator: string
  public_flags: number
  flags: number
  banner: string | null
  accent_color: number | null
  locale: string
  mfa_enabled: boolean
  premium_type: number
  system: boolean
  verified: boolean
  email?: string
}

export interface DiscordTokenResponse {
  access_token: string
  token_type: string
  expires_in: number
  refresh_token: string
  scope: string
}

export function getDiscordOAuthUrl(): string {
  const clientId = process.env.DISCORD_CLIENT_ID
  const redirectUri = process.env.DISCORD_REDIRECT_URI
  const scope = 'identify'

  const params = new URLSearchParams({
    client_id: clientId || '',
    redirect_uri: redirectUri || '',
    response_type: 'code',
    scope,
  })

  return `https://discord.com/oauth2/authorize?${params.toString()}`
}

export async function exchangeCodeForToken(code: string): Promise<DiscordTokenResponse> {
  const clientId = process.env.DISCORD_CLIENT_ID
  const clientSecret = process.env.DISCORD_CLIENT_SECRET
  const redirectUri = process.env.DISCORD_REDIRECT_URI

  const response = await fetch(`${DISCORD_API_BASE}/oauth2/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: clientId || '',
      client_secret: clientSecret || '',
      code,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri || '',
      scope: 'identify',
    }).toString(),
  })

  if (!response.ok) {
    throw new Error(`Discord token exchange failed: ${response.statusText}`)
  }

  return response.json()
}

export async function getDiscordUser(accessToken: string): Promise<DiscordUser> {
  const response = await fetch(`${DISCORD_API_BASE}/users/@me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch Discord user: ${response.statusText}`)
  }

  return response.json()
}

export function getDiscordAvatarUrl(userId: string, avatarHash: string | null): string {
  if (!avatarHash) {
    return `https://cdn.discordapp.com/embed/avatars/${parseInt(userId) % 6}.png`
  }
  return `https://cdn.discordapp.com/avatars/${userId}/${avatarHash}.png`
}
