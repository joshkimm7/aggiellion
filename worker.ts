import { GET, POST } from './app/api/guess/route.ts'

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/guess') {
      if (request.method === 'POST') return POST(request)
      if (request.method === 'GET') return GET()
    }
    return env.ASSETS.fetch(request)
  }
}
