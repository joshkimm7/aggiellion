export function scene(canvas: HTMLCanvasElement,state:{maxHeight:number,height:number,home:boolean,night:boolean}){
const c=canvas.getContext('2d')!
let frame=0,alt=0,last=0,flight=0
const campus=new Image()
campus.src='/assets/campus.webp'
const sprite=document.createElement("canvas");sprite.width=76;sprite.height=76
const pen=sprite.getContext("2d")!
const r=(x:number,y:number,w:number,h:number,color:string)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
const rnd=(n:number)=>Math.abs(Math.sin(n*563.1)*3475)%1
function label(str:string,x:number,y:number,size:number,col='#fff6dc'){
 c.font='900 '+size+'px Arial';c.fillStyle=col;c.textAlign='center';c.fillText(str,Math.round(x),Math.round(y))
}
function draw(t:number){
 frame=requestAnimationFrame(draw)
 const w=Math.round(canvas.clientWidth/2),h=Math.round(canvas.clientHeight/2),m=Math.floor(w/2)
 if(!w||!h)return
 if(canvas.width!==w*2||canvas.height!==h*2){canvas.width=w*2;canvas.height=h*2;c.setTransform(2,0,0,2,0,0)}
 const dt=Math.min(60,t-last);last=t
 alt=state.height===0?0:alt+(state.height-alt)*(1-Math.exp(-dt/290))
 const flying=state.height-alt>1,N=state.night
 const level=Math.min(1,alt/state.maxHeight)
 const sky=c.createLinearGradient(0,0,0,h*.83)
 // The sky changes gradually across the entire seven-round ascent.
 const mix=(a:number[],b:number[])=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*level)).join(',')+')'
 sky.addColorStop(0,N?mix([24,27,71],[4,7,32]):mix([87,172,244],[58,74,163]))
 sky.addColorStop(.56,N?mix([77,77,145],[30,38,93]):mix([164,222,255],[222,127,163]))
 sky.addColorStop(1,N?mix([228,141,133],[107,81,151]):mix([255,230,179],[255,182,108]))
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 if(N||level>.5){
 for(let i=1;i<132;i++){
 let x=rnd(i)*w,y=rnd(i+564)*h*.8
 c.globalAlpha=(N?1:2*level-1)*(.55+.4*Math.sin(i+t*.002))
 r(x,y,1,1,'#fffbea')
 if(i%15===0){r(x-2,y,5,1,'#fff9d7');r(x,y-2,1,5,'#fff9d7')}
 }c.globalAlpha=1
 }
 const sun=w*.851,sy=h*(N?.32-level*.13:.32+level*.32),R=Math.min(w*.046,h*.053)
 const glow=c.createRadialGradient(sun,sy,0,sun,sy,R*2.65)
 glow.addColorStop(0,'#ffffe8a8');glow.addColorStop(1,'#ffffdc00');c.fillStyle=glow;c.fillRect(0,0,w,h)
 for(let i=-Math.floor(R);i<=R;i++){let a=Math.round(Math.sqrt(R*R-i*i));r(sun-a,sy+i,2*a,1,N?'#fff3ce':'#fffde3')}
 if(N)for(let i=1;i<6;i++)r(sun-9+rnd(i)*14,sy-8+rnd(i+10)*15,3,2,'#edd7b4')
 c.globalAlpha=(N?.34:.84)*(1-.7*level)
 for(let j=0;j<8;j++){
 let x=Math.floor(((rnd(j+82)*(w+165)+t*(.002+j%3*.001))%(w+165))-135),y=Math.floor((.1+.51*rnd(j+332))*h+level*h*.16)
 let k=Math.max(1,Math.round(Math.min(w/290,h/165)*(j%3+2)/4))

 for(let i=0;i<28;i++){
 let ht=Math.max(1,Math.floor(2+10*Math.exp(-((i-10)**2)/21)+6*Math.exp(-((i-18)**2)/13)+rnd(Math.floor(i/3)+j)*2))
 r(x+i*k*2,y-ht*k,2*k,ht*k,N?'#556297':'#fffef9')
 r(x+i*k*2,y-k*Math.min(ht,2+Math.floor(rnd(Math.floor(i/4))*3)),2*k,k*Math.min(ht,2+Math.floor(rnd(Math.floor(i/4))*3)),N?'#414e81':'#d8edff')
 }
 r(x-6*k,y,46*k,k,N?'#394b83':'#c6e7fb');r(x+40*k,y+2*k,18*k,k,N?'#45528a':'#effaff')
 }
 c.globalAlpha=1
 if(campus.naturalWidth && alt<90){
 const height=Math.min(h*.52,Math.max(w/3,h*.32))
 const width=Math.max(w,Math.min(w*1.32,height*3))
 c.drawImage(campus,(w-width)/2,h-height+height*alt/90,width,height)
 }
 if(!state.home){
 // Albritton-inspired elevation. The roof coincides with the best possible run.
 const half=Math.floor(Math.min(46,w*.113)),left=m-half,face=Math.round(half*1.48),side=2*half-face
 const corner=left+face,scale=Math.min(2.5,h/158),base=h*.56+alt*scale
 const top=Math.round(base-state.maxHeight*scale),deck=top+face*.83
 const warm=N?'#ae785a':'#eaae5f',shadow=N?'#68424a':'#ad663b',cream=N?'#efc18e':'#ffdf9c',ink=N?'#211b2d':'#503326'
 const sideShift=side*.33
 function elevation(x:number,width:number,isSide:boolean){
 c.save()
 c.translate(x,Math.round(deck)+(isSide?0:sideShift*.48))
 c.transform(1,isSide?.33:-sideShift*.48/width,0,1,0,0)
 const wall=c.createLinearGradient(0,0,width,0)
 wall.addColorStop(0,isSide?shadow:warm)
 wall.addColorStop(1,isSide?(N?'#412d3a':'#955332'):(N?'#93614d':'#dc994d'))
 c.fillStyle=wall;c.fillRect(-.25,0,width+.5,h+60-deck)
 const center=width/2
 const span=scale*25
 for(let i=0;i<state.maxHeight/25;i++){
 const y=Math.round(base-deck-i*span)
 if(y+deck>h+span||y<face*.93)continue
 r(0,y+span*0.48,width,1,'#5f291c42')
 r(0,y+span*0.48+1,width,1,'#fff5c723')
 const slot=Math.max(2,Math.round(width*.045))
 r(center-slot/2-1,y-8,slot+2,17,'#5b2d253d')
 r(center-slot/2,y-8,slot,15,ink)
 for(let j=0;j<4;j++)r(center-slot/2,y-6+j*3,slot,1,N?'#ffd77a':'#976344')
 r(center-slot/2-1,y+7,slot+2,2,cream)
 }
 // Recessed bell chamber with limestone piers and a square cornice.
 const cap=-face*.83
 r(0,cap,width,-cap,ink)
 for(let j=0;j<6;j++)r(0,cap+10+j*6,width,1,'#00000030')
 const count=isSide?4:8
 for(let j=0;j<count;j++){
 const x=j*width/count,pier=Math.max(2,width/count*.51)
 r(x,cap+4,pier,-cap-6,isSide?warm:cream)
 r(x+pier-1,cap+4,1,-cap-6,shadow)
 }
 r(width-2,cap+3,2,-cap,shadow)
 for(const y of [cap,-5]){
 r(-1,y,width+2,8,isSide?warm:cream)
 r(-1,y+7,width+2,2,'#48221775')
 r(0,y+span*0.48,width,1,'#fff2c7')
 }
 // Same time on both projected faces.
 c.translate(center,face*.49);c.scale(width/face,1)
 const radius=face*.184
 for(const [size,color] of [[radius+2,cream],[radius+1,ink],[radius,N?'#ffeaad':'#e7e8da']] as const){
 c.fillStyle=color;c.beginPath();c.arc(0,0,size,0,Math.PI*2);c.fill()
 }
 c.fillStyle='#302c33'
 for(let i=0;i<12;i++){
 c.fillRect(-.55,-radius+1,1.1,i%3===0?radius*.24:radius*.13);c.rotate(Math.PI/6)
 }
 c.lineWidth=1.25;c.strokeStyle='#302c33';c.beginPath()
 c.moveTo(-radius*.46,-radius*.31);c.lineTo(0,0);c.lineTo(radius*.53,-radius*.57);c.stroke()
 c.restore()
 }
 elevation(left,face,false);elevation(corner,side,true)
 for(let i=0;i<=state.maxHeight;i+=25){
 const y=base-i*scale
 if(y<0||y>h)continue
 r(left-14,y,10,1,N?cream:ink);r(left-53,y-7,36,13,'#41091ed9');label(i+' ft',left-35,y+2,7)
 }
 }
 flight+=((state.home?0:1)-flight)*(1-Math.exp(-dt/330))
 const s=Math.min(h/257,w/145,2.2)*(1-.16*flight)
 const sweep=Math.min(w*.145,h*.22)
 const dx=m+Math.sin(t*.00124)*sweep*(1-flight)+flight*(Math.floor(Math.min(46,w*.113))+Math.min(w*.18,44*s)+Math.sin(t*.002)*Math.min(w*.025,10))
 const dy=h*(.514+.047*flight)+Math.sin(t*.00248)*h*.033-Math.sin(flight*Math.PI)*h*.055-(flying?10:0)
 pen.setTransform(1,0,0,1,38,29);pen.clearRect(-38,-29,76,76);dog(pen,t,flying)
 c.save();c.imageSmoothingEnabled=false;c.translate(Math.round(dx),Math.round(dy))
 c.scale(-1,1)
 c.drawImage(sprite,-38*s,-29*s,76*s,76*s)
 c.restore()
}
frame=requestAnimationFrame(draw)
return ()=>cancelAnimationFrame(frame)
}
// Side-on rough collie, painted back to front on an integer pixel grid
function dog(c:CanvasRenderingContext2D,t:number,flying:boolean){
 const ink='#231526',fur='#b45a2e',gold='#ed9548',white='#fff9e9',shadow='#dcced0',dark='#582630'
 function poly(col:string,...p:number[]){
 c.fillStyle=col
 for(let y=Math.min(...p.filter((_,i)=>i%2));y<Math.max(...p.filter((_,i)=>i%2));y++){
 let intersections:number[]=[]
 for(let i=0;i<p.length;i+=2){let j=(i+2)%p.length
 if((p[i+1]>y)!==(p[j+1]>y))intersections.push(Math.round(p[i]+(y-p[i+1])*(p[j]-p[i])/(p[j+1]-p[i+1])))}
 intersections.sort((a,b)=>a-b)
 for(let i=0;i<intersections.length;i+=2)c.fillRect(intersections[i],y,intersections[i+1]-intersections[i],1)
 }}
 function b(x:number,y:number,w:number,h:number,col:string){c.fillStyle=col;c.fillRect(x,y,w,h)}
 const wag=Math.round(2*Math.sin(t*.009))
 poly(ink,-12,0,-20,-1,-27,-7+wag,-32,-5+wag,-30,-1+wag,-35,0+wag,-30,6,-19,9,-11,7)
 poly(fur,-13,2,-21,1,-27,-5+wag,-31,-4+wag,-27,0+wag,-32,1+wag,-28,5,-18,7,-12,6)
 poly(white,-24,-2+wag,-27,-5+wag,-31,-4+wag,-27,0+wag,-32,1+wag,-28,5,-26,5,-27,2,-24,3)
 for(let [x,d] of [[-11,1],[9,1],[-16,-1],[4,-1]]){
 let y=14+Math.round(Math.sin(t*.012)*d)
 poly(ink,x-3,4,x+4,4,x+d*3+2,y-2,x+d*3+5,y,x+d*3+4,y+3,x+d*3-2,y+3)
 poly(d>0?dark:fur,x-2,5,x+3,5,x+d*3+1,y,x+d*3-1,y)
 b(x+d*3-1,y-1,3,3,white);b(x+d*3+2,y,2,2,white)
 }
 poly(ink,-20,5,-18,-1,-14,-4,2,-4,10,-9,16,-2,12,8,5,10,-9,8,-19,11)
 poly(gold,-18,5,-16,0,-13,-2,4,-2,9,-6,14,0,11,7,4,8,-10,6,-18,9)
 poly(dark,-16,0,-12,-3,5,-3,4,2,-8,4)
 poly(ink,2,-4,8,-13,18,-10,19,1,15,8,12,7,8,12,4,6,1,7)
 poly(shadow,3,-4,9,-12,17,-9,17,0,14,6,12,5,8,10,5,4,3,5)
 poly(white,4,-4,9,-11,17,-9,16,1,13,5,12,3,9,7,7,2,4,3)
 poly(white,-16,-3,6,-4,2,3,-4,6,-11,5)
 poly('#75072b',-15,-3,5,-4,1,2,-4,5,-10,4)
 b(-8,-2,8,1,white);b(-5,-1,2,4,white);b(-6,2,4,1,white)
 poly(ink,4,-6,8,-12,6,-20,12,-17,15,-21,18,-16,22,-15,25,-10,32,-8,31,-4,27,-2,20,-3,16,1,10,-3,6,-2,8,-6)
 poly(fur,7,-7,10,-12,8,-18,13,-15,15,-19,17,-14,21,-13,24,-9,29,-7,28,-4,19,-5,15,-1,10,-6)
 poly(gold,13,-6,15,-13,20,-14,24,-9,30,-7,28,-4,20,-6,16,-3)
 poly(white,19,-14,21,-13,24,-9,29,-7,29,-5,23,-6)
 b(18,-11,3,3,ink);b(19,-11,1,1,'white');b(28,-8,4,3,ink);b(29,-8,1,1,shadow)
 b(23,-4,4,3,ink);b(24,-4,2,3,'#ff7992')
 b(13,-23,2,7,ink)
 let len=Math.round(3+Math.abs(Math.cos(t*(flying?.045:.016)))*13)
 b(14-len,-24,len*2,3,ink);b(14-len,-23,len*2,1,white)
 b(14-len,-24,3,2,'#ba153e');b(11+len,-24,3,2,'#ba153e')
 b(11,-26,6,5,ink);b(12,-25,4,3,'#ffcb47')
 if(flying)for(let i=0;i<6;i++)b(-22+i*7,19+Math.floor((t*.05+i*9)%18),1,4,white)
}
