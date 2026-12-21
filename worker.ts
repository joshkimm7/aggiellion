import { POST } from './app/api/guess/route.ts'

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (request.method === 'POST' && url.pathname === '/api/guess') {
      return POST(request)
    }
    return env.ASSETS.fetch(request)
  }
}
