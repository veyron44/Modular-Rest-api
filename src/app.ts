import {Hono} from 'hono'
import Users from './routes/users'
import Comments from './routes/comments'
import Posts from './routes/posts'

const app=new Hono()
app.route('users', Users)
app.route('comments',Comments)
app.route('posts',Posts)

app.get('/', c=> c.text ('Welcome'))

export default app


