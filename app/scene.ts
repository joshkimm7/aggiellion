export function scene(canvas: HTMLCanvasElement,state:{maxHeight:number,height:number,home:boolean,night:boolean,markers?:boolean,christmas?:boolean}){
const c=canvas.getContext('2d')!
let frame=0,alt=0,last=0,flight=0,camera=0,startHeight=0,target=0,elapsed=2000
const valley=new Image()
valley.src='/assets/valley.webp'
const campus=new Image()
campus.src='/assets/campus.webp'
const sprite=document.createElement("canvas");sprite.width=76;sprite.height=80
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
 // Travel in tower coordinates first, then follow with a delayed camera.
 if(target!==state.height){
 startHeight=state.height===0?0:alt
 target=state.height
 elapsed=0
 }
 elapsed+=dt
 const ease=(v:number)=>{const u=Math.max(0,Math.min(1,v));return u*u*(3-2*u)}
 alt=startHeight+(target-startHeight)*ease(elapsed/1080)
 camera=startHeight+(target-startHeight)*ease((elapsed-155)/1220)
 flight+=((state.home?0:1)-flight)*(1-Math.exp(-dt/380))
 const zoom=1+.12*flight
 const scale=Math.min(3.2,h/137)
 const focus=h*(.596+.073*Math.exp(-camera/36))
 const base=focus+camera*scale
 const flying=state.height-alt>1||(!state.home&&flight<.92),N=state.night
 const level=Math.min(1,camera/state.maxHeight)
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
 // Distant landscape scrolls a fraction of the foreground speed.
 if(valley.naturalWidth){
 const depth=h*(.61-.095*level)
 const vw=Math.max(w,depth*1.85)
 c.drawImage(valley,(w-vw)/2,h-depth,vw,depth)
 if(N){
 const dusk=c.createLinearGradient(0,h-depth*.72,0,h)
 dusk.addColorStop(0,'#10153700');dusk.addColorStop(.23,'#0a103b91');dusk.addColorStop(1,'#080c3066')
 c.fillStyle=dusk;c.fillRect(0,h-depth,w,depth)
 }
 }
 if(campus.naturalWidth && camera<100){
 const height=Math.min(h*.52,Math.max(w/3,h*.32))
 const width=Math.max(w,Math.min(w*1.32,height*3))
 c.drawImage(campus,(w-width)/2,h-height+height*camera/100,width,height)
 }
 c.save();c.translate(m,h*.65);c.scale(zoom,zoom);c.translate(-m,-h*.65)
 // Albritton-inspired elevation. The roof coincides with the best possible run.
 const half=Math.floor(Math.min(w*.132,h*.186,88)),left=m-half,face=Math.round(half*1.64),side=2*half-face
 const corner=left+face
 const top=Math.round(base-state.maxHeight*scale),deck=top+face*.83
 const warm=N?'#73515a':'#db995a',shadow=N?'#68424a':'#ad663b',cream=N?'#efc18e':'#ffdf9c',ink=N?'#211b2d':'#503326'
 const sideShift=side*.33
 function elevation(x:number,width:number,isSide:boolean){
 c.save()
 c.translate(x,Math.round(deck)+(isSide?0:sideShift*.48))
 c.transform(1,isSide?.33:-sideShift*.48/width,0,1,0,0)
 const wall=c.createLinearGradient(0,0,width,0)
 wall.addColorStop(0,isSide?shadow:warm)
 wall.addColorStop(1,isSide?(N?'#412d3a':'#955332'):(N?'#513a48':'#bd7043'))
 c.fillStyle=wall;c.fillRect(-.25,0,width+.5,h+60-deck)
 const center=width/2
 const span=scale*25
 // Stagger mortar lines in world space to keep them attached to the wall.
 const row=Math.max(4,Math.round(face/16)),bw=row*2.6
 c.save();c.beginPath();c.rect(0,0,width,h+30-deck);c.clip()
 for(let j=Math.max(0,Math.floor(-deck/row)-2);j*row+deck<h+8;j++){
 for(let x=-(j%2)*bw/2;x<width;x+=bw){
 c.fillStyle=rnd(j*91+x)>.5?'#ffd39220':'#5a231617'
 c.fillRect(x,j*row,bw-1,row-1)
 c.fillStyle='#4b1e2026';c.fillRect(x,j*row,bw,.7);c.fillRect(x,j*row,.6,row)
 }}
 for(const x of [0,width-4]){r(x,0,4,h+40-deck,'#310c242e');r(x+1,0,1,h+40-deck,'#ffdb9959')}
 c.restore()
 for(let i=0;i<state.maxHeight/25;i++){
 const y=Math.round(base-deck-i*span)
 if(y+deck>h+span||y<face*.93||i===0)continue
 if(i%2===0){
 const ledge=y+span*.48
 r(-3,ledge-3,width+6,9,ink);r(-3,ledge-3,width+6,5,isSide?shadow:warm)
 r(-3,ledge-3,width+6,1,isSide?warm:cream)
 r(0,ledge+6,width,3,'#35142930')
 }
 r(0,y+span*0.48,width,1,'#5f291c42')
 r(0,y+span*0.48+1,width,1,'#fff5c723')
 const slot=Math.max(2,Math.round(width*.045))
 const size=Math.min(29,span*.4)
 r(center-slot/2-2,y-size/2-2,slot+4,size+5,'#52233291')
 r(center-slot/2-1,y-size/2,slot+2,size,ink)
 r(center-slot/2,y-size/2+1,slot,size-2,N?'#ffbe55':'#ffda8c')
 r(center-slot/2-2,y+size/2,slot+4,2,cream)
 const halo=c.createRadialGradient(center,y,1,center,y,size)
 halo.addColorStop(0,N?'#ffa62a66':'#ffc45333');halo.addColorStop(1,'#ffa62a00')
 c.fillStyle=halo;c.fillRect(center-size,y-size,size*2,size*2)
 }
 // Ground-level limestone plinth and stepped base in the same 2-face perspective.
 const sill=base-deck+h*.275
 const door=Math.min(face*.44,h*.135)
 if(sill+deck-door-16<h){
  const plinthY=Math.round(sill)
  const stepH=Math.max(3,Math.round(h*.012))
  for(let j=0;j<4;j++){
   const pad=j*2
   const y=plinthY+j*stepH
   r(-pad,y,width+pad*2,stepH+1,j===0?(isSide?shadow:cream):(isSide?(N?'#412d3a':'#8e4f31'):(N?'#573746':'#a8643c')))
   r(-pad,y,width+pad*2,1,j===0?(isSide?cream:'#fff4d2'):(isSide?warm:cream))
   r(-pad,y+stepH,width+pad*2,1,ink)
  }
  if(!isSide){
   const dw=Math.max(14,Math.round(face*.34))
   const dh=Math.max(18,Math.round(door))
   const dx=Math.round(center-dw/2)
   const dy=plinthY-dh
   const frame=Math.max(2,Math.round(dw*.12))
   // Stepped limestone portal frame matching the bell-chamber piers
   r(dx-frame,dy-frame,dw+frame*2,dh+frame,ink)
   r(dx-frame+1,dy-frame+1,dw+frame*2-2,dh+frame-1,cream)
   r(dx-frame+2,dy-frame+2,dw+frame*2-4,2,'#fff4d2')
   r(dx+dw+frame-2,dy-frame+1,1,dh+frame-1,shadow)
   // Recessed portal opening with stepped pixel arch top
   r(dx,dy,dw,dh,ink)
   const archH=Math.max(4,Math.round(dh*.24))
   r(dx+2,dy+2,dw-4,archH-2,N?'#ffbe55':'#e5ab68')
   r(dx+Math.round(dw/2)-1,dy+2,2,archH-2,ink)
   r(dx+1,dy+archH,dw-2,2,cream)
   // Double doors flush with the limestone threshold
   const doorTop=dy+archH+2
   const doorH=plinthY-doorTop
   if(doorH>4){
    const halfW=Math.floor((dw-3)/2)
    for(const sideX of [dx+1,dx+dw-1-halfW]){
     r(sideX,doorTop,halfW,doorH,N?'#4b1723':'#63212c')
     r(sideX+1,doorTop+1,halfW-2,Math.max(2,Math.round(doorH*.45)),N?'#6b2434':'#7f2d3a')
     r(sideX+Math.floor(halfW/2),doorTop+1,1,doorH-2,'#2d0d16')
    }
    r(dx+Math.round(dw/2)-2,doorTop+Math.round(doorH*.48),1,3,cream)
    r(dx+Math.round(dw/2)+1,doorTop+Math.round(doorH*.48),1,3,cream)
   }
   // Matching pixel sconces flanking the portal
   for(const d of [-1,1]){
    const lx=Math.round(center+d*(dw/2+frame+Math.max(4,width*.09)))
    const ly=Math.round(dy+dh*.36)
    r(lx-2,ly-1,5,2,ink);r(lx-1,ly,3,5,ink);r(lx,ly+1,1,3,'#ffd873')
    const glow=c.createRadialGradient(lx,ly+2,0,lx,ly+2,10)
    glow.addColorStop(0,'#ffdd7277');glow.addColorStop(1,'#ffbb4200')
    c.fillStyle=glow;c.fillRect(lx-10,ly-8,20,20)
   }
  }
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
 r(0,y,width,1,'#fff2c7')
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
 if(!state.home&&state.markers!==false)for(let i=0;i<=state.maxHeight;i+=25){
 const y=base-i*scale
 if(y<0||y>h||(y<h*.34&&y>h*.12))continue
 c.globalAlpha=.58
 r(left-14,y,10,1,N?cream:ink);r(left-53,y-7,36,13,'#31091e77');label(i+' ft',left-35,y+2,7)
 c.globalAlpha=1
 }
 const s=Math.min(h/272,w/210,2)*(1-.14*flight)
 const drift=Math.sin(t*.0023)*(state.home?7:3)
 const swoop=24*(1-flight)
 const dx=Math.min(w-36*s,m+half+36*s+swoop+drift+Math.min(6,(alt-camera)*.38))
 const dy=base-alt*scale+Math.sin(t*.0032)*(state.home?7:3)-h*.09*(1-flight)
 if(!state.home){
 const y=base-alt*scale
 r(m+half-3,y-1,8,2,'#fff4bc')
 r(m+half-3,y-2,3,4,'#ffbd3a')
 }
 pen.setTransform(1,0,0,1,38,33);pen.clearRect(-38,-33,76,80);dog(pen,t,flying,!!state.christmas)
 c.save();c.imageSmoothingEnabled=false;c.translate(Math.round(dx),Math.round(dy))
 c.scale(-1,1)
 c.drawImage(sprite,-38*s,-33*s,76*s,80*s)
 // Render the interlocking mark after mirroring the dog to keep A and M legible.
 c.scale(-s,s);c.translate(5.5,.6);c.scale(.62,.62)
 c.fillStyle='#fff9e9'
 const bar=(x:number,y:number,w:number,h:number)=>c.fillRect(x,y,w,h)
 bar(-6,-6,12,2);bar(-6,-5,1.5,2);bar(4.5,-5,1.5,2)
 bar(-1,-5,2,10);bar(-3,4,6,1.7)
 bar(-7,-2,4.5,1.25);bar(-7,-2,1.35,5);bar(-3.85,-2,1.35,5)
 bar(-7,.3,4.5,1.1);bar(-7.6,2,2.4,1);bar(-4.2,2,2.2,1)
 bar(2.4,-2,1.35,5);bar(6.4,-2,1.35,5)
 bar(3.5,-2,1,2);bar(4.3,-1,1.5,2);bar(5.65,-2,1,2)
 bar(2,2,2.2,1);bar(6,2,2.2,1)
 c.restore()
 c.restore()
}
frame=requestAnimationFrame(draw)
return ()=>cancelAnimationFrame(frame)
}
// Side-on rough collie, painted back to front on an integer pixel grid
function dog(c:CanvasRenderingContext2D,t:number,flying:boolean,christmas:boolean){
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
 poly(white,-17,-4,6,-5,2,5,-4,8,-12,6)
 poly('#650020',-16,-4,5,-5,1,4,-4,7,-11,5)

 poly(ink,4,-6,8,-12,6,-20,12,-17,15,-21,18,-16,22,-15,25,-10,32,-8,31,-4,27,-2,20,-3,16,1,10,-3,6,-2,8,-6)
 poly(fur,7,-7,10,-12,8,-18,13,-15,15,-19,17,-14,21,-13,24,-9,29,-7,28,-4,19,-5,15,-1,10,-6)
 poly(gold,13,-6,15,-13,20,-14,24,-9,30,-7,28,-4,20,-6,16,-3)
 poly(white,19,-14,21,-13,24,-9,29,-7,29,-5,23,-6)
 b(18,-11,3,3,ink);b(19,-11,1,1,'white');b(28,-8,4,3,ink);b(29,-8,1,1,shadow)
 b(23,-4,4,3,ink);b(24,-4,2,3,'#ff7992')
 // The Christmas cap sits under the rotor. Lift its hub to clear the brim.
 if(christmas){
  const bob=Math.round(Math.sin(t*.009))
  poly(ink,6,-16,8,-21,5,-20,1,-18,2,-23,8,-27,15,-26,21,-17)
  poly('#b91534',7,-17,10,-23,5,-22,3,-21,8,-26,14,-25,20,-17)
  poly('#f53d46',10,-18,12,-24,14,-24,18,-18)
  b(6,-19,16,5,ink);b(7,-18,14,3,white);b(7,-16,13,1,shadow)
  b(0,-23+bob,6,6,ink);b(1,-22+bob,4,4,white);b(1,-19+bob,3,1,shadow)
 }
 c.save()
 if(christmas)c.translate(0,-6)
 b(13,-23,2,christmas?4:7,ink)
 let len=Math.round(3+Math.abs(Math.cos(t*(flying?.045:.016)))*13)
 b(14-len,-24,len*2,3,ink);b(14-len,-23,len*2,1,white)
 b(14-len,-24,3,2,'#ba153e');b(11+len,-24,3,2,'#ba153e')
 b(11,-26,6,5,ink);b(12,-25,4,3,'#ffcb47')
 c.restore()
 if(flying)for(let i=0;i<6;i++)b(-22+i*7,19+Math.floor((t*.05+i*9)%18),1,4,white)
}
