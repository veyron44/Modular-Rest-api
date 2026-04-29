import { db } from '../db'
import { comments } from '../db/schema'

export const createComment = (data: any) => db.insert(comments).values(data).run()
export const getComments = () => db.select().from(comments).all()