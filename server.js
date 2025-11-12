import Fastify from 'fastify'
import fetch from 'node-fetch'
import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()

const fastify = Fastify({ logger: true })

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)

fastify.addHook('preHandler', async (request, reply) => {
  request.user = { id: 'user-123' } // simulate logged user
//   request.user = { id: 'user-1234' } // simulate unknown user
})

fastify.get('/api/posts', async (request, reply) => {
  const { id: userId } = request.user

  const { data: access, error } = await supabase
    .from('user_api_access')
    .select('*')
    .eq('user_id', userId)
    .eq('api_name', 'jsonplaceholder')
    .maybeSingle()

  if (error || !access) {
    reply.code(403)
    return { error: 'User not allowed to access this API' }
  }

  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  const posts = await res.json()

  const augmented = posts.map(post => ({
    ...post,
    fetchedAt: new Date().toISOString(),
    source: 'jsonplaceholder',
  }))

  return { userId, count: augmented.length, posts: augmented }
})

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) throw err
  console.log(`🚀 Server ready at ${address}`)
})
