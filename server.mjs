import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {GET,POST} from './app/api/guess/route.ts'
import {renderSharePage} from './app/share.ts'
createServer(async(req,res)=>{
 try {
 const url=new URL(req.url,'http://localhost')
 const path=url.pathname
 if(req.method==='GET' && path.startsWith('/s/')){
 const data=await renderSharePage(path.slice(3),url.href)
 res.writeHead(data.status,{'Content-Type':data.headers.get('Content-Type')||'text/html; charset=utf-8'}).end(await data.text())
 return
 }
 if(req.method==='GET' && path==='/api/guess'){
 const data=await GET()
 res.writeHead(data.status,{'Content-Type':'application/json'}).end(await data.text())
 return
 }
 if(req.method==='POST' && path==='/api/guess'){
 let body=''
 for await (const chunk of req){body+=chunk;if(body.length>2048){res.writeHead(413).end();return}}
 const data=await POST(new Request('http://localhost/api/guess',{method:'POST',body}))
 res.writeHead(data.status,{'Content-Type':'application/json'}).end(await data.text())
 return
 }
 if(path!=='/'&&!/^\/assets\/[\w-]+\.(js|css|webp)$/.test(path)){res.writeHead(404).end();return}
 const file=await readFile('dist'+(path==='/'?'/index.html':path))
 res.writeHead(200,{'Content-Type':path==='/'?'text/html; charset=utf-8':path.endsWith('webp')?'image/webp':path.endsWith('js')?'text/javascript':'text/css'}).end(file)
 }catch{res.writeHead(400).end()}
}).listen(Number(process.env.PORT||3000))
