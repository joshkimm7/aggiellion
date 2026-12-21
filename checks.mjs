import {GET,POST} from './app/api/guess/route.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
for(const [i,a,r] of [[0,'MSC',0],[0,'Zach',1],[0,'zachary',1],[0,'zachary engineering building',1],[0,'Evans',2],[0,'Blocker',3],[0,'Scoates Hall',4],[1,'muster',1],[1,'reveile',0],[2,'Dunn Hall',1],[3,'Manziel',0],[4,'electrical engineering',1],[5,'CAVA',0],[5,'hopdody',0],[6,'Evans Library',0],[1,'zzzz',-1]]){
 test(a,async()=>{let result=await(await POST(new Request('http://localhost',{method:'POST',body:JSON.stringify({i,a})}))).json()
 assert.equal(result.r,r)})
}
test('reveille tier has exactly one answer per question',async()=>{
 const data=await(await GET()).json()
 assert.equal(data.bank.length,7)
 for(const item of data.bank)assert.equal(item.tiers[4].length,1)
})
