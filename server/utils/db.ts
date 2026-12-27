import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import * as schema from '../database/schema'

const databaseClientSingleton = () => {
  const client = createClient({
    url: process.env.DATABASE_URL!,
  })

  return {
    client,
    db: drizzle(client, { schema }),
  }
}

// eslint-disable-next-line no-shadow-restricted-names -- types the global that keeps one database pool across dev reloads
declare const globalThis: {
  dbGlobal: ReturnType<typeof databaseClientSingleton>
} & typeof global

const instance = globalThis.dbGlobal ?? databaseClientSingleton()

export const { db, client } = instance
export const tables = schema

if (process.env.NODE_ENV !== 'production') globalThis.dbGlobal = instance