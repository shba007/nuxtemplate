import { db, client } from '../utils/db'
import { users } from './schema'

async function main() {
  const [user] = await db
    .insert(users)
    .values({
      name: 'John Doe',
      email: 'john.doe@example.com',
    })
    .onConflictDoNothing({ target: users.email })
    .returning()

  console.log('Seeded user:', user ?? 'already exists')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => {
    client.close()
  })
