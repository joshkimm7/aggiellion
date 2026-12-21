export function scene(canvas: HTMLCanvasElement,state:{height:number,home:boolean,night:boolean}){
const c=canvas.getContext('2d')!
let frame=0,alt=0,last=0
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
 const ground=Math.round(h*.8+alt*.75),brick=N?'#794354':'#b65d46',light=N?'#b37b73':'#e79767',stone=N?'#b59da1':'#f7ddb0',shade=N?'#553048':'#854033',glass=N?'#ffcb73':'#375569',dark=N?'#1d1a38':'#4f2930',red='#590620'
 for(let i=0;i<w;i+=11){
 let y=ground-h*.067-rnd(i+49)*h*.09
 r(i,y,13,h,N?'#4c4871':'#92aeb3');for(let a=0;a<3;a++)r(i+a*4,y+2,2,18,N?'#6d5b80':'#b7c5c3')
 }
 r(0,ground-3,w,h,N?'#24374a':'#90b55a')
 for(let i=0;i<55;i++){r(rnd(i)*w,ground+rnd(i+91)*h*.2,4+rnd(i+102)*23,2,N?'#344856':'#aec96b')}
 // West stand, brick arcades and stadium lighting
 const sw=Math.floor(w*.365),sh=Math.min(h*.203,sw*.69),y=Math.round(ground-sh)
 r(0,y,sw,sh,brick)
 for(let j=0;j<3;j++){
 let yy=Math.round(y+sh*j*.2)
 r(0,yy,sw,sh*.16,dark)
 for(let x=1;x<sw-3;x+=4){r(x,yy+2,2,sh*.1,j===1?red:glass);if(rnd(x)>.55)r(x,yy+3,2,1,stone)}
 r(0,yy-1,sw+3,3,stone);r(0,yy+2,sw+2,1,shade)
 }
 for(let x=0;x<sw;x+=Math.max(11,Math.floor(sw/12))){
 r(x,y,4,sh,light);r(x+3,y,2,sh,shade)
 r(x+2,y+sh*.72,8,sh*.28,dark);r(x+3,y+sh*.69,6,4,dark);r(x+5,y+sh*.74,1,sh*.23,glass)
 }
 for(let x of [sw*.07,sw*.83]){
 r(x,y-15,2,15,dark);r(x-8,y-21,18,7,dark)
 for(let a=-7;a<=7;a+=3)for(let j=0;j<2;j++)r(x+a,y-20+j*3,2,2,N?'#fff7c8':'#e4eaed')
 if(N)r(x-10,y-23,22,11,'#fff4b533')
 }
 r(sw*.146,y-9,sw*.61,sh*.48,shade);r(sw*.16,y-12,sw*.58,sh*.48,stone)
 r(sw*.16+2,y-10,sw*.58-4,sh*.48-4,red);label('KYLE FIELD',sw*.45,y-11+sh*.3,Math.min(sw*.083,sh*.21))
 for(let i=1;i<6;i++){let x=sw*i*.15;r(x,y-28,1,17,dark);r(x+1,y-28,7,4,i%2?red:'#fff4df')}
 // Memorial Student Center, lettering, deep overhangs and windows
 const left=Math.round(w*.651),mw=w-left,my=ground-Math.min(h*.132,mw*.53)
 r(left,my,mw,ground-my,brick);r(left,my+5,mw,9,shade)
 for(let i=left+4;i<w;i+=6)r(i,my+6,4,7,glass)
 r(left-4,my-2,mw+5,5,stone);r(left-5,my-4,mw+6,2,dark)
 r(left+mw*.19,my-12,mw*.78,9,shade);r(left+mw*.17,my-14,mw*.8,3,stone)
 r(left+3,my+18,mw,ground-my-18,dark)
 for(let i=left+4;i<w;i+=7)r(i,my+19,5,ground-my-20,glass)
 for(let i=left+4;i<w;i+=17){r(i,my+16,6,ground-my-16,light);r(i+4,my+16,3,ground-my-16,shade)}
 r(left-4,my+12,mw+6,7,stone);r(left-3,my+18,mw+4,2,shade)
 r(left+mw*.1,my+5,mw*.82,13,red)
 label(mw>129?'MEMORIAL STUDENT CENTER':'MSC',left+mw*.51,my+14,mw>129?Math.min(10,mw/22):10)
 for(let i=0;i<3;i++)r(left-i*2,ground-3+i*2,mw+6,2,i%2?shade:stone)
 // Layered live oaks and campus walks
 for(let x of [0,sw-2,left+3,w-3,w*.269,w*.73]){
 let size=x===0||x===w-3?1.45:.74
 r(x-2,ground-21,5,27,dark)
 for(let i=0;i<56;i++){let a=i*2.4,d=Math.sqrt(i)*size
 r(x+Math.cos(a)*d*2.2-4,ground-22+Math.sin(a)*d*1.25,8,6,N?['#172337','#22394a','#33535a'][i%3]:['#245949','#387957','#639844'][i%3])}
 }
 for(let i=0;i<h-ground;i+=2){let side=w*.28+i*1.7;r(m-side,ground+8+i,2*side,2,i%12?N?'#665364':'#edc598':N?'#514557':'#d6a57e')}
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
 const s=Math.max(1,Math.floor(Math.min(h/(state.home?170:210),w/105,3)+.25))
 const dx=state.home?m:Math.min(w-35*s,m+half+5)
 const dy=(state.home?h*.535:h*.56)-Math.sin(t*.003)*3-(flying?10:0)
 c.save();c.translate(Math.round(dx),Math.round(dy));c.scale(s,s)
 dog(c,t,flying)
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
