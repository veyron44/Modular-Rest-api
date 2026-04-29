import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
id: integer('id').primaryKey({ autoIncrement: true }),
name: text('name').notNull(),
email: text('email').notNull().unique()
})

export const posts = sqliteTable('posts', {
id: integer('id').primaryKey({ autoIncrement: true }),
title: text('title').notNull(),
content: text('content').notNull(),
userId: integer('user_id').references(() => users.id).notNull()
})

export const comments = sqliteTable('comments', {
id: integer('id').primaryKey({ autoIncrement: true }),
message: text('message').notNull(),
postId: integer('post_id').references(() => posts.id).notNull()
})