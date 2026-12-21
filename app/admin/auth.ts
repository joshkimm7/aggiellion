// Google authorization-code flow with PKCE, a signed browser-bound state and
// an exact verified-email allowlist. No password or client-supplied identity.
import type {AnalyticsEnv} from './analytics.ts'
const origin='https://aggiellion.com'
const callback=origin+'/admin/google/callback'
const session='__Host-aggiellion_google'
const stateCookie='__Host-aggiellion_oauth'
const signInDuration=12*3600
const stateDuration=600
const encode=new TextEncoder()
const b64=(bytes:Uint8Array)=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
const random=()=>b64(crypto.getRandomValues(new Uint8Array(32)))
const sha=async(s:string)=>new Uint8Array(await crypto.subtle.digest('SHA-256',encode.encode(s)))
async function mac(key:string,body:string){
 const k=await crypto.subtle.importKey('raw',encode.encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign'])
 return b64(new Uint8Array(await crypto.subtle.sign('HMAC',k,encode.encode(body))))
}
async function equal(a:string,b:string){
 const x=await sha(a),y=await sha(b);let diff=0
 for(let i=0;i<x.length;i++)diff|=x[i]^y[i]
 return diff===0
}
function cookie(req:Request,name:string){
 return req.headers.get('cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith(name+'='))?.slice(name.length+1)||''
}
const setCookie=(name:string,value:string,age:number)=>name+'='+value+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+age
export const clearSession=()=>setCookie(session,'',0)
export const clearState=()=>setCookie(stateCookie,'',0)
type Config={id:string,secret:string,email:string}
export function googleConfig(env:AnalyticsEnv):Config|null {
 const id=env.AGGIELLION_GOOGLE_CLIENT_ID?.trim()||'',secret=env.AGGIELLION_GOOGLE_CLIENT_SECRET?.trim()||'',email=env.AGGIELLION_ADMIN_EMAIL?.trim().toLowerCase()||''
 return id.endsWith('.apps.googleusercontent.com')&&secret.length>=16&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?{id,secret,email}:null
}
const binding=(cfg:Config,kind:string,payload:string)=>'aggiellion:'+kind+':'+cfg.id+':'+cfg.email+':'+payload
async function signed(cfg:Config,kind:string,payload:string){return payload+'.'+await mac(cfg.secret,binding(cfg,kind,payload))}
async function validated(cfg:Config,kind:string,value:string,fields:number,maxAge:number){
 const parts=value.split('.')
 if(parts.length!==fields+1||!/^\d+$/.test(parts[0]))return null
 const exp=Number(parts[0]),now=Date.now()
 if(exp<=now||exp>now+maxAge*1000)return null
 const sig=parts.pop()!
 if(!await equal(sig,await mac(cfg.secret,binding(cfg,kind,parts.join('.')))))return null
 return parts
}
export async function googleAuthorized(req:Request,cfg:Config){
 return new URL(req.url).origin===origin&&!!await validated(cfg,'session',cookie(req,session),2,signInDuration)
}
export async function beginGoogle(cfg:Config){
 const state=random(),verifier=random()
 const stateValue=await signed(cfg,'state',(Date.now()+stateDuration*1000)+'.'+state+'.'+verifier)
 const url=new URL('https://accounts.google.com/o/oauth2/v2/auth')
 url.search=new URLSearchParams({client_id:cfg.id,redirect_uri:callback,response_type:'code',scope:'openid email',state,code_challenge:b64(await sha(verifier)),code_challenge_method:'S256',prompt:'select_account'}).toString()
 return {location:url.toString(),cookie:setCookie(stateCookie,stateValue,stateDuration)}
}
export async function finishGoogle(req:Request,cfg:Config,fetcher:typeof fetch=(input,init)=>fetch(input,init)):Promise<{cookie?:string,error?:string}>{
 const url=new URL(req.url)
 const parts=await validated(cfg,'state',cookie(req,stateCookie),3,stateDuration)
 const code=url.searchParams.get('code'),returnedState=url.searchParams.get('state')
 if(url.origin!==origin||!parts||!code||!returnedState||!await equal(returnedState,parts[1])||url.searchParams.has('error'))return {error:'Sign-in expired or cancelled. Please try again.'}
 let stage='token exchange'
 try{
  const body=new URLSearchParams({client_id:cfg.id,client_secret:cfg.secret,code,code_verifier:parts[2],grant_type:'authorization_code',redirect_uri:callback}).toString()
  const endpoints=['https://oauth2.googleapis.com/token','https://accounts.google.com/o/oauth2/token','https://www.googleapis.com/oauth2/v4/token']
  let token:Response|undefined
  for(const endpoint of endpoints){
   token=await fetcher(endpoint,{method:'POST',redirect:'manual',headers:{'Content-Type':'application/x-www-form-urlencoded'},body})
   if(token.status<300||token.status>=400)break
  }
  if(!token)return {error:'Google token exchange unavailable.'}
  if(token.status>=300&&token.status<400){let host='unknown';try{host=new URL(token.headers.get('Location')||'').hostname}catch{}return {error:'Google token exchange redirected ('+token.status+', '+host+'). Please try again.'}}
  if(!token.ok){const failure=await token.json().catch(()=>({})) as {error?:string};const code=['invalid_client','invalid_grant','redirect_uri_mismatch','invalid_request','unauthorized_client'].includes(failure.error||'')?failure.error:'exchange_failed';return {error:'Google token exchange failed ('+token.status+', '+code+'). Please try again.'}}
  stage='token response';const data=await token.json() as {access_token?:string,token_type?:string}
  if(typeof data.access_token!=='string'||data.token_type?.toLowerCase()!=='bearer')return {error:'Google returned an invalid token response. Please try again.'}
  // UserInfo comes directly from Google over TLS, using the access token
  // exchanged by this server. Never trust a browser-supplied email/token.
  stage='identity lookup';let info=await fetcher('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+data.access_token},redirect:'manual'})
  if(info.status>=300&&info.status<400)info=await fetcher('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+data.access_token},redirect:'manual'})
  if(!info.ok)return {error:'Google identity lookup failed ('+info.status+'). Please try again.'}
  stage='identity response';const identity=await info.json() as {email?:string,email_verified?:boolean,sub?:string}
  if(identity.email_verified!==true||typeof identity.sub!=='string'||!identity.sub||typeof identity.email!=='string'||identity.email.toLowerCase()!==cfg.email)return {error:'This Google account is not authorized.'}
  return {cookie:setCookie(session,await signed(cfg,'session',(Date.now()+signInDuration*1000)+'.'+random()),signInDuration)}
 }catch(err){const msg=err instanceof Error?err.message:'';const why=/illegal invocation/i.test(msg)?'invalid invocation':/fetch failed|network|connection|dns/i.test(msg)?'network error':/redirect/i.test(msg)?'unexpected redirect':/json/i.test(msg)?'invalid response':'service error';return {error:'Google sign-in '+stage+' failed ('+why+'). Please try again.'}}
}
