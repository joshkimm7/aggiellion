import {getDailyInfo, questionsFor} from '../daily.ts'

export interface Statement {
 bind(...values: (string|number|null)[]): Statement
 run(): Promise<unknown>
 all<T=Record<string,unknown>>(): Promise<{results:T[]}>
}
export interface Database {
 prepare(sql:string):Statement
 batch(statements:Statement[]):Promise<unknown>
}
export interface AnalyticsEnv {
 ANALYTICS_DB?:Database
 AGGIELLION_GOOGLE_CLIENT_ID?:string
 AGGIELLION_GOOGLE_CLIENT_SECRET?:string
 AGGIELLION_ADMIN_EMAIL?:string
}
const dateFormatter=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'})
export function today(now=new Date()){return dateFormatter.format(now)}
export function daysAgo(day:string,n:number){return new Date(Date.parse(day+'T12:00:00Z')-n*86400000).toISOString().slice(0,10)}
let ready:Promise<unknown>|undefined
let lastDB:Database|undefined
export async function initialize(db:Database){
 if(!ready||lastDB!==db){
  lastDB=db
  ready=db.batch([
   db.prepare("CREATE TABLE IF NOT EXISTS activity (id TEXT PRIMARY KEY, day TEXT NOT NULL, visitor TEXT NOT NULL, run TEXT, game INTEGER, event TEXT NOT NULL, question INTEGER, prompt TEXT, answer TEXT, answer_key TEXT, outcome TEXT, tier INTEGER, score INTEGER, occurred INTEGER NOT NULL)"),
   db.prepare("CREATE INDEX IF NOT EXISTS activity_day_event ON activity(day,event)"),
   db.prepare("CREATE INDEX IF NOT EXISTS activity_game_guess ON activity(game,event,question,day)"),
  ]).catch(e=>{ready=undefined;throw e})
 }
 await ready
}
const uuid=(x:unknown):x is string=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x)
const validDay=(x:unknown):x is number=>Number.isInteger(x)&&Number(x)>=1&&Number(x)<=getDailyInfo().dayNum
const sameOrigin=(request:Request)=> {
 const origin=request.headers.get('origin'),site=request.headers.get('sec-fetch-site')
 if(site==='cross-site'||site==='same-site')return false
 return site==='same-origin'||!origin||origin===new URL(request.url).origin
}
export {sameOrigin}
function cleanAnswer(a:string){
 const value=a.normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g,' ').trim().replace(/\s+/g,' ').slice(0,180)
 if(/https?:\/\/|[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\d[\s().-]*){9,}/i.test(value))return '[redacted]'
 return value
}
async function insert(db:Database,row:{id:string,visitor:string,run?:string,game?:number,event:string,question?:number,prompt?:string,answer?:string,outcome?:string,tier?:number,score?:number}){
 await initialize(db)
 const a=row.answer===undefined?null:cleanAnswer(row.answer)
 const key=a?.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')||a||null
 await db.prepare("INSERT OR IGNORE INTO activity (id,day,visitor,run,game,event,question,prompt,answer,answer_key,outcome,tier,score,occurred) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
 .bind(row.id,today(),row.visitor,row.run??null,row.game??null,row.event,row.question??null,row.prompt??null,a,key,row.outcome??null,row.tier??null,row.score??null,Date.now()).run()
}
export async function trackEvent(request:Request,db?:Database){
 if(request.method!=='POST')return new Response(null,{status:405})
 if(!sameOrigin(request))return new Response(null,{status:403})
 if(!db)return new Response(null,{status:503})
 try{
  const body=await request.text()
  if(body.length>2048)return new Response(null,{status:413})
  const b=JSON.parse(body)
  if(!uuid(b.visitor)||!uuid(b.id)||!['visit','start','complete'].includes(b.event))return new Response(null,{status:400})
  if(b.event!=='visit'&&(!uuid(b.run)||!validDay(b.game)))return new Response(null,{status:400})
  if(b.event==='complete'&&(!Number.isInteger(b.score)||b.score<0||b.score>700))return new Response(null,{status:400})
  // Stable event identity prevents a repeated start/completion from inflating totals.
  const id=b.event==='visit'?b.id:b.event+':'+b.run
  await insert(db,{id,visitor:b.visitor,run:b.event==='visit'?undefined:b.run,game:b.event==='visit'?undefined:b.game,event:b.event,score:b.event==='complete'?b.score:undefined})
  return new Response(null,{status:204})
 }catch{return new Response(null,{status:400})}
}
export async function trackGuess(db:Database,request:Request,result:Response){
 if(!sameOrigin(request)||!result.ok)return
 const b=await request.json() as any
 const r=await result.json() as any
 if(!uuid(b.visitor)||!uuid(b.run)||!uuid(b.eventId)||!validDay(b.game)||!questionsFor(b.game).includes(b.i)||typeof b.a!=='string'||!b.a.trim()||typeof r.q!=='string'||!Number.isInteger(r.r))return
 await insert(db,{id:b.eventId,visitor:b.visitor,run:b.run,game:b.game,event:'guess',question:b.i,prompt:r.q,answer:b.a,outcome:r.r>=0?'accepted':r.suggestion?'suggested':'unmatched',tier:r.r>=0?r.r:undefined})
}
export async function rows<T=any>(db:Database,sql:string,...args:(string|number|null)[]):Promise<T[]>{
 return (await db.prepare(sql).bind(...args).all<T>()).results
}
