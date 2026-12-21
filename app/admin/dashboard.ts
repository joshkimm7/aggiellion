import {getDailyInfo,gameDate,questionsFor} from '../daily.ts'
import {questionTitle} from '../api/guess/route.ts'
import {initialize,rows,today,daysAgo,sameOrigin,type AnalyticsEnv} from './analytics.ts'
const e=(v:unknown)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
const num=(v:unknown)=>Number(v||0).toLocaleString('en-US')
const rate=(a:number,b:number)=>b?(a/b*100).toFixed(1)+'%':'—'
const cookie='aggiellion_admin'
const enc=new TextEncoder()
const hex=(a:ArrayBuffer)=>Array.from(new Uint8Array(a),b=>b.toString(16).padStart(2,'0')).join('')
async function mac(secret:string,data:string){
 const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign'])
 return hex(await crypto.subtle.sign('HMAC',key,enc.encode(data)))
}
async function equal(a:string,b:string){const x=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(a))),y=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(b)));let d=0;for(let i=0;i<x.length;i++)d|=x[i]^y[i];return d===0}
async function authorized(req:Request,secret:string){
 const session=req.headers.get('cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith(cookie+'='))?.slice(cookie.length+1)||''
 const [exp,nonce,sig]=session.split('.')
 if(!/^\d+$/.test(exp)||Number(exp)<=Date.now()||Number(exp)>Date.now()+12*3600000||!nonce||!sig)return false
 return equal(sig,await mac(secret,exp+'.'+nonce))
}
const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'same-origin','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"}
function html(body:string,status=200){
 return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aggiellion Admin</title><style>'+css+'</style>'+body+'</html>',{status,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}})
}
function redirect(cookieValue?:string){return new Response(null,{status:303,headers:{...headers,Location:'/admin',...(cookieValue?{'Set-Cookie':cookieValue}:{})}})}
function login(message='',status=200){
 return html('<main class="login"><div class="brand">AGGIELLION <span>ADMIN</span></div><h1>Sign in</h1><p>Private game analytics.</p><form method="post" action="/admin/login"><label for="password">Admin password</label><input id="password" name="password" type="password" autocomplete="current-password" required autofocus><button class="primary">Sign in</button></form>'+ (message?'<p class="error">'+e(message)+'</p>':'')+'</main>',status)
}
function select(name:string,value:string,options:[string,string][]){return '<select name="'+name+'" aria-label="'+name+'">'+options.map(([v,l])=>'<option value="'+e(v)+'"'+(v===value?' selected':'')+'>'+e(l)+'</option>').join('')+'</select>'}
const css=`
:root{color-scheme:light;--maroon:#500000;--ink:#302b2b;--muted:#756e70;--line:#e9e3e3;--bg:#f8f5f3;--card:#fff}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.55 system-ui,-apple-system,BlinkMacSystemFont,sans-serif}header{background:var(--maroon);color:white;padding:20px max(24px,calc((100vw - 1320px)/2));display:flex;justify-content:space-between;align-items:center;gap:20px}.brand{font-weight:850;letter-spacing:1px;font-size:20px}.brand span{font-size:11px;font-weight:600;letter-spacing:1.5px;border:1px solid currentColor;padding:4px 7px;margin-left:6px;vertical-align:middle}header a{color:#fff}header form{margin:0}main{max-width:1360px;margin:auto;padding:32px 24px}h1{font-size:32px;letter-spacing:-1px;margin:0 0 4px}h2{font-size:18px;margin:0 0 16px}p{color:var(--muted);margin:4px 0 16px}.top{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap}.filters{display:flex;flex-wrap:wrap;align-items:center;gap:8px}select,input,button{font:inherit;border:1px solid #d7cdcd;background:white;color:var(--ink);padding:9px 12px;border-radius:3px;min-height:40px}button{cursor:pointer;font-weight:650}.primary{background:var(--maroon);border-color:var(--maroon);color:white}header button{background:transparent;border-color:#aa7777;color:white}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:24px 0}.metric,.panel{background:var(--card);border:1px solid var(--line);padding:20px;border-radius:4px;box-shadow:0 2px 6px #43202005}.metric label{display:block;color:var(--muted);font-size:12px;font-weight:650}.metric strong{display:block;font-size:32px;line-height:1.3;letter-spacing:-.9px;font-variant-numeric:tabular-nums;margin:5px 0}.metric small{color:var(--muted)}.layout{display:grid;grid-template-columns:1.6fr 1fr;gap:16px}.panel{margin-bottom:16px}.chart{display:grid;gap:8px}.chartrow{display:grid;grid-template-columns:86px 1fr 76px;gap:10px;align-items:center;font-size:12px}.track{height:20px;background:#f0e9e7;position:relative}.bar{height:100%;background:#a36c6c}.playbar{position:absolute;left:0;top:5px;height:10px;background:#500000}.legend{display:flex;gap:16px;margin:10px 0 0;color:var(--muted);font-size:12px}.swatch{display:inline-block;width:10px;height:10px;margin-right:5px;background:#a36c6c}.swatch.dark{background:#500000}.tablewrap{overflow:auto}table{width:100%;border-collapse:collapse;text-align:left;white-space:normal}th{color:var(--muted);font-size:12px;background:#faf8f7;text-transform:uppercase;letter-spacing:.4px}th,td{padding:10px 12px;border-bottom:1px solid var(--line)}td{overflow-wrap:anywhere}.right{text-align:right;font-variant-numeric:tabular-nums}.pill{display:inline-block;padding:3px 7px;background:#f4e9e8;color:#702c2c;border-radius:3px;font-size:11px;font-weight:650}.empty{padding:22px;color:var(--muted);text-align:center}.login{max-width:440px;margin:12vh auto;background:white;padding:30px;border:1px solid var(--line)}.login .brand{color:var(--maroon);margin-bottom:28px}.login label{display:block;font-weight:650}.login input,.login button{display:block;width:100%;margin:8px 0 12px}.error{color:#a21818}.section-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.foot{font-size:12px;color:var(--muted)}@media(max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}.layout{grid-template-columns:1fr}}@media(max-width:500px){main{padding:20px 12px}.grid{gap:8px}.metric,.panel{padding:13px}.metric strong{font-size:25px}header{padding:14px 12px}.brand{font-size:15px}.chartrow{grid-template-columns:62px 1fr 55px;gap:5px}h1{font-size:26px}table{font-size:12px}td,th{padding:8px}}`
export async function admin(request:Request,env:AnalyticsEnv){
 const url=new URL(request.url),path=url.pathname
 if(path==='/api/admin'||path==='/api/admin/'||path==='/admin/')return redirect()
 const secret=env.AGGIELLION_ADMIN_PASSWORD
 if(!secret||secret.length<16)return html('<main><h1>Admin unavailable</h1><p>Configure the admin password in Cloudflare.</p></main>',503)
 if(path==='/admin/login'&&request.method==='POST'){
  if(!sameOrigin(request))return login('Invalid request.',403)
  const raw=await request.text()
  if(raw.length>2048)return login('Invalid password.',400)
  const password=new URLSearchParams(raw).get('password')||''
  if(!await equal(password,secret))return login('Incorrect password.',401)
  const payload=(Date.now()+12*3600000)+'.'+crypto.randomUUID()
  return redirect(cookie+'='+payload+'.'+await mac(secret,payload)+'; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=43200')
 }
 if(path==='/admin/logout'&&request.method==='POST'&&sameOrigin(request))return redirect(cookie+'=; Path=/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0')
 if(!await authorized(request,secret))return login()
 if(path!=='/admin'||request.method!=='GET')return html('<main>Not found.</main>',404)
 if(!env.ANALYTICS_DB)return html('<main><h1>Database unavailable</h1><p>Connect ANALYTICS_DB in Cloudflare.</p></main>',503)
 try{
  const db=env.ANALYTICS_DB;await initialize(db)
  const range=['1','7','30','90','all'].includes(url.searchParams.get('range')||'')?url.searchParams.get('range')!:'7'
  const end=today(),start=range==='all'?'0000-01-01':daysAgo(end,Number(range)-1)
  const current=getDailyInfo().dayNum
  const requestedGame=url.searchParams.get('game')
  const game=requestedGame==='all'?'all':requestedGame&&/^\d{1,7}$/.test(requestedGame)&&Number(requestedGame)>=1&&Number(requestedGame)<=current?String(Number(requestedGame)):String(current)
  const gameName=(day:number)=>'Daily #'+day+' · '+gameDate(day)
  const scheduled=Array.from({length:current},(_,i)=>current-i)
  const periodGames=scheduled.slice(0,range==='all'?scheduled.length:Number(range))
  const outcome=['unmatched','suggested','accepted','all'].includes(url.searchParams.get('outcome')||'')?url.searchParams.get('outcome')!:'unmatched'
  const requestedQuestion=url.searchParams.get('q')||''
  const q=/^\d{1,6}$/.test(requestedQuestion)&&(game==='all'||questionsFor(Number(game)).some(i=>i===Number(requestedQuestion)))?requestedQuestion:'all'
  const search=(url.searchParams.get('search')||'').slice(0,120)
  const base="day>=? AND day<=?",args=[start,end]
  const metricsSql="SELECT COUNT(DISTINCT visitor) visitors,COUNT(DISTINCT CASE WHEN event='start' THEN visitor END) players, SUM(event='visit') visits,SUM(event='start') starts,SUM(event='complete') completed,AVG(CASE WHEN event='complete' THEN score END) avgscore,SUM(event='guess') guesses,SUM(event='guess' AND outcome='accepted') accepted,SUM(event='guess' AND outcome='unmatched') unmatched FROM activity WHERE "
  const [summary,trend,observedGames,rarities,observedStats]=await Promise.all([
   rows(db,metricsSql+base,...args),
   rows(db,"SELECT day,COUNT(DISTINCT visitor) visitors,COUNT(DISTINCT CASE WHEN event='start' THEN visitor END) players,SUM(event='complete') completed FROM activity WHERE "+base+" GROUP BY day ORDER BY day DESC LIMIT 90",...args),
   rows(db,"SELECT game, COUNT(DISTINCT CASE WHEN event='start' THEN visitor END) players,SUM(event='start') starts,SUM(event='complete') completed,AVG(CASE WHEN event='complete' THEN score END) avgscore FROM activity WHERE "+base+" AND game IS NOT NULL GROUP BY game ORDER BY game DESC LIMIT 200",...args),
   rows(db,"SELECT tier,COUNT(*) count FROM activity WHERE event='guess' AND outcome='accepted' AND "+base+(game==='all'?'':' AND game=?')+" GROUP BY tier ORDER BY tier",...args,...(game==='all'?[]:[Number(game)])),
   rows(db,"SELECT game,question,MAX(prompt) prompt,COUNT(*) guesses,SUM(outcome='unmatched') unmatched,SUM(outcome='suggested') suggested,SUM(outcome='accepted') accepted FROM activity WHERE event='guess' AND "+base+(game==='all'?'':' AND game=?')+" GROUP BY game,question ORDER BY game DESC,question",...args,...(game==='all'?[]:[Number(game)]))
  ])
  // Start from the published schedule, then overlay actual analytics. An unanswered
  // question and an unplayed daily game must remain visible with recorded zeroes.
  const periodIds=[...new Set([...periodGames,...observedGames.map(r=>Number(r.game)),...(game==='all'?[]:[Number(game)])])].filter(d=>d>=1&&d<=current).sort((a,b)=>b-a)
  const games=periodIds.map(day=>({game:day,players:0,starts:0,completed:0,avgscore:null,...observedGames.find(r=>Number(r.game)===day)}))
  const reviewDays=game==='all'?periodIds:[Number(game)]
  const observed=new Map(observedStats.map(r=>[r.game+':'+r.question,r]))
  const stats=reviewDays.flatMap(day=>questionsFor(day).map((question,index)=>({
   game:day,question,round:index+1,prompt:questionTitle(question),guesses:0,accepted:0,unmatched:0,suggested:0,
   ...observed.get(day+':'+question), // factual counts only
  })))
  const questions=[...new Map(stats.map(r=>[r.question,{question:r.question,prompt:questionTitle(r.question)}])).values()]
  const queryArgs:(string|number)[]=[...args];let where="event='guess' AND "+base
  if(game!=='all'){where+=" AND game=?";queryArgs.push(Number(game))}
  if(q!=='all'){where+=" AND question=?";queryArgs.push(Number(q))}
  if(outcome!=='all'){where+=" AND outcome=?";queryArgs.push(outcome)}
  if(search){where+=" AND instr(lower(answer),lower(?))>0";queryArgs.push(search)}
  const guesses=await rows(db,"SELECT game,question,MAX(prompt) prompt,MIN(answer) answer,outcome,COUNT(*) count,COUNT(DISTINCT visitor) visitors,MAX(day) last FROM activity WHERE "+where+" GROUP BY game,question,answer_key,outcome ORDER BY count DESC,last DESC LIMIT 250",...queryArgs)
  const m=summary[0]||{},trendMap=new Map(trend.map(r=>[r.day,r])),chartDays=range==='all'?30:Number(range)
  const max=Math.max(1,...trend.map(r=>Number(r.visitors)))
  const cards=[['Unique visitors',num(m.visitors),'Anonymous browsers'],['Unique players',num(m.players),rate(m.players,m.visitors)+' of visitors started'],['Games started',num(m.starts),'Includes archive and replays'],['Games completed',num(m.completed),rate(m.completed,m.starts)+' completion rate'],['Page views',num(m.visits),'Game page loads'],['Average score',m.avgscore==null?'—':Math.round(m.avgscore)+' / 700','Completed games'],['Answer attempts',num(m.guesses),rate(m.accepted,m.guesses)+' accepted'],['Unmatched guesses',num(m.unmatched),'No valid match or suggestion']]
  const chart=Array.from({length:chartDays},(_,i)=>{let day=daysAgo(end,chartDays-1-i),r=trendMap.get(day)||{visitors:0,players:0};return '<div class="chartrow"><span>'+e(day.slice(5))+'</span><div class="track" aria-label="'+e(r.visitors)+' visitors, '+e(r.players)+' players"><div class="bar" style="width:'+Math.min(100,r.visitors/max*100)+'%"></div><div class="playbar" style="width:'+Math.min(100,r.players/max*100)+'%"></div></div><span class="right">'+num(r.visitors)+' / '+num(r.players)+'</span></div>'}).join('')
  const table=(cols:string[],body:string)=>'<div class="tablewrap"><table><thead><tr>'+cols.map(c=>'<th>'+e(c)+'</th>').join('')+'</tr></thead><tbody>'+(body||'<tr><td colspan="'+cols.length+'" class="empty">No activity in this period yet.</td></tr>')+'</tbody></table></div>'
  const cell=(v:unknown)=>'<td>'+e(v)+'</td>'
  const gameOpts:[string,string][]=[['all','All daily games'],...scheduled.map(day=>[String(day),gameName(day)] as [string,string])]
  if(game!=='all'&&!gameOpts.some(x=>x[0]===game))gameOpts.push([game,'Daily #'+game])
  const qOpts:[string,string][]=[['all','All questions'],...questions.map(r=>[String(r.question),r.prompt] as [string,string])]
  const rar=['Fish','Sophomore','Junior','Senior','Reveille']
  return html('<header><div class="brand">AGGIELLION <span>ADMIN</span></div><div class="filters"><a href="/">Open game</a><form method="post" action="/admin/logout"><button>Sign out</button></form></div></header><main>'+
   '<div class="top"><div><h1>Flight analytics</h1><p>College Station time · '+e(end)+' · site-wide overview</p></div><form class="filters" action="/admin"><input type="hidden" name="game" value="'+e(game)+'">'+select('range',range,[['1','Today'],['7','Last 7 days'],['30','Last 30 days'],['90','Last 90 days'],['all','All time']])+'<button class="primary">Refresh</button></form></div>'+
   '<div class="grid">'+cards.map(([label,value,note])=>'<div class="metric"><label>'+e(label)+'</label><strong>'+e(value)+'</strong><small>'+e(note)+'</small></div>').join('')+'</div>'+
   '<div class="layout"><section class="panel"><h2>Visitors and players by day'+(range==='all'?' · last 30 days':'')+'</h2><div class="chart">'+chart+'</div><div class="legend"><span><i class="swatch"></i>Visitors</span><span><i class="swatch dark"></i>Players</span></div></section><div><section class="panel"><h2>Daily games</h2>'+table(['Game','Players','Starts','Finished','Avg score'],games.map(r=>'<tr><td><a href="/admin?range='+e(range)+'&amp;game='+e(r.game)+'">'+e(gameName(r.game))+'</a></td>'+cell(num(r.players))+cell(num(r.starts))+cell(num(r.completed))+cell(r.avgscore==null?'—':Math.round(r.avgscore))+'</tr>').join(''))+'</section><section class="panel"><h2>Accepted answers by rarity'+(game==='all'?'':' · Daily #'+e(game))+'</h2>'+table(['Rarity','Answers'],rar.map((label,i)=>'<tr>'+cell(label)+cell(num(rarities.find(r=>r.tier===i)?.count))+'</tr>').join(''))+'</section></div></div>'+
   '<section class="panel"><div class="section-head"><div><h2>Question performance · '+e(game==='all'?'All daily games':gameName(Number(game)))+'</h2><p>All published questions are shown, including those with no recorded attempts.</p></div><form class="filters" action="/admin"><input type="hidden" name="range" value="'+e(range)+'">'+select('game',game,gameOpts)+'<button class="primary">View game</button></form></div>'+
   table(['Game','Round','Question','Attempts','Accepted','Unmatched','Suggestions'],stats.map(r=>'<tr>'+cell(gameName(r.game))+cell(r.round)+'<td><a href="/admin?range='+e(range)+'&amp;game='+e(r.game)+'&amp;q='+e(r.question)+'&amp;outcome=unmatched#answer-review">'+e(questionTitle(r.question))+'</a></td>'+cell(num(r.guesses))+cell(num(r.accepted)+' ('+rate(r.accepted,r.guesses)+')')+cell(num(r.unmatched))+cell(num(r.suggested))+'</tr>').join(''))+'</section>'+
   '<section class="panel" id="answer-review"><div class="section-head"><h2>Answer review</h2><small class="foot">Most frequent first · up to 250 groups</small></div><form class="filters" action="/admin"><input type="hidden" name="range" value="'+e(range)+'">'+select('game',game,gameOpts)+select('q',q,qOpts)+select('outcome',outcome,[['unmatched','Unmatched guesses'],['suggested','Autocorrect suggestions'],['accepted','Accepted answers'],['all','All attempts']])+'<input name="search" placeholder="Search guesses" value="'+e(search)+'"><button class="primary">Apply filters</button></form><div style="height:16px"></div>'+
   table(['Daily','Question','Guess','Outcome','Attempts','Visitors','Last seen'],guesses.map(r=>'<tr>'+cell('#'+r.game)+cell(r.prompt)+cell(r.answer)+'<td><span class="pill">'+e(r.outcome)+'</span></td>'+cell(num(r.count))+cell(num(r.visitors))+cell(r.last)+'</tr>').join(''))+'</section>'+
   '<p class="foot">Analytics began late on Dec 21, 2026. Counts for that game cover recorded activity since deployment; earlier plays and guesses were not collected. A zero means no recorded activity in the selected period. Unique visitors and players are estimates based on browser IDs, not verified people. Scores and play events are reported by the game client. No IP addresses or account names are stored. Autocorrect suggestions are separate from unmatched guesses.</p></main>')
 }catch(err){console.error('Aggiellion analytics query failed',err instanceof Error?err.message:'unknown');return html('<main><h1>Analytics temporarily unavailable</h1><p>Check the database binding and retry.</p><a href="/admin">Retry</a></main>',503)}
}
