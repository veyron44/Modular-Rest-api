import { Hono } from 'hono'
import * as service from '../services/postService'

const app = new Hono()

app.post('/', async c => {
const body = await c.req.json()
return c.json(service.createPost(body))
})

app.get('/', c => c.json(service.getPosts()))
app.get('/:id/comments', c => c.json(service.getPostComments(Number(c.req.param('id')))))

export default app