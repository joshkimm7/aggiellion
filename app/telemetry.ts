let visitor:string|undefined
function visitorId(){
 if(!visitor){
  try{
   const saved=localStorage.getItem('aggiellionVisitorId')
   visitor=saved&&/^[0-9a-f-]{36}$/i.test(saved)?saved:crypto.randomUUID()
   localStorage.setItem('aggiellionVisitorId',visitor)
  }catch{visitor=crypto.randomUUID()}
 }
 return visitor
}
export function track(event:'visit'|'start'|'complete',game?:number,run?:string,score?:number){
 try{
  void fetch('/api/analytics',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,id:crypto.randomUUID(),visitor:visitorId(),game,run,score}),keepalive:true}).catch(()=>{})
 }catch{}
}
export function guessTelemetry(game?:number,run?:string){
 try{return {visitor:visitorId(),game,run,eventId:crypto.randomUUID()}}catch{return {}}
}
