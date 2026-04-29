import { db } from '../db'
import { users, posts } from '../db/schema'
import { eq } from 'drizzle-orm'

export const createUser = async(data: any) => {
    db.insert(users).values(data).run();
    return db.select().from(users).where(eq(users.id, res.lastInsertRowid as number)).get();
}
export const getUsers = () => db.select().from(users).all()
export const getUserPosts = (id: number) => db.select().from(posts).where(eq(posts.userId, id)).all()