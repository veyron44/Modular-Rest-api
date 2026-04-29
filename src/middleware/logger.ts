export const logger = async (c: any, next: any) => {
console.log(c.req.method, c.req.path)
await next()
}