import { Hono } from 'hono'
import * as service from '../services/commentService'

const app = new Hono()

app.post('/', async c => {
const body = await c.req.json()
return c.json(service.createComment(body))
})

app.get('/', c => c.json(service.getComments()))

export default app