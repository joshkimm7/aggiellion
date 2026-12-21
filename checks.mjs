import {GET,POST} from './app/api/guess/route.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
for(const [i,a,r] of [[0,'MSC',0],[0,'Zach',1],[0,'Evans',2],[0,'Blocker',3],[0,'Scoates Hall',4],[1,'muster',1],[2,'Dunn Hall',1],[3,'Manziel',0],[4,'electrical engineering',1],[5,'CAVA',0],[6,'Evans Library',0],[1,'zzzz',-1]]){
 test(a,async()=>{let result=await(await POST(new Request('http://localhost',{method:'POST',body:JSON.stringify({i,a})}))).json()
 assert.equal(result.r,r)})
}
test('reveille tier has exactly one answer per question',async()=>{
 const data=await(await GET()).json()
 assert.equal(data.bank.length,7)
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
test('exact aliases do not require confirmation',async()=>{
 for (const [i,a,r] of [[0,'MSC',0],[4,'EE',1],[0,'Zach',1]]){
  const result=await guess(i,a)
  assert.equal(result.r,r)
  assert.equal(result.suggestion,undefined)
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
  const result=await guess(1,a)
  assert.equal(result.r,2)
  assert.equal(result.suggestion,undefined)
 }
})
