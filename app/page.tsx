'use client'
import {useEffect,useRef,useState} from 'react'
import {getDailyInfo,pastGames,questionsFor} from './daily'
import {scene} from './scene'
import {track,guessTelemetry} from './telemetry'
const tiers=['Fish','Sophomore','Junior','Senior','Reveille'],gain=[10,30,60,85,100],colors=['#fff','#7cf2af','#78caff','#df93ff','#ffc955']
const tierTaglines=[
 'AAAA.......',
 'A! A! A! A! A!',
 'A! A! A! Whoop!',
 'A! Whoop!',
 "Gig'emmmmmm!!!!"
]
const maxHeight=7*Math.max(...gain)
function TierBadge({tier,color}:{tier:number,color:string}){
 return <svg className="tierBadge" viewBox="0 0 16 16" shapeRendering="crispEdges" style={{color}} aria-hidden="true">
  {tier===4&&<><rect x="2" y="10" width="12" height="3"/><rect x="2" y="5" width="2" height="5"/><rect x="7" y="3" width="2" height="7"/><rect x="12" y="5" width="2" height="5"/><rect x="4" y="8" width="3" height="2"/><rect x="9" y="8" width="3" height="2"/></>}
  {tier===3&&<><rect x="5" y="2" width="6" height="2"/><rect x="3" y="4" width="10" height="3"/><rect x="3" y="7" width="3" height="5"/><rect x="10" y="7" width="3" height="5"/><rect x="5" y="12" width="6" height="2"/><rect x="6" y="7" width="4" height="5" fill="#24000c"/></>}
  {tier===2&&<><rect x="2" y="4" width="12" height="2"/><rect x="4" y="6" width="8" height="2"/><rect x="6" y="8" width="4" height="4"/><rect x="7" y="12" width="2" height="2"/></>}
  {tier===1&&<><rect x="3" y="9" width="10" height="2"/><rect x="5" y="7" width="6" height="2"/><rect x="7" y="5" width="2" height="2"/></>}
  {tier===0&&<><rect x="7" y="2" width="2" height="12"/><rect x="2" y="7" width="12" height="2"/><rect x="5" y="5" width="6" height="6"/></>}
  {tier<0&&<><rect x="3" y="3" width="2" height="2"/><rect x="11" y="3" width="2" height="2"/><rect x="5" y="5" width="2" height="2"/><rect x="9" y="5" width="2" height="2"/><rect x="7" y="7" width="2" height="2"/><rect x="5" y="9" width="2" height="2"/><rect x="9" y="9" width="2" height="2"/><rect x="3" y="11" width="2" height="2"/><rect x="11" y="11" width="2" height="2"/></>}
 </svg>
}
async function check(i:number,a='',game?:number,run?:string){
const response=await fetch('/api/guess',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({i,a,...(a?guessTelemetry(game,run):{})}),signal:AbortSignal.timeout(5000)})
if(!response.ok)throw Error()
return response.json() as Promise<{q:string,r:number,suggestion?:string}>
}
type Panel='none'|'menu'|'settings'|'help'|'archive'
type BankItem={q:string,tiers:string[][]}
const acronyms=new Set(['msc','sec','lsu','uga','uf','ou','uk','msu','etb','ilsb','wcl','blcc','scc','psel','oal','cs','cpsc','ee','elen','ce','cpen','meen','cven','chen','bmen','isen','pete','nuen','ocen','msen','even','aren','ited','baen','eset','mmet','id','tamu','ut','dgsc','ilcb','oal'])
function formatAnswer(raw:string){
 return raw.split(' ').map(w=>acronyms.has(w)?w.toUpperCase():w==='am'?'A&M':w==='t'?'T':w.charAt(0).toUpperCase()+w.slice(1)).join(' ')
}
export default function Game(){
const canvas=useRef<HTMLCanvasElement>(null),world=useRef({christmas:false,maxHeight,home:true,height:0,night:false,markers:true}),input=useRef<HTMLInputElement>(null)
const [mode,M]=useState('home'),[q,Q]=useState(''),[runs,R]=useState<number[]>([]),[answers,setAnswers]=useState<string[]>([]),[time,T]=useState(25),[tip,F]=useState(''),[sound,S]=useState(true),[volume,setVolume]=useState(80),[markers,setMarkers]=useState(true),[best,B]=useState(0),[panel,setPanel]=useState<Panel>('none'),[fromMenu,setFromMenu]=useState(false),[confirmReset,setConfirmReset]=useState(false)
const [answer,setAnswer]=useState('')
const [suggestion,setSuggestion]=useState<{guess:string,answer:string}|null>(null)
const [night,setNight]=useState(false)
const [daily,setDaily]=useState(()=>getDailyInfo())
const gameDay=useRef(daily.dayNum)
const runId=useRef('')
const [pendingDay,setPendingDay]=useState<number|null>(null)
const [bank,setBank]=useState<BankItem[]>([])
const [openRound,setOpenRound]=useState<number|null>(null)
const [bankFilter,setBankFilter]=useState(-1)
const [bankSearch,setBankSearch]=useState('')
const [copied,setCopied]=useState(false)
const lock=useRef(false),deadline=useRef(0),pausedLeft=useRef<number|null>(null),audio=useRef<AudioContext|null>(null),version=useRef(0)
const h=runs.reduce((s,v)=>s+(gain[v]||0),0),last=runs[runs.length-1]

useEffect(()=>{world.current.christmas=(world.current.home?daily.dayNum:gameDay.current)===5},[daily.dayNum,mode])
useEffect(()=>{
 track('visit')
 const savedNight=localStorage.getItem('theme')==='night'
 const savedSound=localStorage.getItem('aggieSound')!=='false'
 const rawVol=localStorage.getItem('aggieVolume')
 const savedVol=rawVol===null?80:Math.max(0,Math.min(100,Number(rawVol)||0))
 const savedMarkers=localStorage.getItem('aggieMarkers')!=='false'
 world.current.night=savedNight
 world.current.markers=savedMarkers
 setNight(savedNight)
 S(savedSound)
 setVolume(savedVol)
 setMarkers(savedMarkers)
 B(Number(localStorage.getItem('aggieBest700'))||0)
 try{
  const today=getDailyInfo().dayNum
  const saved=JSON.parse(localStorage.getItem('aggieDailyResult')||'null') as {day?:number,runs?:unknown,answers?:unknown}|null
  if(saved&&saved.day===today&&Array.isArray(saved.runs)&&saved.runs.length===7&&saved.runs.every(x=>typeof x==='number')&&Array.isArray(saved.answers)&&saved.answers.length===7&&saved.answers.every(x=>typeof x==='string')){
   const savedRuns=saved.runs as number[],savedAnswers=saved.answers as string[]
   gameDay.current=today
   world.current.home=false
   world.current.height=savedRuns.reduce((s,v)=>s+(gain[v]||0),0)
   world.current.christmas=today===5
   R(savedRuns)
   setAnswers(savedAnswers)
   M('end')
  }
 }catch{}
 return scene(canvas.current!,world.current)
},[])

function ensureAudio(){
 if(typeof window==='undefined'||!window.AudioContext)return null
 audio.current??=new AudioContext()
 if(audio.current.state==='suspended')audio.current.resume().catch(()=>{})
 return audio.current
}
function playTone(freq:number,dur=.12,delay=0,type:OscillatorType='sine',level=.05){
 if(!sound||volume<=0)return
 const a=ensureAudio();if(!a)return
 const gainVal=Math.max(.001,level*(volume/100))
 const osc=a.createOscillator(),g=a.createGain(),t=a.currentTime+delay
 osc.type=type;osc.frequency.value=freq
 g.gain.setValueAtTime(gainVal,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur)
 osc.connect(g);g.connect(a.destination);osc.start(t);osc.stop(t+dur+.02)
}
function tone(n:number){
 if(!sound||volume<=0)return
 if(n<0){playTone(220,.14,0,'triangle',.045);playTone(165,.2,.1,'triangle',.04);return}
 for(let j=0;j<n+2;j++)playTone(330*2**(j/4),.2,j*.068,'sine',.05)
}
function clickTone(){playTone(540,.05,0,'triangle',.025)}
function toggleSound(next?:boolean){
 const val=next??!sound
 S(val);localStorage.setItem('aggieSound',String(val))
 if(val)playTone(620,.08,0,'triangle',.035)
}
function updateVolume(val:number){
 const clamped=Math.max(0,Math.min(100,val))
 setVolume(clamped);localStorage.setItem('aggieVolume',String(clamped))
 if(clamped>0&&!sound){S(true);localStorage.setItem('aggieSound','true')}
}
function toggleNight(next?:boolean){
 const val=next??!night
 world.current.night=val;setNight(val);localStorage.setItem('theme',val?'night':'day')
 clickTone()
}
function toggleMarkers(next?:boolean){
 const val=next??!markers
 world.current.markers=val;setMarkers(val);localStorage.setItem('aggieMarkers',String(val))
 clickTone()
}
function openPanel(next:Panel,viaMenu=false){
 clickTone()
 setConfirmReset(false)
 if(next==='archive'){setPendingDay(null);setDaily(getDailyInfo())}
 setFromMenu(viaMenu)
 setPanel(next)
}
function closePanel(){
 clickTone()
 setConfirmReset(false)
 if(fromMenu&&(panel==='settings'||panel==='help'||panel==='archive')){setFromMenu(false);setPanel('menu')}
 else{setFromMenu(false);setPanel('none')}
}

async function load(i:number,introMs=0){
 M('load');F('');setSuggestion(null);const id=++version.current
 try{
  const [data]=await Promise.all([check(questionsFor(gameDay.current)[i]),introMs?new Promise(res=>setTimeout(res,introMs)):Promise.resolve()])
  if(id!==version.current)return
  Q(data.q);T(25);deadline.current=Date.now()+25000;pausedLeft.current=null;lock.current=false;M('play')
 }catch{if(id===version.current)M('error')}
}
function start(day=mode==='home'?getDailyInfo().dayNum:gameDay.current){
 gameDay.current=day
 world.current.christmas=day===5
 runId.current=crypto.randomUUID()
 track('start',day,runId.current)
 setPendingDay(null);pausedLeft.current=null;lock.current=true;setBankSearch('');setBankFilter(-1)
 ensureAudio();clickTone();setPanel('none');setFromMenu(false)
 world.current.home=false;world.current.height=0;R([]);setAnswers([]);setOpenRound(null);load(0,650)
}
function goHome(){
 clickTone();version.current++;lock.current=true;pausedLeft.current=null;setCopied(false)
 setPanel('none');setFromMenu(false);world.current.home=true;world.current.height=0;R([]);setAnswers([]);M('home')
}
async function shareResult(){
 clickTone()
 const digits=runs.slice(0,7).map(r=>r>=0&&r<=4?String(r):'x').join('')
 const url=`${window.location.origin}/s/${Math.max(1,Math.trunc(gameDay.current))}-${digits}`
 const text=`AGGIELLION #${gameDay.current} — ${h} pts (${h}/${maxHeight} ft)`
 if(navigator.share){
  try{await navigator.share({title:'AGGIELLION',text,url});return}catch(e){if((e as {name?:string})?.name==='AbortError')return}
 }
 try{
  await navigator.clipboard.writeText(url)
  setCopied(true)
 }catch{
  const el=document.createElement('textarea');el.value=url;el.style.position='fixed';el.style.opacity='0'
  document.body.appendChild(el);el.select();document.execCommand('copy');el.remove()
  setCopied(true)
 }
 setTimeout(()=>setCopied(false),2400)
}
function finish(v:number,value='Time is up'){
 if(lock.current)return
 const nextRuns=[...runs,v],nextAnswers=[...answers,value]
 lock.current=true;version.current++;pausedLeft.current=null;setSuggestion(null);tone(v);setAnswer(value);M('score');R(nextRuns);setAnswers(nextAnswers)
 const next=h+(gain[v]||0)
 world.current.height=next
 if(runs.length===6){
  track('complete',gameDay.current,runId.current,next)
  if(next>best){B(next);localStorage.setItem('aggieBest700',String(next))}
  if(gameDay.current===getDailyInfo().dayNum){
   try{localStorage.setItem('aggieDailyResult',JSON.stringify({day:gameDay.current,runs:nextRuns,answers:nextAnswers}))}catch{}
  }
 }
}
function advance(){
 if(mode!=='score')return
 clickTone()
 if(runs.length===7)M('end')
 else load(runs.length)
}

useEffect(()=>{
 function onKey(e:KeyboardEvent){
  if(e.key==='Escape'){
   if(panel==='settings'||panel==='help'||panel==='archive')closePanel()
   else if(panel==='menu')setPanel('none')
   else openPanel('menu')
  }else if(e.key==='Enter'&&mode==='score'&&panel==='none'){
   e.preventDefault()
   advance()
  }
 }
 window.addEventListener('keydown',onKey)
 return ()=>window.removeEventListener('keydown',onKey)
})

useEffect(()=>{
 if(mode!=='end'&&mode!=='home'&&panel!=='archive')return
 setDaily(getDailyInfo())
 const id=setInterval(()=>setDaily(getDailyInfo()),1000)
 return ()=>clearInterval(id)
},[mode,panel])

useEffect(()=>{
 if(mode!=='end'||bank.length>0)return
 fetch('/api/guess').then(r=>r.ok?r.json():null).then(d=>{if(d?.bank)setBank(d.bank)}).catch(()=>{})
},[mode,bank.length])

useEffect(()=>{
 if(mode!=='play')return
 if(panel!=='none'){
  if(pausedLeft.current===null)pausedLeft.current=Math.max(0,deadline.current-Date.now())
  return
 }
 if(pausedLeft.current!==null){
  deadline.current=Date.now()+pausedLeft.current
  pausedLeft.current=null
 }
 input.current?.focus()
 const timer=setInterval(()=>{let left=Math.max(0,deadline.current-Date.now());T(left/1000);if(!left)finish(-1)},60)
 return ()=>clearInterval(timer)
},[mode,panel])

async function submit(){
 const typed=input.current?.value.trim()
 const value=suggestion&&suggestion.guess===typed?suggestion.answer:typed
 if(!value||lock.current||panel!=='none')return
 setSuggestion(null);F('')
 const id=++version.current
 try{let {r,suggestion:proposed}=await check(questionsFor(gameDay.current)[runs.length],value,gameDay.current,runId.current);if(id!==version.current)return
 if((pausedLeft.current??(deadline.current-Date.now()))<=0)finish(-1)
 else if(proposed&&r<0){setSuggestion({guess:typed??value,answer:proposed});F('');input.current?.focus()}
 else if(r<0){playTone(240,.09,0,'triangle',.03);F('No match. Try another answer.');input.current?.select()}else finish(r,value)}
 catch{if(id===version.current)F('Connection lost. Try again.')}
}

return <main className={night?'night':'day'}>
<canvas ref={canvas}/>
<header>
 <div className="headerLeft">
  <button className={panel==='menu'?'iconBtn active':'iconBtn'} onClick={()=>openPanel(panel==='menu'?'none':'menu')} title="Menu" aria-label="Open menu" aria-pressed={panel==='menu'}>
   <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="3" y="3" width="10" height="2"/>
    <rect x="3" y="7" width="10" height="2"/>
    <rect x="3" y="11" width="10" height="2"/>
   </svg>
  </button>
  <b>{mode==='home'?'COLLEGE STATION, TX':h+' ft · '+h+' pts'}</b>
 </div>
</header>
<div className="sideDock" role="toolbar" aria-label="Quick controls">
 <button className={sound?'':'muted'} onClick={()=>toggleSound()} title={sound?'Mute sound':'Unmute sound'} aria-label={sound?'Mute sound':'Unmute sound'} aria-pressed={sound}>
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
   <rect x="2" y="6" width="3" height="4"/>
   <rect x="5" y="5" width="2" height="6"/>
   <rect x="7" y="3" width="2" height="10"/>
   {sound?<>
    <rect x="11" y="6" width="1.5" height="4"/>
    <rect x="13.5" y="4" width="1.5" height="8"/>
   </>:<>
    <rect x="11" y="5" width="1.5" height="1.5"/>
    <rect x="13.5" y="5" width="1.5" height="1.5"/>
    <rect x="12.25" y="6.5" width="1.5" height="3"/>
    <rect x="11" y="9.5" width="1.5" height="1.5"/>
    <rect x="13.5" y="9.5" width="1.5" height="1.5"/>
   </>}
  </svg>
 </button>
 <button className={panel==='settings'?'active':''} onClick={()=>openPanel(panel==='settings'?'none':'settings')} title="Settings" aria-label="Open settings" aria-pressed={panel==='settings'}>
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
   <rect x="6" y="1" width="4" height="2"/>
   <rect x="6" y="13" width="4" height="2"/>
   <rect x="1" y="6" width="2" height="4"/>
   <rect x="13" y="6" width="2" height="4"/>
   <rect x="3" y="3" width="2" height="2"/>
   <rect x="11" y="3" width="2" height="2"/>
   <rect x="3" y="11" width="2" height="2"/>
   <rect x="11" y="11" width="2" height="2"/>
   <rect x="4" y="3" width="8" height="3"/>
   <rect x="4" y="10" width="8" height="3"/>
   <rect x="3" y="4" width="3" height="8"/>
   <rect x="10" y="4" width="3" height="8"/>
  </svg>
 </button>
 <button className={night?'active':''} onClick={()=>toggleNight()} title={night?'Switch to day sky':'Switch to night sky'} aria-label={night?'Switch to day sky':'Switch to night sky'} aria-pressed={night}>
  <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
   {night?<>
    <rect x="5" y="5" width="6" height="6"/>
    <rect x="7" y="1" width="2" height="2"/>
    <rect x="7" y="13" width="2" height="2"/>
    <rect x="1" y="7" width="2" height="2"/>
    <rect x="13" y="7" width="2" height="2"/>
    <rect x="3" y="3" width="2" height="2"/>
    <rect x="11" y="3" width="2" height="2"/>
    <rect x="3" y="11" width="2" height="2"/>
    <rect x="11" y="11" width="2" height="2"/>
   </>:<>
    <rect x="6" y="2" width="4" height="2"/>
    <rect x="4" y="4" width="3" height="2"/>
    <rect x="3" y="6" width="3" height="4"/>
    <rect x="4" y="10" width="3" height="2"/>
    <rect x="6" y="12" width="5" height="2"/>
    <rect x="10" y="11" width="2" height="1"/>
   </>}
  </svg>
 </button>
</div>
{mode==='home'?<>
<section className="title"><div>TEXAS A&M TRIVIA</div><h1>AGGIELLION</h1></section>
<footer className="homeMenu">
 <button className="primary" onClick={()=>start()}>PLAY</button>
 <div className="dailyTag">DAILY GAME #{daily.dayNum}</div>
 <small>{best?'Personal best · '+best+' ft':'7 questions  ·  25 seconds each'}</small>
</footer>
</>:<>
<div className="dots">{Array.from({length:7},(_,i)=><i key={i} style={{background:i<runs.length?colors[runs[i]]||'#7a627a':'transparent',borderColor:i===runs.length?'white':'#ffffff44'}}/>)}</div>
{mode==='play'?<>
<article className="prompt"><small>Question {runs.length+1}/7</small><h2 className="question">{q}</h2><span>Rarer answers fly higher</span></article>
<form onSubmit={e=>{e.preventDefault();submit()}}><div className="info"><b>{Math.ceil(time)}s</b><span role="status">{tip}</span><button type="button" onClick={()=>finish(-1,'Skipped')}>Skip ›</button></div><div className="line"><div style={{width:time/25*100+'%',background:time<4?'#ff647b':'#ffcc63'}}/></div>{suggestion&&<div className="typoSuggestion" role="status">Did you mean <strong>{suggestion.answer}</strong>? Press Enter to accept.</div>}<div className="entry"><input ref={input} onChange={()=>{version.current++;setSuggestion(null);F('')}} autoCorrect="off" spellCheck={false} maxLength={100} autoComplete="off" placeholder="Type your answer" aria-label="Answer"/><button>Fly ↑</button></div></form></>:mode==='score'?<div className="scoreOverlay" role="status">
 <div className="scoreCenter">
  <TierBadge tier={last} color={colors[last]||'#cfa4b0'}/>
  <small className="scoreRound">QUESTION {runs.length}/7</small>
  <h2 className="scoreTitle" style={{color:colors[last]||'#ffddc5',textShadow:`0 0 22px ${(colors[last]||'#ffddc5')}66, 0 3px #28000f`}}>{last<0?answer.toUpperCase():tiers[last].toUpperCase()}</h2>
  {last>=0&&<div className="scoreQuote">“{answer}”</div>}
  <div className="scoreDelta">
   <b style={{color:colors[last]||'#cfa4b0'}}>+{gain[last]||0} PTS</b>
   <span>·</span>
   <span>climb {gain[last]||0} ft</span>
  </div>
  <p className="scoreTagline">{last<0?'No lift this round. Onto the next question.':tierTaglines[last]}</p>
 </div>
 <div className="scoreFooter">
  <span className="scoreTotal">Total {h} pts · {h} ft</span>
  <button className="primary" onClick={advance}>Continue <span aria-hidden="true">→</span></button>
 </div>
</div>:mode==='end'?(()=>{
 const ratio=Math.max(0,Math.min(1,h/maxHeight))
 const youX=16+ratio*288
 const curveY=82-62*Math.exp(-(((ratio-.46)/.22)**2))
 return <section className="endScreen" aria-label="Flight summary">
  <div className="endInner">
   <div className="endTop"><span>AGGIELLION</span><span>DAILY GAME #{gameDay.current}</span></div>
   <div className="endHero">
    <h2>{h} pts</h2>
    <span>{h} ft climbed</span>
   </div>
   <div className="nextGameBox">
    <span>NEXT GAME AT MIDNIGHT</span>
    <b>{daily.countdown}</b>
   </div>
   <div className="curveWrap">
    <svg viewBox="0 0 320 100" aria-hidden="true">
     <defs>
      <linearGradient id="flightGrad" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0%" stopColor="#ffda84" stopOpacity=".45"/>
       <stop offset="100%" stopColor="#ffda84" stopOpacity="0"/>
      </linearGradient>
     </defs>
     <path d="M 16 82 C 74 82, 108 20, 148 20 C 188 20, 232 82, 304 82 L 304 82 L 16 82 Z" fill="url(#flightGrad)"/>
     <path d="M 16 82 C 74 82, 108 20, 148 20 C 188 20, 232 82, 304 82" fill="none" stroke="#ffda84" strokeWidth="2.5"/>
     <line x1="16" y1="82" x2="304" y2="82" stroke="#ffffff33" strokeWidth="1"/>
     <line x1={youX} y1={curveY} x2={youX} y2="82" stroke="#ff647b" strokeWidth="1.5" strokeDasharray="3 2"/>
     <circle cx={youX} cy={curveY} r="4.5" fill="#ff647b" stroke="#fff8ed" strokeWidth="1.5"/>
     <text x={youX} y="95" textAnchor="middle" fill="#ff647b" fontSize="9" fontWeight="800">YOU</text>
     {[0,175,350,525,700].map(v=><text key={v} x={16+(v/700)*288} y="95" textAnchor="middle" fill="#ffffff66" fontSize="8">{v===0||v===700?v:''}</text>)}
    </svg>
    <div className="endBest">{h===maxHeight?'PERFECT FLIGHT · 700 FT':'PERSONAL BEST · '+best+' FT'}</div>
   </div>
   <div className="flightLog">
    <div className="sectionLabel"><span>FLIGHT LOG</span><span>CLIMB PER ROUND</span></div>
    <div className="logChart">
     {runs.map((r,i)=>{
      const pts=gain[r]||0
      const col=r<0?'#7a627a':colors[r]
      return <div className="logCol" key={i} title={`Q${i+1}: ${answers[i]||''} (+${pts} pts)`}>
       <div className="logTrack">
        <div className="logStem" style={{height:pts+'%',background:`linear-gradient(to top, transparent, ${col})`}}/>
        <span className="logDot" style={{bottom:pts+'%',background:col,boxShadow:`0 0 10px ${col}`}}/>
       </div>
       <small>{i+1}</small>
      </div>
     })}
    </div>
   </div>
   <div className="rarityList">
    <div className="sectionLabel"><span>RARITY & POINTS</span><span>YOUR RUN</span></div>
    {tiers.map((tier,i)=>{
     const count=runs.filter(r=>r===i).length
     return <div key={tier} className={count>0?'rarityRow hit':'rarityRow'}>
      <span className="rankDot" style={{background:colors[i],boxShadow:`0 0 8px ${colors[i]}`}}/>
      <b style={{color:colors[i]}}>{tier}</b>
      <span className="rarityPts">+{gain[i]} pts</span>
      <span className="rarityCount">{count} × {gain[i]}</span>
      <b className="rarityTotal">{count*gain[i]} pts</b>
     </div>
    })}
   </div>
   <div className="catchList">
    <div className="sectionLabel"><span>YOUR FLIGHT</span><span>TAP A ROUND FOR EVERY ANSWER</span></div>
    {runs.map((r,i)=>{
     const item=bank[questionsFor(gameDay.current)[i]]
     const isOpen=openRound===i
     const col=r<0?'#7a627a':colors[r]
     const pts=gain[r]||0
     const allAnswers=item?item.tiers.flatMap((list,tIdx)=>list.map(ans=>({ans,tIdx}))):[]
     const filtered=allAnswers.filter(x=>(bankFilter<0||x.tIdx===bankFilter)&&(!bankSearch.trim()||x.ans.toLowerCase().includes(bankSearch.trim().toLowerCase()))).sort((a,b)=>b.tIdx-a.tIdx||a.ans.localeCompare(b.ans))
     return <div className="catchRow" key={i}>
      <button type="button" className="catchHead" onClick={()=>{clickTone();setOpenRound(isOpen?null:i);setBankFilter(-1);setBankSearch('')}} aria-expanded={isOpen}>
       <span className="catchNum">{i+1}</span>
       <span className="rankDot" style={{background:col,boxShadow:`0 0 8px ${col}`}}/>
       <div className="catchMeta">
        <small>{item?.q||`Question ${i+1}`}</small>
        <b className={r<0?'missed':''}>{answers[i]||'—'}</b>
       </div>
       <span className="catchPts" style={{color:col}}>{pts}</span>
       <span className="catchToggle">{isOpen?'−':'+'}</span>
      </button>
      {isOpen&&item&&<div className="catchBank">
       <div className="bankFilters">
        <button type="button" className={bankFilter===-1?'active':''} onClick={()=>setBankFilter(-1)}>All {allAnswers.length}</button>
        {[4,3,2,1,0].map(tIdx=><button type="button" key={tIdx} className={bankFilter===tIdx?'active':''} style={{color:colors[tIdx]}} onClick={()=>setBankFilter(tIdx)}>{tiers[tIdx]} {item.tiers[tIdx].length}</button>)}
       </div>
       <input className="bankSearch" type="search" placeholder="Search all answers..." value={bankSearch} onChange={e=>setBankSearch(e.target.value)} aria-label="Search all answers"/>
       <div className="bankItems">
        {filtered.length===0?<div className="bankEmpty">No matching answers</div>:filtered.map((x,k)=><div className="bankItem" key={k}>
         <span className="rankDot" style={{background:colors[x.tIdx]}}/>
         <span>{formatAnswer(x.ans)}</span>
         <b style={{color:colors[x.tIdx]}}>+{gain[x.tIdx]}</b>
        </div>)}
       </div>
      </div>}
     </div>
    })}
   </div>
   <div className="endActions endActions3">
    <button type="button" className="shareBtn" onClick={shareResult}>
     <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="3.5" r="2"/>
      <circle cx="4" cy="8" r="2"/>
      <circle cx="12" cy="12.5" r="2"/>
      <path d="M5.8 7l4.4-2.5M5.8 9l4.4 2.5"/>
     </svg>
     {copied?'COPIED!':'SHARE'}
    </button>
    <button className="primary" onClick={()=>start()}>PLAY AGAIN</button>
    <button onClick={goHome}>HOME</button>
   </div>
  </div>
 </section>
})():<article><h2>{mode==='load'?'Get ready…':'Couldn’t connect'}</h2>{mode==='error'&&<button onClick={()=>load(runs.length)}>Retry</button>}</article>}
</>}

{panel==='menu'&&<aside className="modal menuModal" role="dialog" aria-label="Game menu">
 <small>{mode==='home'?'COLLEGE STATION, TX':'ROUND '+Math.min(runs.length+1,7)+'/7 · '+h+' FT'}</small>
 <h2>Menu</h2>
 <div className="menuList">
  {mode==='home'?<button className="primary" onClick={()=>start()}>PLAY</button>:<button className="primary" onClick={()=>{clickTone();setPanel('none')}}>Resume game</button>}
  <button onClick={()=>openPanel('archive',true)}>Archive</button>
  <button onClick={()=>toggleSound()}>{sound?'Sound: On':'Sound: Muted'}</button>
  <button onClick={()=>openPanel('settings',true)}>Settings</button>
  <button onClick={()=>openPanel('help',true)}>How to play</button>
  {mode==='home'&&<a className="infoLink" href="/about/">About Aggiellion</a>}
  {mode!=='home'&&<button onClick={()=>start()}>Restart run</button>}
  {mode!=='home'&&<button onClick={goHome}>Home</button>}
  {mode==='home'&&<button onClick={()=>{clickTone();setPanel('none')}}>Close</button>}
 </div>
</aside>}

{panel==='archive'&&<aside className="modal archiveModal" role="dialog" aria-label="Daily game archive">
 <h2>Archive</h2>
 {pendingDay!==null?<>
  <p>Leave this game and play Aggiellion #{pendingDay}? Your current progress will be lost.</p>
  <button className="primary" onClick={()=>start(pendingDay)}>Play #{pendingDay}</button>
  <button onClick={()=>setPendingDay(null)}>Cancel</button>
 </>:<>
  {daily.dayNum===1?<p className="archiveEmpty">Today’s game will be available here tomorrow.</p>:<div className="archiveList">
   {pastGames(daily.dayNum).map(({day,date})=><button className="archiveRow" key={day} onClick={()=>mode==='home'||mode==='end'?start(day):setPendingDay(day)}>
    <span className="archiveDate">Aggiellion #{day}<small>{date}</small></span>
    <b>Play ›</b>
   </button>)}
  </div>}
  <button className="primary" onClick={closePanel}>{fromMenu?'Back to menu':'Done'}</button>
 </>}
</aside>}

{panel==='settings'&&<aside className="modal settingsModal" role="dialog" aria-label="Settings">
 <small>PREFERENCES</small>
 <h2>Settings</h2>
 <div className="settingRow">
  <div><strong>Sound effects</strong><span>Trivia chimes and UI clicks</span></div>
  <button className={sound?'pill on':'pill'} onClick={()=>toggleSound()} aria-pressed={sound}>{sound?'On':'Off'}</button>
 </div>
 <div className="settingRow volumeRow">
  <div><strong>Volume</strong><span>{sound?volume+'%':'Muted'}</span></div>
  <div className="volumeControls">
   <input type="range" min={0} max={100} value={sound?volume:0} aria-label="Sound volume" onChange={e=>updateVolume(Number(e.target.value))}/>
   <button type="button" className="mini" onClick={()=>{if(!sound)toggleSound(true);else playTone(523.25,.15,0,'sine',.06);playTone(659.25,.18,.08,'sine',.06)}}>Test</button>
  </div>
 </div>
 <div className="settingRow">
  <div><strong>Sky theme</strong><span>Campus time of day</span></div>
  <div className="segmented">
   <button className={!night?'active':''} onClick={()=>toggleNight(false)}>☀ Day</button>
   <button className={night?'active':''} onClick={()=>toggleNight(true)}>☾ Night</button>
  </div>
 </div>
 <div className="settingRow">
  <div><strong>Altitude markers</strong><span>Show 25 ft tower ruler</span></div>
  <button className={markers?'pill on':'pill'} onClick={()=>toggleMarkers()} aria-pressed={markers}>{markers?'On':'Off'}</button>
 </div>
 <div className="settingRow">
  <div><strong>Personal best</strong><span>{best?best+' ft record':'No record yet'}</span></div>
  {best>0&&(confirmReset?<div className="segmented">
   <button className="danger" onClick={()=>{clickTone();B(0);localStorage.removeItem('aggieBest700');setConfirmReset(false)}}>Confirm</button>
   <button onClick={()=>{clickTone();setConfirmReset(false)}}>Cancel</button>
  </div>:<button className="mini" onClick={()=>{clickTone();setConfirmReset(true)}}>Reset</button>)}
 </div>
 <button className="primary" onClick={closePanel}>{fromMenu?'Back to menu':'Done'}</button>
</aside>}

{panel==='help'&&<aside className="modal" role="dialog" aria-label="How to play">
 <h2>How to play</h2>
 <p>Give one answer per question. You have 25 seconds and can retry misses. Each foot earns one point. A perfect flight reaches {maxHeight} ft.</p>
 {tiers.map((s,i)=><div className="tier" key={s} style={{color:colors[i]}}>{s}<b>+{gain[i]} ft · {gain[i]} pts</b></div>)}
 <button className="primary" onClick={closePanel}>{fromMenu?'Back to menu':'Got it'}</button>
</aside>}
</main>
}

