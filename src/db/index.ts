import Database from 'bun:sqlite'
import { drizzle } from 'drizzle-orm/bun-sqlite'

const sqlite = new Database('app.db')
export const db = drizzle(sqlite)