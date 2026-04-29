export const errorHandler = (err: any, c: any) => {
console.error(err)
return c.json({ error: 'Internal Server Error' }, 500)
}