import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('User', {
  id: int('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  name: text('name'),
})
