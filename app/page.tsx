'use client'
import {useEffect,useRef,useState} from 'react'
import {scene} from './scene'
const tiers=['Fish','Sophomore','Junior','Senior','Reveille'],gain=[10,30,60,85,100],colors=['#fff','#7cf2af','#78caff','#df93ff','#ffc955']
const maxHeight=7*Math.max(...gain)
async function check(i:number,a=''){
const response=await fetch('/api/guess',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({i,a}),signal:AbortSignal.timeout(5000)})
if(!response.ok)throw Error()
return response.json() as Promise<{q:string,r:number}>
}
export default function Game(){
const canvas=useRef<HTMLCanvasElement>(null),world=useRef({maxHeight,home:true,height:0,night:false}),input=useRef<HTMLInputElement>(null)
const [mode,M]=useState('home'),[q,Q]=useState(''),[runs,R]=useState<number[]>([]),[time,T]=useState(25),[tip,F]=useState(''),[sound,S]=useState(true),[best,B]=useState(0),[help,H]=useState(false)
const [answer,setAnswer]=useState('')
const [night,setNight]=useState(false)
const lock=useRef(false),deadline=useRef(0),audio=useRef<AudioContext|null>(null),version=useRef(0)
const h=runs.reduce((s,v)=>s+(gain[v]||0),0),last=runs[runs.length-1]
useEffect(()=>{world.current.night=localStorage.getItem("theme")==="night";setNight(world.current.night);B(Number(localStorage.getItem('aggieBest700'))||0);return scene(canvas.current!,world.current)},[])
function tone(n:number){
 if(!sound||!audio.current)return
 const a=audio.current
 for(let j=0;j<n+2;j++){const osc=a.createOscillator(),g=a.createGain(),t=a.currentTime+j*.068;osc.frequency.value=330*2**(j/4);g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);osc.connect(g);g.connect(a.destination);osc.start(t);osc.stop(t+.22)}
}
async function load(i:number){
 M('load');F('');const id=++version.current
 try{let data=await check(i);if(id!==version.current)return;Q(data.q);T(25);deadline.current=Date.now()+25000;lock.current=false;M('play')}
 catch{if(id===version.current)M('error')}
}
function start(){
 if(window.AudioContext)audio.current??=new AudioContext()
 world.current.home=false;world.current.height=0;R([]);load(0)
}
function finish(v:number,value='Time is up'){
 if(lock.current)return
 lock.current=true;version.current++;tone(v);setAnswer(value);M('score');R([...runs,v])
 const next=h+(gain[v]||0)
 world.current.height=next
 if(runs.length===6&&next>best){B(next);localStorage.setItem('aggieBest700',String(next))}
}
function advance(){
 if(mode!=='score')return
 if(runs.length===7)M('end')
 else load(runs.length)
}
useEffect(()=>{
 if(mode!=='play')return
 input.current?.focus()
 const timer=setInterval(()=>{let left=Math.max(0,deadline.current-Date.now());T(left/1000);if(!left)finish(-1)},60)
 return ()=>clearInterval(timer)
},[mode])
async function submit(){
 const value=input.current?.value.trim();if(!value||lock.current)return
 const id=++version.current
 try{let {r}=await check(runs.length,value);if(id!==version.current)return
 if(Date.now()>=deadline.current)finish(-1)
 else if(r<0){F('No match. Try another answer.');input.current?.select()}else finish(r,value)}
 catch{if(id===version.current)F('Connection lost. Try again.')}
}
return <main className={night?"night":"day"}>
<canvas ref={canvas}/>
<header><b>{mode==='home'?'COLLEGE STATION, TX':h+' ft · '+h+' pts'}</b><nav><button title="Switch sky" onClick={()=>{world.current.night=!night;setNight(!night);localStorage.setItem('theme',night?'day':'night')}}>{night?'☀ Day':'☾ Night'}</button><button onClick={()=>S(!sound)} aria-label="Toggle sound">{sound?'Sound on':'Muted'}</button></nav></header>
{mode==='home'?<>
<section className="title"><div>TEXAS A&M TRIVIA</div><h1>AGGIELLION</h1><strong>How high can you fly?</strong></section>
<footer><button className="primary" onClick={start}>Play now</button><button onClick={()=>H(true)}>How to play</button><small>{best?'Personal best · '+best+' ft':'7 questions  ·  25 seconds each'}</small></footer>
</>:<>
<div className="dots">{Array.from({length:7},(_,i)=><i key={i} style={{background:i<runs.length?colors[runs[i]]||'#7a627a':'transparent',borderColor:i===runs.length?'white':'#ffffff44'}}/>)}</div>
{mode==='play'?<>
<article className="prompt"><small>Question {runs.length+1}/7</small><h2 className="question">{q}</h2><span>Rarer answers fly higher</span></article>
<form onSubmit={e=>{e.preventDefault();submit()}}><div className="info"><b>{Math.ceil(time)}s</b><span role="status">{tip}</span><button type="button" onClick={()=>finish(-1,'Skipped')}>Skip ›</button></div><div className="line"><div style={{width:time/25*100+'%',background:time<4?'#ff647b':'#ffcc63'}}/></div><div className="entry"><input ref={input} maxLength={100} autoComplete="off" placeholder="Type your answer" aria-label="Answer"/><button>Fly ↑</button></div></form></>:mode==='score'?<>
<article className="award" role="status" style={{borderColor:colors[last]||'#edcfba'}}>
<small>Question {runs.length}/7</small>
<h2 style={{color:colors[last]||'#ffddc5'}}>{last<0?answer:tiers[last]}</h2>
{last>=0&&<div className="accepted">{answer}</div>}
</article>
<div className="receipt">
<div><small>Points</small><b>+{gain[last]||0}</b></div>
<div><small>Climb</small><b>+{gain[last]||0} ft</b></div>
<div><small>Total</small><b>{h} pts</b></div>
<button onClick={advance}>Continue <span aria-hidden="true">→</span></button>
</div>
</>:mode==='end'?<aside className="summary">
<small>Flight complete</small>
<h2>{h} pts</h2>
<div className="summaryStats">{h} ft climbed · {runs.filter(x=>x>=0).length}/7 correct</div>
<div className="breakdown">{tiers.map((tier,i)=>{
 const count=runs.filter(r=>r===i).length
 return <div key={tier}><span style={{color:colors[i]}}>{tier}</span><span>{count} × {gain[i]}</span><b>{count*gain[i]} pts</b></div>
})}</div>
<p>{h===maxHeight?'Perfect flight!':'Personal best · '+best+' pts'}</p>
<button className="primary" onClick={start}>Play again</button><button onClick={()=>{world.current.home=true;world.current.height=0;M('home')}}>Back home</button></aside>:<article><h2>{mode==='load'?'Get ready…':'Couldn’t connect'}</h2>{mode==='error'&&<button onClick={()=>load(runs.length)}>Retry</button>}</article>}
</>}
{help&&<aside><h2>How to play</h2><p>Give one answer per question. You have 25 seconds and can retry misses. Each foot earns one point. A perfect flight reaches {maxHeight} ft.</p>{tiers.map((s,i)=><div className="tier" key={s} style={{color:colors[i]}}>{s}<b>+{gain[i]} ft · {gain[i]} pts</b></div>)}<button className="primary" onClick={()=>H(false)}>Got it</button></aside>}
</main>
}
