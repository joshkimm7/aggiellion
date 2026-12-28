const DAY=86400000
const launch=Date.UTC(2026,11,21)
const central=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23'})
const label=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})
function parts(now:Date){
 return Object.fromEntries(central.formatToParts(now).map(p=>[p.type,Number(p.value)]))
}
export function getDailyInfo(now=new Date()){
 const {year,month,day}=parts(now)
 const today=Date.UTC(year,month-1,day)
 const dayNum=Math.max(1,1+(today-launch)/DAY)
 // At 12 UTC the Central clock is already past either DST transition.
 const midnight=today+DAY+(12-parts(new Date(today+12*3600000)).hour)*3600000
 const seconds=Math.ceil((midnight-now.getTime())/1000)
 const countdown=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
 return {dayNum,countdown}
}
export function gameDate(day:number){return label.format(launch+(day-1)*DAY)}
export function pastGames(today:number){
 return Array.from({length:today-1},(_,index)=>{
  const day=today-1-index
  return {day,date:gameDate(day)}
 })
}
// Append new questions to the server bank. Keep published IDs stable.
// Add each new daily set by game number. Unscheduled days retain the launch set.
type Questions=readonly [number,number,number,number,number,number,number]
const schedule:Record<number,Questions>={1:[0,1,2,3,4,5,6],2:[7,8,9,10,11,12,13],3:[14,15,16,17,18,19,20],4:[21,22,23,24,25,26,27],5:[28,29,30,31,32,33,34],6:[35,36,37,38,39,40,41],7:[42,43,44,45,46,47,48],8:[49,50,51,52,53,54,55]}
export function questionsFor(day:number):Questions{
 return schedule[day]??schedule[1]
}

