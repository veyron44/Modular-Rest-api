import { db } from '../db'
import { posts, comments } from '../db/schema'
import { eq } from 'drizzle-orm'

export const createPost = (data: any) => db.insert(posts).values(data).run()
export const getPosts = () => db.select().from(posts).all()
export const getPostComments = (id: number) => db.select().from(comments).where(eq(comments.postId, id)).all()