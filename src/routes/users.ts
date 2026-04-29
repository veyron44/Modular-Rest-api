import { Hono } from 'hono'
import * as service from '../services/userService'

const app = new Hono()

app.post('/', async (c) => {
  const body = await c.req.json()
  const newUser = await service.createUser(body) 
  return c.json(newUser, 201) 
})

app.get('/', async (c) => {
  const users = await service.getUsers()
  return c.json(users)
})

app.get('/:id/posts', async (c) => {
  const id = Number(c.req.param('id'))
  const userPosts = await service.getUserPosts(id)
  return c.json(userPosts)
})

export default app