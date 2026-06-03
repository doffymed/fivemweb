import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const applications = pgTable('applications', {
  id: text('id').primaryKey(),
  discordId: text('discord_id').notNull().unique(),
  discordUsername: text('discord_username').notNull(),
  discordAvatar: text('discord_avatar'),
  name: text('name').notNull(),
  age: text('age'),
  characterName: text('character_name'),
  characterAge: text('character_age'),
  characterBackstory: text('character_backstory'),
  desiredRole: text('desired_role'),
  rpExperience: text('rp_experience'),
  status: text('status').notNull().default('pending'),
  submittedAt: timestamp('submitted_at').notNull().defaultNow(),
  reviewedAt: timestamp('reviewed_at'),
  reviewedBy: text('reviewed_by'),
})

export const discordSessions = pgTable('discord_sessions', {
  id: text('id').primaryKey(),
  discordId: text('discord_id').notNull().unique(),
  accessToken: text('access_token').notNull(),
  refreshToken: text('refresh_token'),
  expiresAt: timestamp('expires_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})
