import { GET, POST } from './app/api/guess/route.ts'
import { trackEvent, trackGuess, type AnalyticsEnv } from './app/admin/analytics.ts'
import { admin } from './app/admin/dashboard.ts'
import { renderSharePage } from './app/share.ts'
interface Env extends AnalyticsEnv { ASSETS: { fetch(request: Request): Promise<Response> } }
interface Context { waitUntil(promise:Promise<unknown>):void }
export default {
 async fetch(request:Request,env:Env,ctx:Context):Promise<Response>{
  const url=new URL(request.url)
  const path=url.pathname
  if(path.startsWith('/s/')&&request.method==='GET')return renderSharePage(path.slice(3),url.href,env.ANALYTICS_DB)
  if(path==='/admin'||path.startsWith('/admin/')||path==='/api/admin'||path==='/api/admin/')return admin(request,env)
  if(path==='/api/analytics')return trackEvent(request,env.ANALYTICS_DB)
  if(path==='/api/guess'){
   if(request.method==='POST'){
    const copy=env.ANALYTICS_DB?request.clone():null
    const result=await POST(request)
    if(copy&&env.ANALYTICS_DB)ctx.waitUntil(trackGuess(env.ANALYTICS_DB,copy,result.clone()).catch(()=>console.error('Guess analytics write failed')))
    return result
   }
   if(request.method==='GET')return GET()
  }
  return env.ASSETS.fetch(request)
 }
}
