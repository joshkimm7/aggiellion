export function scene(canvas: HTMLCanvasElement,state:{height:number,home:boolean,night:boolean}){
const c=canvas.getContext('2d')!
let frame=0,alt=0,last=0,flight=0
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
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const dt=Math.min(60,t-last);last=t
 alt+=(state.height-alt)*(1-Math.exp(-dt/290))
 const flying=state.height-alt>1,N=state.night
 const sky=c.createLinearGradient(0,0,0,h*.83)
 sky.addColorStop(0,N?'#111333':'#65bafa');sky.addColorStop(.65,N?'#39457c':'#a6e1ff');sky.addColorStop(1,N?'#ae7495':'#fff5d8')
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 if(N){
 for(let i=1;i<132;i++){
 let x=rnd(i)*w,y=rnd(i+564)*h*.8
 c.globalAlpha=.55+.4*Math.sin(i+t*.002)
 r(x,y,1,1,'#fffbea')
 if(i%15===0){r(x-2,y,5,1,'#fff9d7');r(x,y-2,1,5,'#fff9d7')}
 }c.globalAlpha=1
 }
 const sun=w*.851,sy=h*.322+alt*.19,R=Math.min(w*.046,h*.053)
 const glow=c.createRadialGradient(sun,sy,0,sun,sy,R*2.65)
 glow.addColorStop(0,'#ffffe8a8');glow.addColorStop(1,'#ffffdc00');c.fillStyle=glow;c.fillRect(0,0,w,h)
 for(let i=-Math.floor(R);i<=R;i++){let a=Math.round(Math.sqrt(R*R-i*i));r(sun-a,sy+i,2*a,1,N?'#fff3ce':'#fffde3')}
 if(N)for(let i=1;i<6;i++)r(sun-9+rnd(i)*14,sy-8+rnd(i+10)*15,3,2,'#edd7b4')
 for(let j=0;j<12;j++){
 let x=Math.floor(((rnd(j+82)*(w+165)+t*(.002+j%3*.001))%(w+165))-135),y=Math.floor((.1+.51*rnd(j+332))*h+alt*.48)
 let k=Math.max(1,Math.round(Math.min(w/290,h/165)*(j%3+2)/4))
 if(Math.abs(x+24*k-m)<w*.27&&y<h*.4)continue
 for(let i=0;i<28;i++){
 let ht=Math.max(1,Math.floor(2+10*Math.exp(-((i-10)**2)/21)+6*Math.exp(-((i-18)**2)/13)+rnd(Math.floor(i/3)+j)*2))
 r(x+i*k*2,y-ht*k,2*k,ht*k,N?'#556297':'#fffef9')
 r(x+i*k*2,y-k*Math.min(ht,2+Math.floor(rnd(Math.floor(i/4))*3)),2*k,k*Math.min(ht,2+Math.floor(rnd(Math.floor(i/4))*3)),N?'#414e81':'#d8edff')
 }
 r(x-6*k,y,46*k,k,N?'#394b83':'#c6e7fb');r(x+40*k,y+2*k,18*k,k,N?'#45528a':'#effaff')
 }
 // The camera tilts down and pulls back while the tower stays in the foreground.
 const rise=1-Math.exp(-alt/145),horizon=h*(.64-.37*rise)
 const brick=N?'#794354':'#b65d46',light=N?'#b37b73':'#e79767',stone=N?'#b59da1':'#f7ddb0',shade=N?'#553048':'#854033',glass=N?'#ffcb73':'#375569',dark=N?'#1d1a38':'#4f2930',red='#590620'
 const grass=N?'#1e3841':'#92bb60',road=N?'#333342':'#858d95',walk=N?'#766276':'#ead4ae',roof=N?'#65617a':'#eee3ce'
 const oak=(x:number,y:number,k:number)=>{
 r(x-k,y-6*k,2*k,7*k,dark)
 for(let j=0;j<9;j++)r(x+(rnd(j+5)*9-7)*k,y-(5+rnd(15+j)*6)*k,5*k,4*k,(N?['#112437','#143142','#234953']:['#26553e','#418144','#72a74b'])[Math.floor(j/3)])
 }
 r(0,horizon,w,h,grass)
 for(let i=0;i<w;i+=7){
 let y=horizon-(4+rnd(i+49)*h*.055)
 r(i,y,9,horizon-y+2,N?'#474867':'#92b5bf');r(i+1,y+2,2,5,N?'#938284':'#c3d7d7')
 }
 const ground=Math.round(h*(.805+.045*rise))
 // Receding campus blocks. Roof depth increases with the angle of view.
 for(let j=0;j<9;j++){
 const z=(j+1)/9,yy=Math.round(horizon+z*z*(h-horizon)),pitch=(h-horizon)*(2*j+1)/81
 const step=Math.max(18,(22+z*97)*(1-rise*.29))
 r(0,yy-2,w,3+z*3,walk);r(0,yy-1,w,1+z*3,road)
 for(let i=-Math.ceil(m/step);i<m/step+1;i++){
 const x=Math.round(m+(i-.5)*step),seed=i*37+j*153
 r(x,yy-pitch,3,pitch,walk)
 for(let a=0;a<6;a++)oak(x+4+a*step/6,yy-3,Math.max(.45,z*1.3))
 if(j>=7||yy>ground-6)continue
 if(rnd(seed)<.26){
 for(let a=0;a<9;a++)oak(x+7+rnd(a+seed)*step*.73,yy-6-rnd(a+seed+80)*pitch*.65,z*(.7+rnd(a+seed)))
 continue
 }
 const bw=Math.floor(step*(.4+rnd(seed+40)*.32)),bx=x+step*.12
 const bh=Math.round((5+19*rnd(seed+93))*(.46+z)*(1-.48*rise)),by=yy-5-bh
 const deep=Math.round(Math.min(pitch*.44,2+rise*bw*.38))
 const facade=[brick,light,shade,N?'#595470':'#c7a078',N?'#645164':'#d4c7ac'][Math.floor(rnd(seed+128)*5)]
 r(bx,by,bw,bh,shade);r(bx,by,bw*.76,bh,facade)
 for(let u=2;u<bw-2;u+=5)for(let v=2;v<bh-1;v+=5)r(bx+u,by+v,2,2,N&&rnd(u+v+seed)>.56?'#ffd588':dark)
 r(bx-1,by-deep,bw+2,deep+1,roof);r(bx+2,by-deep+1,bw*.46,deep*.6,N?'#494762':'#c6bcaf')
 if(deep>4)r(bx+bw*.65,by-deep+1,4,3,road)
 }
 }
 for(let i=0;i<h-horizon;i++){
 const lane=(i/(h-horizon))**1.45*w*.52
 for(const dir of [-1,1]){
 let x=m+dir*lane,sz=1+lane*.045
 r(x-sz,i+horizon,sz*2,1,walk);r(x-sz*.72,i+horizon,sz*1.44,1,road)
 if(i%9<4)r(x,i+horizon,1,1,stone)
 }}
 // The Academic Building dome peeks over the treeline.
 if(rise>.22){
 c.globalAlpha=Math.min(1,(rise-.22)*4)
 const ax=w*.224,ay=horizon+(ground-horizon)*.32
 r(ax-24,ay-13,48,14,brick);r(ax-25,ay-15,50,3,stone)
 for(let j=-3;j<=3;j++)r(ax+j*6,ay-11,3,12,stone)
 r(ax-10,ay-22,20,8,stone)
 for(let j=0;j<9;j++){const dx=Math.sqrt(81-j*j);r(ax-dx,ay-22-j,dx*2,1,N?'#284352':'#497874')}
 r(ax-1,ay-34,3,5,dark);r(ax,ay-41,1,9,dark);r(ax+1,ay-41,7,4,red)
 c.globalAlpha=1
 }
 const width=Math.min(w*.41,h*.74)*(1-.46*rise)
 const k=width/240
 // Draw both elevations in 240-unit local coordinates.
 const startBuilding=(cx:number,baseY:number)=>{
 c.save();c.translate(Math.round(cx-width/2),Math.round(baseY));c.scale(k,k)
 }
 const block=(x:number,y:number,bw:number,bh:number,color:string)=>{
 c.fillStyle=color;c.fillRect(x,y,bw,bh)
 }
 const textAt=(str:string,x:number,y:number,size:number,col:string)=>{
 c.fillStyle=col;c.textAlign='center';c.font='900 '+size+'px Arial';c.fillText(str,x,y)
 }
 const cx=w*.213,cy=ground-8
 startBuilding(cx,cy)
 const rust=N?'#813a3d':'#c8582c',edge=N?'#261e32':'#50252b',pane=N?'#ffc563':'#75bbd2'
 // Upper deck, seat tiers and field become visible over the roofline.
 const depth=rise*126
 block(13,-80-depth,214,depth+28,edge)
 for(let i=0;i<6;i++){
 block(16+i*7,-79-depth+i*depth*.055,208-i*14,depth*(1-i*.1),i%2?red:stone)
 }
 block(60,-79-depth*.66,120,depth*.43,N?'#24664c':'#509952')
 for(let i=0;i<=10;i++)block(64+i*11,-79-depth*.65,1,depth*.4,'#ecf4c7')
 block(8,-84-depth,224,5,roof)
 for(let side=0;side<2;side++){
 c.save();if(side){c.translate(240,0);c.scale(-1,1)}
 block(0,-61,65,61,edge);block(2,-58,62,57,rust);block(2,-58,62,3,stone)
 block(1,-72,18,71,edge);block(3,-69,13,67,light);block(3,-65,13,63,rust)
 for(let j=0;j<3;j++)block(17+j*4,-68+j*4,5,11,shade)
 block(26,-75,23,15,red)
 for(let j of [28,44]){
 block(j,-37,11,36,edge);block(j+2,-40,7,6,edge);block(j+3,-41,5,3,edge)
 block(j,-20,11,6,rust);block(j+4,-49,3,4,edge);block(j+2,-48,7,2,edge)
 }
 block(18,-22,46,2,stone)
 c.restore()
 }
 for(let x of [37,203])textAt('A&M',x,-65,8,'#fff6de')
 block(59,-83,122,83,edge);block(60,-80,120,79,rust)
 block(60,-82,120,22,'#343342')
 for(let x=63;x<=175;x+=8){
 block(x,-76,3,76,edge);block(x,-76,2,14,stone);block(x+3,-52,5,19,pane);block(x+3,-17,5,15,pane)
 block(x+3,-30,5,2,stone)
 }
 block(55,-88,130,8,edge);block(56,-87,128,4,roof);block(59,-81,122,2,stone)
 block(96,-73,48,73,edge);block(98,-71,44,70,rust)
 block(98,-61,44,2,light)
 for(let x=100;x<141;x+=7)block(x,-69,5,6,stone)
 textAt('KYLE FIELD',120,-50,7,N?'#ffe1aa':'#601e19')
 for(let j=0;j<4;j++)block(106+j*3,-37-j*3,28-j*6,36+j*3,edge)
 for(let j=0;j<3;j++)block(108+j*3,-36-j*3,24-j*6,34+j*3,pane)
 for(let j=0;j<5;j++)block(108,-33+j*6,24,1,glass)
 for(let x of [115,124])block(x,-40,1,36,glass)
 block(104,-7,32,7,edge);block(105,-7,30,2,roof)
 for(let i=0;i<6;i++)block(106+i*5,-5,3,5,pane)
 c.restore()
 // MSC glass atrium, limestone fins, side galleries and illuminated monument.
 const mx=w*.789,my=ground+2
 startBuilding(mx,my)
 const honey=N?'#ffbb34':'#7eb2c9',sand=N?'#ad7044':'#dabb8b'
 block(36,-84-rise*62,163,70*rise+8,roof);block(49,-83-rise*60,98,53*rise,road)
 block(0,-48,240,48,shade);block(0,-50,240,5,stone)
 for(let i=4;i<240;i+=10)block(i,-41,7,27,glass)
 block(38,-82,163,82,sand)
 for(let x=49;x<157;x+=14){
 block(x,-78,13,72,dark)
 for(let j=0;j<8;j++)block(x+2,-77+j*9,10,8,(j+Math.floor(x/14))%3===0?glass:honey)
 block(x-2,-78,2,49,stone)
 }
 for(let x=162;x<199;x+=9){block(x,-77,4,74,shade);block(x+4,-77,2,74,stone)}
 block(32,-86,176,6,dark);block(32,-86,176,2,stone)
 block(26,-32,181,7,shade);block(26,-32,181,2,stone)
 block(26,-25,181,2,dark)
 for(let x=42;x<200;x+=13)block(x,-24,3,1,'#ffeca3')
 for(let i=0;i<4;i++)block(62-i*5,-7+i*3,113+i*10,3,i%2?road:stone)
 block(39,-77,7,80,dark)
 for(let i=0;i<34;i++){block(42-i,-36-i,4,5,dark);block(44+i,-51-i,3,5,dark)}
 for(let i=0;i<80;i++)block(32+Math.cos(i)*Math.sqrt(i)*6,-84+Math.sin(i)*Math.sqrt(i)*2.9+rnd(i)*9,15,10,(N?['#111829','#192937','#1d3840']:['#235338','#3b773d','#609943'])[Math.floor(rnd(i+162)*3)])
 block(5,-19,109,29,shade);block(4,-21,107,28,N?'#937969':'#eedbb7');block(4,-21,108,2,stone)
 textAt('MEMORIAL',57,-9,10,N?'white':dark);textAt('STUDENT CENTER',57,3,10,N?'white':dark)
 for(let x of [175,211]){block(x,-15,3,20,dark);block(x-1,-16,5,3,'#fff3ac')}
 c.restore()
 for(let i=0;i<12;i++){
 let x=(i<6?1:-1)*(m*(.96-i%6*.06))+m
 oak(x,ground+24+i%3*10,1+i%3*.32)
 }
 // Bell tower
 const half=Math.floor(Math.min(49,w*.117)),l=m-half
 const base=state.home?h*.69:h*.66+alt*2.45,top=state.home?base:base-150*2.45
 r(l-2,top,2*half+4,h+400,dark)
 for(let j=0;j<160;j++){
 let yy=Math.round(top+j*5)
 if(yy>h||yy< -5)continue
 r(l,yy,half*2,5,brick)
 for(let x=l+j%2*5;x<m+half-8;x+=10)r(x,yy,9,4,rnd(j+x)>.48?'#ffe7af25':'#44122826')
 }
 for(let x of [l,m+half-9]){
 r(x,top,10,h+420,shade);r(x,top,7,h+420,light);r(x,top,2,h+420,stone)
 for(let j=0;j<110;j++)r(x,top+j*12,8,1,shade)
 }
 for(let i=0;i<8;i++){
 let yy=top+18+i*55
 r(m-9,yy,18,33,shade);r(m-6,yy+2,12,28,dark);r(m-4,yy+4,8,25,glass);r(m-1,yy+3,2,26,dark)
 for(let k=1;k<4;k++)r(m-5,yy+7*k,10,1,dark)
 r(m-12,yy+32,24,3,stone)
 }
 if(!state.home){
 for(let i=0;i<=425;i+=25){let yy=base-i*2.45;r(l-15,yy,10,1,dark);r(l-53,yy-7,36,13,'#41091ed9');label(i+' ft',l-35,yy+2,7)}
 r(l,top-84,2*half,84,brick)
 for(let i=-1;i<=1;i++){
 let x=m+i*half*.56,a=Math.floor(half*.21)
 r(x-a,top-39,a*2,35,dark);r(x-a+2,top-42,a*2-4,4,dark)
 for(let j=0;j<8;j++)r(x-a+1,top-37+j*4,a*2-2,2,shade)
 }
 for(let i of [-86,-48,-3]){r(l-5,top+i,half*2+10,6,dark);r(l-6,top+i,half*2+12,3,stone)}
 for(let [rad,col] of [[18,dark],[16,stone],[14,'#fff2bf']] as const){c.fillStyle=col;c.beginPath();c.arc(m,top-65,rad,0,Math.PI*2);c.fill()}
 for(let i=0;i<12;i++)r(m+Math.sin(i*Math.PI/6)*12-1,top-66+Math.cos(i*Math.PI/6)*12,2,2,dark)
 r(m-1,top-75,2,11,dark);r(m,top-66,8,2,dark)
 for(let i=0;i<24;i++)r(m-half*i/23,top-110+i,half*2*i/23,1,N?'#292440':'#4c595e')
 r(m,top-135,1,26,dark);r(m,top-135,24,14,red);label('A&M',m+12,top-125,8)
 }
 r(l-6,top-4,half*2+12,9,shade);r(l-6,top-5,half*2+12,4,stone)
 flight+=((state.home?0:1)-flight)*(1-Math.exp(-dt/330))
 const s=Math.min(h/257,w/145,2.2)*(1-.16*flight)
 const sweep=Math.min(w*.145,h*.22)
 const dx=m+Math.sin(t*.00124)*sweep*(1-flight)+flight*(half+Math.min(w*.058,30)+Math.sin(t*.002)*Math.min(w*.04,18))
 const dy=h*(.514+.047*flight)+Math.sin(t*.00248)*h*.033-Math.sin(flight*Math.PI)*h*.055-(flying?10:0)
 pen.setTransform(1,0,0,1,38,29);pen.clearRect(-38,-29,76,76);dog(pen,t,flying)
 c.save();c.imageSmoothingEnabled=false;c.translate(Math.round(dx),Math.round(dy))
 if(flight<.12&&Math.cos(t*.00124)<0)c.scale(-1,1)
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
