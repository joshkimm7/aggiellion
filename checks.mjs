import {GET,POST} from './app/api/guess/route.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
for(const [i,a,r] of [[0,'MSC',0],[0,'Zach',1],[0,'Evans',2],[0,'Blocker',3],[0,'Scoates Hall',4],[1,'muster',1],[2,'Dunn Hall',1],[3,'Manziel',0],[4,'electrical engineering',1],[5,'CAVA',0],[6,'Evans Library',0],[1,'zzzz',-1]]){
 test(a,async()=>{const result=await confirmGuess(i,a)
 assert.equal(result.r,r)})
}
test('reveille tier has exactly one answer per question',async()=>{
 const data=await(await GET()).json()
 assert.equal(data.bank.length,56)
 for(const item of data.bank)assert.equal(item.tiers[4].length,1)
})

const guess=async(i,a)=>(await POST(new Request('http://localhost',{method:'POST',body:JSON.stringify({i,a})}))).json()
for(const [i,a,r] of [[0,'zachary',1],[0,'zachary engineering building',1],[1,'reveile',0],[5,'hopdody',0],[0,'scoates hal',4],[0,'evnas',2]]){
 test('suggest and confirm '+a,async()=>{
  const result=await guess(i,a)
  assert.equal(result.r,-1)
  assert.equal(typeof result.suggestion,'string')
  const confirmed=await guess(i,result.suggestion)
  assert.equal(confirmed.r,r)
  assert.equal(confirmed.suggestion,undefined)
 })
}
test('only exact display names bypass confirmation',async()=>{
 for(const [i,a,tier] of [[0,'MSC',0],[4,'EE',1],[0,'Zach',1],[24,'james',3],[24,'James',3],[24,'James Parkway',3],[24,'james pkwy',3],[24,'James Pkwy',3]]){
  const result=await guess(i,a)
  if(a==='MSC'||a.toLowerCase()==='james pkwy'){
   assert.equal(result.r,tier)
   assert.equal(result.suggestion,undefined)
  }else{
   assert.equal(result.r,-1,a)
   assert.ok(result.suggestion,a)
   if(i===24)assert.equal(result.suggestion,'James Pkwy')
   assert.equal((await guess(i,result.suggestion)).r,tier,a)
  }
 }
})
test('unrelated guesses do not suggest an answer',async()=>{
 const result=await guess(0,'xyzzyplugh')
 assert.equal(result.r,-1)
 assert.equal(result.suggestion,undefined)
})

test('ambiguous engineering abbreviations are not guessed',async()=>{
 const result=await guess(4,'cben')
 assert.equal(result.r,-1)
 assert.equal(result.suggestion,undefined)
})

test('squeezing is accepted as a Junior tradition',async()=>{
 for(const a of ['Squeezing','Squeeze','Squeeze Ags','Squeezing Ags']){
  const result=await confirmGuess(1,a)
  assert.equal(result.r,2)
  assert.equal(result.suggestion,undefined)
 }
})

test('short and misspelled guesses require confirmation',async()=>{
 for(const i of [0,2,6]){
  assert.equal((await guess(i,'mosh')).suggestion,'Mosher Hall')
 }
 assert.equal((await guess(6,'mosher hal study room')).suggestion,'Mosher Hall')
})
test('study locations',async()=>{
 for(const a of ['Mosher Hall study room','study room in Mosher Hall','Mosher study lounge','Dunn Hall study room','Keathley Hall','Panda','Chick fil a','Polo gym','Polo Road Rec','Southside Rec','Student Rec','PEAP','Penberthy','Omar Smith']){
  assert.equal((await confirmGuess(6,a)).r,3,a)
 }
})

test('current housing and dining locations are valid for studying',async()=>{
 const {bank}=await (await GET()).json()
 const halls=bank[2].tiers.flat()
 const current=[...halls.slice(0,halls.indexOf('Utay Hall')+1),'Keathley Hall']
 assert.ok(current.length >= 40)
 for(const a of [...current,...current.map(h=>h+' study room'),...['Panda Express at Polo','Chick-fil-A at MSC','West Campus Chickfila','Houston Street Subs','Shake Smart','Smoothie King','Salata','1876 Burgers','Cabo Grill','Abu Omar','Spin N Stone Pasta','Einstein Bros Bagels','Copperhead Jacks','Revs American Grill','Pizza @ Underground','The Grill at Creekside','Starbucks','Creekside Market','Sbisa Dining Hall','Duncan Dining Hall','The Commons Dining Hall']]){
  assert.ok((await confirmGuess(6,a)).r>=0,a)
 }
})

test('Cushing names and typos resolve to the library',async()=>{
 for(const i of [0,6]){
  const tier=(await confirmGuess(i,'Cushing Memorial Library')).r
  assert.ok(tier>=0)
  for(const a of ['Cushing','Cushing Library','Cushing Lib','Cushing Memorial Library & Archives'])assert.equal((await confirmGuess(i,a)).r,tier,a)
  for(const a of ['cushign','cushin','cushng library','cushing libary','cushinng','cuhsing library']){
   assert.equal((await guess(i,a)).suggestion,'Cushing Memorial Library',a)
  }
 }
 assert.equal((await guess(0,'cushing stadiun')).suggestion,'E.B. Cushing Stadium')
})
test('expanded traditions and former players',async()=>{
 for(const a of ['hissing','mugging down','ball 5','roll call of the absent','throwing yell leaders in the fish pond','not walking on the grass at the MSC','saw em off','ring dunking']) assert.ok((await confirmGuess(1,a)).r>=0,a)
 for(const a of ['Sirr Parker','Jorvorskie Lane','Trey Zuhn','Roy Young','Jaxson Appel','Kimbrough','Johnny Football','QB Ryan Tannehill'])assert.ok((await confirmGuess(3,a)).r>=0,a)
 assert.equal((await guess(3,'johnny manzel')).suggestion,'Johnny Manziel')
})

test('every tradition and football name scores at its listed tier',async()=>{
 const {bank}=await (await GET()).json()
 for(const i of [1,3]){
  for(const [r,entries] of bank[i].tiers.entries()){
   for(const a of entries) assert.equal((await guess(i,a)).r,r,a)
  }
 }
})

import {getDailyInfo,pastGames,questionsFor} from './app/daily.ts'
test('archive includes missed days once, newest first, excluding today',()=>{
 assert.deepEqual(pastGames(1),[])
 assert.deepEqual(pastGames(3),[{day:2,date:'Dec 22, 2026'},{day:1,date:'Dec 21, 2026'}])
 assert.equal(pastGames(35).length,34)
 assert.deepEqual(questionsFor(1),[0,1,2,3,4,5,6])
})
test('College Station midnight rolls the game over even on DST changes',()=>{
 for(const time of ['2026-12-22T06:00:00Z','2027-03-15T05:00:00Z','2027-11-08T06:00:00Z']){
  const after=getDailyInfo(new Date(time))
  const before=getDailyInfo(new Date(Date.parse(time)-1000))
  assert.equal(before.countdown,'00:00:01')
  assert.equal(after.dayNum,before.dayNum+1)
 }
 assert.equal(getDailyInfo(new Date('2026-12-22T06:00:00Z')).dayNum,2)
})

test('Piada and PORTERS have swapped Century Square rarities',async()=>{
 for(const a of ['Piada','Piada Italian Street Food'])assert.equal((await confirmGuess(5,a)).r,0,a)
 for(const a of ['Porters','Porters Bar','Porters Dining','PORTERS Dining + Bar'])assert.equal((await confirmGuess(5,a)).r,3,a)
})

test('December 22 uses a separate daily question set',()=>{
 assert.deepEqual(questionsFor(1),[0,1,2,3,4,5,6])
 assert.deepEqual(questionsFor(2),[7,8,9,10,11,12,13])
})
test('Day two accepts official answers and aliases',async()=>{
 for (const [i,a] of [[7,'CPSC'],[7,'Electrical Engineering major'],[8,'Marcel Reed'],[8,'Reed'],[9,'Swimming'],[9,'Track and Field'],[10,'Panda Express at Polo'],[10,'CFA'],[11,'Aggie Coding Club'],[11,'ACC'],[12,'Route 08'],[12,'8'],[12,'Howdy'],[13,'ENGR102'],[13,'Engineering Lab I - Computation'],[13,'Calculus 1'],[13,'MATH 151']]){
  const result=await confirmGuess(i,a)
  assert.ok(result.r>=0, a+': '+JSON.stringify(result))
 }
 assert.equal((await guess(8,'Johnny Manziel')).r,-1)
 assert.equal((await guess(12,'999')).r,-1)
 assert.equal((await guess(13,'NOTREAL 999')).r,-1)
})
test('Every new canonical entry returns its listed rarity',async()=>{
 const {bank}=await (await GET()).json()
 for(let i=7;i<=34;i++)for(const [tier,entries] of bank[i].tiers.entries()){
  for(const answer of entries)assert.equal((await guess(i,answer)).r,tier,i+': '+answer)
 }
})

test('course corrections preserve the exact course number and require confirmation',async()=>{
 for(const [a,code] of [['cs120','CSCE 120'],['CS 121','CSCE 121'],['comp sci 120','CSCE 120'],['csce-120','CSCE 120'],['ee214','ECEN 214'],['mathh151','MATH 151'],['physics206','PHYS 206'],['csec120','CSCE 120']]){
  const result=await guess(13,a)
  const tier=(await confirmGuess(13,code)).r
  assert.ok(tier>=0,code)
  assert.equal(result.r,-1)
  assert.ok(result.suggestion.startsWith(code+' - '),a)
  assert.equal((await guess(13,result.suggestion)).r,tier)
 }
 for(const a of ['cs999','CSCE 999','120','xyz120'])assert.equal((await guess(13,a)).suggestion,undefined,a)
})
test('additional campus aliases and night service',async()=>{
 for(const [i,a] of [[7,'CSCE'],[8,'QB Marcel Reed'],[9,"Women's swimming"],[10,'MSC Cabo Grill'],[11,'ACM'],[11,'MSC Hospitality'],[12,'Bus Route 01'],[12,'01/04'],[12,'03/05'],[13,'ECEN 248'],[13,'Engineering Mathematics 1']])assert.ok((await confirmGuess(i,a)).r>=0,a)
})
test('course codes and titles resolve independently',async()=>{
 const {bank}=await (await GET()).json()
 for(const [tier,entries] of bank[13].tiers.entries())for(const a of entries){
  const [code,...words]=a.split(' - ')
  assert.equal((await confirmGuess(13,code.replace(' ','').toLowerCase())).r,tier,code)
  assert.ok((await confirmGuess(13,words.join(' - '))).r>=0,a)
 }
})

import { DatabaseSync } from 'node:sqlite'
import {trackEvent, trackGuess, rows} from './app/admin/analytics.ts'
import {admin} from './app/admin/dashboard.ts'
import worker from './worker.ts'
function sqliteAdapter(){
 const db=new DatabaseSync(':memory:')
 const adapter={
  prepare(sql){
   let args=[]
   return {bind(...a){args=a;return this},async run(){return db.prepare(sql).run(...args)},async all(){return {results:db.prepare(sql).all(...args)}}}
  },
  async batch(statements){for(const statement of statements)await statement.run()}
 }
 return adapter
}
const testOrigin='https://aggiellion.com'
const request=(path,body,headers={})=>new Request(testOrigin+path,body===undefined?{headers}:{method:'POST',body:JSON.stringify(body),headers:{'Content-Type':'application/json',Origin:testOrigin,...headers}})
test('D1 analytics deduplicates play events and classifies actual guess results',async()=>{
 const db=sqliteAdapter(),visitor=crypto.randomUUID(),run=crypto.randomUUID()
 const send=(event,score)=>trackEvent(request('/api/analytics',{event,id:crypto.randomUUID(),visitor,run,game:1,score}),db)
 assert.equal((await send('visit')).status,204)
 await send('visit');await send('start');await send('start');await send('complete',400);await send('complete',400)
 const jobs=[]
 for(const a of ['MSC','kallerzzz','zachary','']){
  let res=await worker.fetch(request('/api/guess',{i:0,a,visitor,run,game:1,eventId:crypto.randomUUID()}),{ANALYTICS_DB:db,ASSETS:{fetch(){throw Error('unexpected assets')}}},{waitUntil(p){jobs.push(p)}})
  assert.equal(res.status,200)
 }
 await Promise.all(jobs)
 const counts=await rows(db,'SELECT event,COUNT(*) n FROM activity GROUP BY event')
 assert.deepEqual(counts.map(r=>[r.event,r.n]),[['complete',1],['guess',3],['start',1],['visit',2]])
 assert.deepEqual((await rows(db,"SELECT outcome FROM activity WHERE event='guess' ORDER BY outcome")).map(r=>r.outcome),['accepted','suggested','unmatched'])
 const testBad=await trackEvent(request('/api/analytics',{event:'complete',visitor,run,id:crypto.randomUUID(),game:1,score:701}),db)
 assert.equal(testBad.status,400)
 assert.equal((await trackEvent(request('/api/analytics',{event:'visit',visitor,id:crypto.randomUUID()},{Origin:'https://unrelated.example'}),db)).status,403)
})
const googleEnv=()=>({AGGIELLION_GOOGLE_CLIENT_ID:'test.apps.googleusercontent.com',AGGIELLION_GOOGLE_CLIENT_SECRET:'test-google-secret-not-real',AGGIELLION_ADMIN_EMAIL:'owner@example.com'})
async function googleLogin(env,identity={email:'owner@example.com',email_verified:true,sub:'12345'},badState=false){
 const begin=await admin(request('/admin/google'),env)
 assert.equal(begin.status,303)
 const dest=new URL(begin.headers.get('Location'))
 assert.equal(dest.hostname,'accounts.google.com')
 assert.equal(dest.searchParams.get('code_challenge_method'),'S256')
 const clientCookie=begin.headers.get('Set-Cookie').split(';')[0]
 const state=badState?'fake':dest.searchParams.get('state')
 const original=globalThis.fetch
 let calls=0
 globalThis.fetch=async(url,options)=>{
  calls++
  if(url==='https://oauth2.googleapis.com/token'){
   assert.equal(new URLSearchParams(options.body).get('redirect_uri'),testOrigin+'/admin/google/callback')
   assert.ok(new URLSearchParams(options.body).get('code_verifier'))
   return Response.json({access_token:'test-only',token_type:'Bearer'})
  }
  assert.equal(url,'https://openidconnect.googleapis.com/v1/userinfo')
  assert.equal(options.headers.Authorization,'Bearer test-only')
  return Response.json(identity)
 }
 try{
  const response=await admin(request('/admin/google/callback?code=mock&state='+state,undefined,{Cookie:clientCookie}),env)
  if(badState)assert.equal(calls,0)
  return response
 }finally{globalThis.fetch=original}
}
test('Google sign-in rejects another account, unverified email, spoofed state, and the old password route',async()=>{
 const env={...googleEnv(),ANALYTICS_DB:sqliteAdapter()}
 assert.equal((await googleLogin(env,{email:'other@example.com',email_verified:true,sub:'123'})).status,403)
 assert.equal((await googleLogin(env,{email:'owner@example.com',email_verified:false,sub:'123'})).status,403)
 assert.equal((await googleLogin(env,undefined,true)).status,403)
 assert.equal((await admin(request('/admin/login',{password:'anything'}),env)).status,403)
 assert.equal((await admin(new Request('https://preview.example.com/admin'),env)).status,403)
})
test('private dashboard rejects unauthenticated users, escapes guesses, and supports filters',async()=>{
 const db=sqliteAdapter(),env={ANALYTICS_DB:db,...googleEnv()},visitor=crypto.randomUUID(),run=crypto.randomUUID()
 const before=await admin(request('/admin'),env)
 assert.match(await before.text(),/Sign in/)
 const missing=await admin(request('/admin'),{ANALYTICS_DB:db})
 assert.equal(missing.status,503)
 const signed=await googleLogin(env)
 assert.equal(signed.status,303)
 const setCookie=signed.headers.getSetCookie()[0]
 assert.match(setCookie,/HttpOnly; Secure; SameSite=Lax/)
 const cookie=setCookie.split(';')[0]
 const a='<script>alert(1)</script>'
 await trackGuess(db,request('/api/guess',{i:0,a,visitor,run,game:1,eventId:crypto.randomUUID()}),Response.json({q:'Name a campus building',r:-1}))
 const data=await admin(request('/admin?range=30&game=1&outcome=unmatched',undefined,{Cookie:cookie}),env)
 assert.equal(data.status,200)
 const body=await data.text()
 assert.match(body,/Flight analytics/)
 assert.match(body,/&lt;script&gt;alert\(1\)&lt;\/script&gt;/)
 assert.doesNotMatch(body,/<script>alert/)
 assert.match(body,/Question performance/)
 assert.equal(data.headers.get('Cache-Control'),'no-store')
 const filtered=await admin(request('/admin?outcome=accepted',undefined,{Cookie:cookie}),env)
 assert.doesNotMatch(await filtered.text(),/alert\(1\)/)
 const invalid=await admin(request('/admin',undefined,{Cookie:cookie+'a'}),env)
 assert.match(await invalid.text(),/Sign in/)
})

test('December 21 game and all seven questions appear with no recorded activity',async()=>{
 const db=sqliteAdapter(),env={ANALYTICS_DB:db,...googleEnv()}
 const session=await googleLogin(env)
 const cookie=session.headers.get('Set-Cookie').split(';')[0]
 const get=async path=>(await admin(request(path,undefined,{Cookie:cookie}),env)).text()
 const empty=await get('/admin?range=all&game=1')
 assert.match(empty,/Daily #1 · Dec 21, 2026/)
 const {bank}=await(await GET()).json()
 const questionTable=empty.split('Question performance')[1].split('Answer review')[0]
 for (const [index,question] of questionsFor(1).entries()){
  const escaped=bank[question].q.replace(/&/g,'&amp;').replace(/'/g,'&#39;').replace(/"/g,'&quot;')
  assert.ok(questionTable.includes(escaped),bank[question].q)
  assert.ok(questionTable.includes('game=1&amp;q='+question+'&amp;outcome=unmatched'))
 }
 assert.equal((questionTable.match(/<tbody>/g)||[]).length,1)
 assert.equal((questionTable.match(/<tr>/g)||[]).length,8) // header plus seven questions
 assert.match(questionTable,/<td>0<\/td><td>0 \(—\)<\/td><td>0<\/td><td>0<\/td>/)
 assert.match(empty,/earlier plays and guesses were not collected/)
 const visitor=crypto.randomUUID(),run=crypto.randomUUID()
 await trackEvent(request('/api/analytics',{event:'start',id:crypto.randomUUID(),visitor,run,game:1}),db)
 await trackGuess(db,request('/api/guess',{i:0,a:'made up building',visitor,run,game:1,eventId:crypto.randomUUID()}),Response.json({q:bank[0].q,r:-1}))
 const active=await get('/admin?range=all&game=1&q=0')
 assert.match(active,/made up building/)
 assert.match(active,/<td>1<\/td><td>0 \(0.0%\)<\/td><td>1<\/td><td>0<\/td>/)
 assert.match(active,/<td>1<\/td><td>1<\/td><td>0<\/td><td>—<\/td>/)
})


test('December 23 uses a new seven-question set',()=>{
 assert.deepEqual(questionsFor(3),[14,15,16,17,18,19,20])
 assert.equal(getDailyInfo(new Date('2026-12-23T05:59:59Z')).dayNum,2)
 assert.equal(getDailyInfo(new Date('2026-12-23T06:00:00Z')).dayNum,3)
})
const confirmGuess=async(i,a)=>{
 const result=await guess(i,a)
 return result.suggestion?guess(i,result.suggestion):result
}
test('Professor aliases suggest the full name and confirm at the original rarity',async()=>{
 for(const [input,full,tier] of [
  ['jd kim','JoungDong Kim',2],['J.D. Kim','JoungDong Kim',2],['J D Kim','JoungDong Kim',2],
  ['Jung Dong Kim','JoungDong Kim',2],['Joung Kim','JoungDong Kim',2],['Joung D Kim','JoungDong Kim',2],
  ['Dr Erukhimova','Tatiana Erukhimova',0],['Dr Robert Balog','Robert S. Balog',3],
  ['Hatchell, Rusty','Rusty Hatchell',3],['J D Abbey','James D Abbey',3]
 ]){
  const result=await guess(14,input)
  assert.equal(result.r,-1,input)
  assert.equal(result.suggestion,full,input)
  const confirmed=await guess(14,full)
  assert.equal(confirmed.r,tier,input)
  assert.equal(confirmed.suggestion,undefined,input)
 }
})
test('Day 3 accepts abbreviations, titles and canonical short names',async()=>{
 for(const [i,a] of [[14,'Dr Erukhimova'],[14,'Dawson Nodurft'],[14,'Dr Robert Balog'],[15,'Johnny Football'],[15,'Manziel'],[16,'TAMU'],[16,'Ole Miss'],[16,'Vandy'],[17,'coed volleyball'],[17,'ping pong'],[18,'Northpoint Crossing apartments'],[18,'Park West'],[19,'TI'],[19,'RTX'],[19,'Dashiell'],[20,'CFA'],[20,'Canes'],[20,'Chick fil a College Station']]){
  assert.ok((await confirmGuess(i,a)).r>=0,a)
 }
})
test('Day 3 suggests distinctive misspellings, with confirmation',async()=>{
 for(const [i,a] of [[14,'Tatiana Erukimova'],[15,'Johnny Manzel'],[16,'Vanderbllt'],[17,'Pickelball'],[18,'Northpint Crossing'],[19,'Texas Instrumnts'],[20,'Whatabuger']]){
  const result=await guess(i,a)
  assert.equal(result.r,-1,a)
  assert.ok(result.suggestion,a)
  assert.ok((await guess(i,result.suggestion)).r>=0,a)
 }
})

test('reported missing answers are accepted with intended rarity and aliases',async()=>{
 for(const [i,r,answers] of [
  [14,3,['Rusty Hatchell','Dr. Hatchell','Rusty E Hatchell','Hatchell, Rusty']],
  [19,3,['lcra','Lower Colorado River Authority']],
  [19,1,['ibm','International Business Machines']],
  [19,2,['tsmc','TSMC Arizona','Taiwan Semiconductor Manufacturing Company']]
 ])for(const a of answers)assert.equal((await confirmGuess(i,a)).r,r,a)
})
test('expanded faculty roster and fair lists accept additional verified answers',async()=>{
 const {bank}=await(await GET()).json()
 assert.ok(bank[14].tiers.flat().length>=4300)
 assert.ok(bank[19].tiers.flat().length>=480)
 for(const [i,a] of [[14,'Sandra Acosta'],[14,'David W Bapst'],[14,'Aburto Guerrero, Felipe Andres'],[14,'Dr. Aburto Guerrero'],[14,'James Abbey'],[19,'Micron'],[19,'Qorvo'],[19,'Applied Materials'],[19,'CITGO'],[19,'Crown Castle'],[19,'DPR Construction'],[19,'Diamondback Energy'],[19,'Wisenbaker Builder Services Inc']])assert.ok((await confirmGuess(i,a)).r>=0,a)
 for(const [i,a] of [[14,'Rusty Hatchel'],[14,'Sandra Acosta'+'t'],[19,'Taiwan Semiconductr']]){
  const result=await guess(i,a)
  assert.equal(result.r,-1,a);assert.ok(result.suggestion,a)
  assert.ok((await guess(i,result.suggestion)).r>=0,a)
 }
 assert.equal((await guess(14,'qzxxyz')).r,-1)
 assert.equal((await guess(14,'qzxxyz')).suggestion,undefined)
})

test('December 23 accepts verified additions and common wording across all seven prompts',async()=>{
 for(const [i,examples] of [
  [14,['Chris Cherry','Dr. Nathan Chiang','Susie Gronseth','JD Kim','Luo, Wenhao']],
  [15,['Marc Menchaca','Granger Smith','Manziel, Johnny']],
  [16,['UTK','Texas AM','t.u.','Miss State','SCAR','Florida Gators']],
  [17,['IM co-ed volleyball','Outdoor soccer league (8v8)','tennis doubles','3v3 bball']],
  [18,['Redpoint','Berkeley House','The Jane','Otto','Rev Northgate','Dwell at 1600','University Place Condos']],
  [19,['BASF','Dow Chemical Company','Samsung Austin Semiconductor','Buc-ee’s','PNNL','The Beck Group LLC']],
  [20,['Dutch Bros','Insomnia Cookies','CFA in College Station, TX','Canes Chicken','Mojo Tortilla']]
 ])for(const answer of examples)assert.ok((await confirmGuess(i,answer)).r>=0,answer)
 for(const answer of ['the ion','ION','Ion College Station','The Ion Apartments','Ion at Northgate','The Ion apartment complex in College Station, TX','Ion College Station Apartments','Ion Apts CStat']){
  assert.equal((await confirmGuess(18,answer)).r,1,answer)
 }
 for(const answer of ['the','apartments','college station','northgate','the apartment complex','unknown xyzzy']){
  assert.equal((await guess(18,answer)).r,-1,answer)
 }
})

test('Christmas Eve rolls over at Central midnight and stays in the archive',async()=>{
 assert.equal(getDailyInfo(new Date('2026-12-24T05:59:59Z')).dayNum,3)
 assert.equal(getDailyInfo(new Date('2026-12-24T06:00:00Z')).dayNum,4)
 assert.deepEqual(questionsFor(4),[21,22,23,24,25,26,27])
 assert.equal(pastGames(5)[0].day,4)
 for(const [i,examples] of [
  [21,['WCL','Wehner','Reed Arena','Mays']],
  [22,['Lulu','Amazon','Aerie','Tecovas']],
  [23,['Caruso','Wade Taylor','Kaniya Boyd','Chennedy Carter','PJ Haggerty','Sydney Colson']],
  [24,['University Dr','Wellborn Rd','Texas Ave S','George Bush','Holleman','Yale Cir']],
  [25,['Mays','College of Engineering','EnMed','Bush School','PVFA']],
  [26,['the chicken','Logies','The Corner','Dixie Chicken']],
  [27,['Home Alone','Elf','Die Hard','The Grinch','Polar Express','Home Alone 2','Klaus']]
 ]) {
  for(const a of examples)assert.ok((await confirmGuess(i,a)).r>=0,a)
  assert.equal((await guess(i,'qzxxyyz')).r,-1)
 }
})

test('every Christmas Eve alias scores at its assigned tier',async()=>{
 const {day4Bank}=await import('./app/api/guess/day4.ts')
 for(const [index,row] of day4Bank.entries()){
  for(const [tier,entries] of row.slice(1).entries()){
   for(const answer of entries.flat())assert.equal((await confirmGuess(21+index,answer)).r,tier,answer)
  }
 }
})

test('Christmas movies accept multilingual titles, TV releases, shorts and horror',async()=>{
 const {bank}=await (await GET()).json()
 assert.ok(bank[27].tiers.flat().length>1800)
 for(const [title,aliases] of [
  ['Home Alone',['나 홀로 집에','ホーム・アローン','小鬼当家','Один дома','Mi pobre angelito','Kevin allein zu Haus']],
  ['Tokyo Godfathers',['東京ゴッドファーザーズ','도쿄 갓파더즈','東京教父']],
  ['Just Another Christmas',['Tudo Bem no Natal Que Vem']],
  ['The Polar Express',['El Expreso Polar','Le Pôle express']],
  ['The Shop Around the Corner',['Rendezvous nach Ladenschluß']],
  ['Home Alone 2',['Home Alone II']],
  ['A Christmas Carol',['A Xmas Carol','Cuento de Navidad']]
 ]){
  const r=(await confirmGuess(27,title)).r
  assert.ok(r>=0,title)
  for(const a of aliases)assert.equal((await confirmGuess(27,a)).r,r,a)
 }
 for(const a of ['Feliz Navidad','Santa Jaws','A Naija Christmas','Christmas in Lagos','Joulutarina','The Tower','A Royal Montana Christmas','Shrek the Halls','Christmas Under Wraps','Silent Night Deadly Night','Christmas in August','Bada Din','Frosty the Snowman'])assert.ok((await confirmGuess(27,a)).r>=0,a)
 for(const a of ['Christmas qzxxv fake title','不存在的电影xyz','🎄','...'])assert.equal((await guess(27,a)).r,-1,a)
})
test('Texas A&M basketball includes historic players from both programs',async()=>{
 const {bank}=await (await GET()).json()
 assert.ok(bank[23].tiers.flat().length>850)
 for(const a of ['Billy Adams','Billy J. Adams','Adams, Billy','Cissy Auclair','Amy Yates','Jeffery Addai','Shonlote Allen','Wade Taylor 4','Quenton Jackson','Khris Middleton','Sydney Colson','Caruso'])assert.ok((await confirmGuess(23,a)).r>=0,a)
 for(const [i,a] of [[23,'Alex Carusso'],[27,'Tokyo Godfathrs']]){
  const r=await guess(i,a)
  assert.ok(r.suggestion,a)
  assert.ok((await guess(i,r.suggestion)).r>=0)
 }
})

test('all prompts ignore capitalization on full answers while shortcuts still require confirmation',async()=>{
 const {bank}=await (await GET()).json()
 for(const [i,{tiers}] of bank.entries()){
  const name=tiers.flat().find(n=>n.toLowerCase()!==n)
  for(const value of [name.toLowerCase(),name.toUpperCase()]){
   const result=await guess(i,value)
   assert.equal(result.r,tiers.findIndex(t=>t.includes(name)),value)
   assert.equal(result.suggestion,undefined,value)
  }
 }
 for(const value of ['JAMES','jAmEs','James Pkwy.']){
  const result=await guess(24,value)
  assert.equal(result.r,-1)
  assert.equal(result.suggestion,'James Pkwy')
  assert.equal((await guess(24,result.suggestion)).r,3)
 }
})

test('Christmas Day opens at College Station midnight, then remains in the archive',async()=>{
 assert.equal(getDailyInfo(new Date('2026-12-25T05:59:59Z')).dayNum,4)
 assert.equal(getDailyInfo(new Date('2026-12-25T06:00:00Z')).dayNum,5)
 assert.deepEqual(questionsFor(5),[28,29,30,31,32,33,34])
 assert.equal(pastGames(6)[0].day,5)
 for(const [i,examples] of [
  [28,['msc','fish pond bus stop','Ross & Bizzell','Park West','White Creek']],
  [29,['Obama','Lady Gaga','George Strait','Johnny Football']],
  [30,['CFA','Panda','Houston Street Subs','Starbucks']],
  [31,["Women's Rugby",'club soccer','Trap and Skeet','rowing','hockey']],
  [32,['Sully','Bonfire Memorial','Matthew Gaines','12th Man Statue']],
  [33,['Mu','Khris Middleton','Fred Kerley','Maggie Malone','Shaine Casas']],
  [34,['Last Christmas','Jingle Bells','Feliz Navidad','All I Want for Christmas Is You','Silent Night','Christmas in Killarney','첫눈','O Holy Night']]
 ]){
  for(const a of examples)assert.ok((await confirmGuess(i,a)).r>=0,a)
  assert.equal((await guess(i,'xxxqqqzzz')).r,-1)
 }
})
test('Christmas Day aliases return their listed tiers after confirmation',async()=>{
 const {day5Bank}=await import('./app/api/guess/day5.ts')
 for(const [j,row] of day5Bank.entries())for(const [t,group] of row.slice(1).entries())
  for(const a of group.flat())assert.equal((await confirmGuess(j+28,a)).r,t,a)
})
test('Christmas Day player reports, visitors and alternate recordings',async()=>{
 for(const [i,text] of [[31,'tennis'],[29,'drake'],[29,'Suni Lee'],[29,'Lionel Messi'],[29,'Luis Palma'],[29,'Pat Green'],[29,'Mike Ryan'],[29,'Randy Rogers Band'],[33,'Tetsuo Okamoto'],[33,'Boone Niederhofer'],[34,'Payapang Daigdig'],[34,'Miss Kita Kung Christmas']]){
  assert.ok((await guess(i,text)).r>=0,text)
 }
 for(const [i,text,title] of [[31,'club tennis','Tennis'],[31,"women’s tennis club",'Tennis'],[31,'ping pong','Table Tennis'],[29,'Messi','Lionel Messi'],[29,'Sunisa Lee','Suni Lee'],[34,'santa tell naughty version','Santa Tell Me'],[34,'Santa Tell Me (Naughty Version)','Santa Tell Me'],[34,'Last Christmas (Acoustic Version)','Last Christmas'],[34,'Santa Tell Me by Ariana Grande','Santa Tell Me']]){
  const result=await guess(i,text)
  assert.equal(result.r,-1,text)
  assert.equal(result.suggestion,title,text)
  assert.ok((await guess(i,title)).r>=0,title)
 }
 assert.equal((await guess(34,'xxxyyyzz (Naughty Version)')).suggestion,undefined)
})

import {encodeShare,decodeShare,renderSharePage} from './app/share.ts'
test('share link encodes, decodes, renders card and rejects invalid codes',async()=>{
 const code=encodeShare(5,[4,3,2,1,0,-1,4])
 assert.equal(code,'5-43210x4')
 const decoded=decodeShare(code)
 assert.deepEqual(decoded,{day:5,runs:[4,3,2,1,0,-1,4],score:385})
 assert.equal(decodeShare('bad-code'),null)
 const res=await renderSharePage(code,'https://aggiellion.com/s/'+code)
 assert.equal(res.status,200)
 const html=await res.text()
 assert.ok(html.includes('385'))
 assert.ok(html.includes('385 / 700 ft'))
 assert.ok(html.includes('FRI, DEC 25'))
 assert.ok(html.includes("Play today&rsquo;s AGGIELLION"))
 const notFound=await renderSharePage('invalid','https://aggiellion.com/s/invalid')
 assert.equal(notFound.status,404)
 const mockDb={
  prepare:()=>({bind:()=>({run:async()=>({}),all:async()=>({results:[{total:10,below:7}]})})}),
  batch:async()=>[]
 }
 const withPct=await (await renderSharePage(code,'https://aggiellion.com/s/'+code,mockDb)).text()
 assert.ok(withPct.includes("Better than 70% of today&#39;s players"))
})

test('Dec 26 Central midnight, answer tiers and short forms',async()=>{
 assert.equal(getDailyInfo(new Date('2026-12-26T06:00:00Z')).dayNum,6)
 assert.deepEqual(questionsFor(6),[35,36,37,38,39,40,41])
 const {day6Bank}=await import('./app/api/guess/day6.ts')
 for(const [j,row] of day6Bank.entries()){
  for(const [t,group] of row.slice(1).entries())
   for(const a of group.flat())assert.equal((await confirmGuess(j+35,a)).r,t,a)
  assert.equal((await guess(j+35,'xxxqqqzzz')).r,-1)
 }
 for(const [j,a] of ['sbisa cookies','CS minor','Galveston, TX','engl210','FIJI','msc fish','the century tree'].entries())
  assert.ok((await confirmGuess(j+35,a)).r>=0,a)
})

test('Daily 5 reported shorthand suggests the correct answer before scoring',async()=>{
 for(const [i,a,title] of [
  [28,'Northpoint','Hensel'],[28,'Lofts at wolf pen creek','Holleman / Dartmouth'],
  [28,'JUNCTION BOYS ROAD','Junction Boys'],[28,'Simpson drill field','MSC'],
  [28,'Jones butler','Jones Butler / Harvey Mitchell'],[28,'Welsh','Southwest Parkway / Welsh'],
  [29,'tec cruz','Ted Cruz'],[30,"Reveille's American Grill","Rev's American Grill"],
  [30,'Grill at pavillion','The Grill at the Pavilion'],[30,'Top of rudder','The University Club'],
  [31,'Indoor soccer','Soccer'],[32,'Ross','Lawrence Sullivan Ross Statue'],
  [32,'Oil','The Roughneck'],[32,'Mike Wazowski','Mike Wazowski Statue'],
  [33,'Smith','Julie Smith'],[33,'Jim','Jim Howard'],[33,'James','Jim Howard'],
  [33,'John','Jack Mahan'],[33,'Michael','Mike Stulce'],
  [34,'Dominique the donkey','Dominick the Donkey'],[34,'ukrainian bell carol','Carol of the Bells']
 ]){
  assert.equal((await guess(i,a)).suggestion,title,a)
  assert.ok((await confirmGuess(i,a)).r>=0,a)
 }
 for(const [i,a] of [[29,'Bevo'],[29,'Pete Hegseth'],[30,'Azimuth cafe'],[30,'Bagel block'],[31,'Quidditch'],[34,'This December']])
  assert.ok((await guess(i,a)).r>=0,a)
 for(const [i,a] of [[28,'Elephant Walk'],[28,'31'],[30,'Chipotle'],[31,'Battleship'],[33,'Alex Caruso'],[33,'Jones']])
  assert.equal((await confirmGuess(i,a)).r,-1,a)
})

test('Dec 27 Central midnight, question order and confirmed tiers',async()=>{
 assert.equal(getDailyInfo(new Date('2026-12-27T06:00:00Z')).dayNum,7)
 assert.deepEqual(questionsFor(7),[42,43,44,45,46,47,48])
 const {day7Bank}=await import('./app/api/guess/day7.ts')
 for(const [j,row] of day7Bank.entries()){
  for(const [t,group] of row.slice(1).entries())
   for(const a of group.flat())assert.equal((await confirmGuess(j+42,a)).r,t,a)
  assert.equal((await guess(j+42,'xxxqqqzzz')).r,-1)
 }
 assert.ok((await confirmGuess(43,'Dr. JD Kim')).r>=0)
})

test('Dec 28 Central midnight and all seven answer groups',async()=>{
 assert.equal(getDailyInfo(new Date('2026-12-28T06:00:00Z')).dayNum,8)
 assert.deepEqual(questionsFor(8),[49,50,51,52,53,54,55])
 const {day8Bank}=await import('./app/api/guess/day8.ts')
 assert.equal(day8Bank[3].slice(1).flat().length,48)
 for(const [j,row] of day8Bank.entries()){
  for(const [t,group] of row.slice(1).entries())
   for(const a of group.flat())assert.equal((await confirmGuess(j+49,a)).r,t,a)
 }
 assert.equal((await confirmGuess(52,'Michigan')).r,-1)
})
