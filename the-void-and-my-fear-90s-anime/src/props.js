// Mechanical props and sets. All pure functions of their options and t.
import {clamp,lerp,ease,rnd,noise,mix,curve,ink,cel} from './lib.js';
const INK='#1d1230',TAU=Math.PI*2;
const S={base:'#5a5872',shade:'#2f2b46',lite:'#a9a6c0',dark:'#1c182c'};
const poly=p=>c=>{c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i]);c.closePath();};
const box=(x,y,w,h,b=0)=>poly(b?[[x+b,y],[x+w-b,y],[x+w,y+b],[x+w,y+h-b],[x+w-b,y+h],[x+b,y+h],[x,y+h-b],[x,y+b]]:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
const fillP=(c,f,col)=>{c.beginPath();f(c);c.fillStyle=col;c.fill();};
export function bloom(c,x,y,r,col,a=1){if(a<=0||r<=0)return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=a;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.35,col+'66');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();}
// bevelled steel plate: dark lower/right bevel, bright top/left bevel
export function plate(c,x,y,w,h,{b=14,bev=10,base=S.base,shade=S.shade,lite=S.lite,lw=5}={}){
  cel(c,box(x,y,w,h,b),base,{lw:0,shade:q=>{poly([[x+w,y],[x+w,y+h],[x,y+h],[x+bev,y+h-bev],[x+w-bev,y+h-bev],[x+w-bev,y+bev]])(q);},shadeCol:shade,light:q=>{poly([[x,y],[x+w,y],[x+w-bev,y+bev],[x+bev,y+bev],[x+bev,y+h-bev],[x,y+h]])(q);},lightCol:lite});
  c.save();c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=lw;c.beginPath();box(x,y,w,h,b)(c);c.stroke();c.lineWidth=lw*.35;c.beginPath();box(x+bev,y+bev,w-2*bev,h-2*bev,b*.6)(c);c.stroke();c.restore();}
export function bolt(c,x,y,r=9,a=.5){c.save();c.translate(x,y);c.beginPath();c.arc(2,3,r+2,0,TAU);c.fillStyle='#0d0918';c.fill();c.rotate(a);const h=[0,1,2,3,4,5].map(i=>[Math.cos(i*TAU/6)*r,Math.sin(i*TAU/6)*r]);cel(c,poly(h),'#8a87a3',{lw:r*.28,shade:poly([h[0],h[1],h[2],h[3]]),shadeCol:'#474362'});c.restore();}
export function stripes(c,x,y,w,h,{n=h*1.1,a='#d9a02a',b='#1a1326'}={}){c.save();c.beginPath();c.rect(x,y,w,h);c.fillStyle=a;c.fill();c.clip();c.fillStyle=b;for(let i=-h;i<w+h;i+=n){c.beginPath();poly([[x+i,y+h],[x+i+h,y],[x+i+h+n/2,y],[x+i+n/2,y+h]])(c);c.fill();}c.fillStyle='#1d123055';c.fillRect(x,y+h*.66,w,h);
  for(let i=0;i<7;i++){const q=x+rnd(i+x)*w;c.fillStyle='#4a4560';c.beginPath();poly([[q,y],[q+14,y],[q+6,y+5+rnd(i)*6]])(c);c.fill();}
  c.restore();c.strokeStyle=INK;c.lineWidth=3;c.strokeRect(x,y,w,h);}
export function cable(c,p,w=16,col='#2a2438',hi='#6d6788'){c.save();c.lineCap='round';c.lineJoin='round';for(const [k,s] of [[w+6,INK],[w,col]]){c.beginPath();curve(c,p,false,1);c.lineWidth=k;c.strokeStyle=s;c.stroke();}c.translate(-w*.2,-w*.2);c.beginPath();curve(c,p,false,1);c.lineWidth=w*.16;c.strokeStyle=hi;c.stroke();c.restore();}
const scratch=(c,x,y,w,h,n,seed,col='#b9b6cc')=>{for(let i=0;i<n;i++){const a=x+rnd(seed+i)*w,b=y+rnd(seed+i+40)*h,l=8+rnd(seed+i+80)*26;ink(c,[[a,b],[a+l,b-l*.5]],2,col,.4,.4);}};

// Position of the lever grip relative to the prop, at scale 1. Arms swing round the pivot, so the bar comes towards us in the middle.
const lever=pull=>{const a=lerp(-1.05,1.0,clamp(pull,-.15,1.12));return{y:70+150*Math.sin(a),s:1+.16*Math.cos(a)};};
export function alarmHandle({x=0,y=0,scale=1,pull=0}){const l=lever(pull);return{x,y:y+l.y*scale,half:118*l.s*scale,thick:27*l.s*scale};}
// Origin = centre of the box; about 440 x 620 at scale 1 (siren lamp on top adds 150 when siren is not false).
export function drawAlarm(c,{x=0,y=0,scale=1,pull=0,flash=0,t=0,siren=true}={}){c.save();c.translate(x,y);c.scale(scale,scale);
  if(siren)drawSiren(c,{x:0,y:-308,scale:.8,t,on:flash});
  cable(c,[[-160,300],[-175,380],[-150,470],[-190,600]],20);cable(c,[[-120,300],[-120,390],[-108,480],[-130,600]],13,'#6e1f2c','#c0606a');
  fillP(c,box(-205,-298,440,625,26),'#0a0714aa');
  plate(c,-220,-310,440,620,{b:26,bev:16});
  fillP(c,poly([[205,-290],[205,290],[60,290],[205,-60]]),S.shade+'99');
  scratch(c,-190,150,360,130,9,3);
  for(const [a,b] of [[-190,-280],[190,-280],[-190,280],[190,280]])bolt(c,a,b,11,a*b);
  // label
  plate(c,-168,-282,336,132,{b:8,bev:5,base:'#e9dfc8',shade:'#a99a90',lite:'#fff8e6',lw:4});
  c.save();c.textAlign='center';c.textBaseline='middle';c.fillStyle='#b3152c';c.font='74px Dela, sans-serif';c.fillText('警報',-74,-216);c.fillStyle=INK;c.font='29px Dela, sans-serif';c.fillText('ALARM',84,-232);c.fillStyle='#b3152c';c.fillRect(20,-209,128,5);c.fillStyle=INK;c.font='17px Dela, sans-serif';c.fillText('▼ PULL ▼',86,-184);c.restore();
  stripes(c,-196,-134,392,26);
  // recess
  cel(c,box(-160,-92,320,322,16),'#181226',{lw:5,shade:poly([[-160,-92],[160,-92],[160,-50],[-120,-50],[-120,230],[-160,230]]),shadeCol:'#07040f',light:poly([[160,-50],[160,230],[-120,230],[-112,220],[150,220],[150,-50]]),lightCol:'#5d5878'});
  for(let i=0;i<6;i++)fillP(c,box(-92+i*32,-20,16,180,3),i%2?'#0b0716':'#231b36');
  c.save();c.beginPath();box(-155,-87,310,312)(c);c.clip();bloom(c,0,70,230,'#ff2a30',.55*flash);c.restore();
  // status lamps
  for(let i=0;i<4;i++){const on=((Math.floor(t*8)+i)%4<2)?flash:.12;const q=-66+i*44;cel(c,box(q-13,248,26,24,5),mix('#4a1420','#ff4a3a',on),{lw:3,light:box(q-9,251,9,6),lightCol:'#ffd9c088'});bloom(c,q,260,46,'#ff4a30',on*.7);}
  // lever: pivots, arms, grip
  const l=lever(pull),gy=l.y,w=118*l.s,h=27*l.s;
  c.save();c.beginPath();box(-157,-89,314,316,16)(c);c.clip();c.globalAlpha=.55;fillP(c,box(-w+20,gy+28,w*2,h*1.9,16),'#000');c.restore();
  for(const s of [-1,1]){const px=s*122,ax=s*(w-8);cel(c,poly([[px-17,70],[px+17,70],[ax+19*l.s,gy],[ax-19*l.s,gy]]),'#c21f33',{lw:5,shade:poly([[px+1,70],[px+17,70],[ax+19*l.s,gy],[ax+3,gy]]),shadeCol:'#6d1030'});
    cel(c,q=>q.arc(px,70,29,0,TAU),'#77748f',{lw:5,shade:q=>{q.arc(px,70,29,.2,2.6);},shadeCol:S.shade});bolt(c,px,70,13,l.y*.02);}
  cel(c,box(-w-14,gy-h,w*2+28,h*2,15),'#dc2638',{lw:6.5,shade:q=>q.rect(-w-20,gy+h*.12,w*2+40,h),shadeCol:'#7e1234',light:box(-w+2,gy-h*.72,w*1.5,h*.3,3),lightCol:'#ffb09a'});
  for(let i=-3;i<=3;i++)ink(c,[[i*30*l.s,gy-h*.25],[i*30*l.s+2,gy+h*.75]],4,'#4d0b28',.1,.1);
  // red rim on box
  if(flash>0){c.save();c.globalAlpha=flash*.9;fillP(c,poly([[-214,-286],[-206,-292],[-206,290],[-214,282]]),'#ff6a4a');fillP(c,poly([[-196,-304],[196,-304],[204,-297],[-203,-297]]),'#ff8a5a');c.restore();}
  c.restore();}

// Rotating beacon. Origin = middle of its base, about 170 tall at scale 1.
export function drawSiren(c,{x=0,y=0,scale=1,t=0,on=1}={}){c.save();c.translate(x,y);c.scale(scale,scale);const a=t*7.5,f=Math.cos(a);
  if(on>0){c.save();c.globalCompositeOperation='lighter';for(const s of [1,-1]){const d=Math.cos(a)*s,len=520*Math.abs(d)+40;c.globalAlpha=on*(.1+.22*Math.abs(Math.sin(a)*.5+.5));const g=c.createLinearGradient(0,0,d*len,0);g.addColorStop(0,'#ff5a3a');g.addColorStop(1,'#ff103000');c.fillStyle=g;c.beginPath();poly([[0,-78],[d*len,-78-len*.32],[d*len,-78+len*.32]])(c);c.fill();}c.restore();}
  const dome=q=>{q.moveTo(-66,-34);q.lineTo(-66,-92);q.bezierCurveTo(-64,-172,64,-172,66,-92);q.lineTo(66,-34);q.closePath();};
  cel(c,dome,mix('#5d1024','#e8203a',on),{lw:5.5,shade:q=>{q.moveTo(20,-170);q.bezierCurveTo(46,-120,34,-70,30,-30);q.lineTo(80,-30);q.lineTo(80,-170);q.closePath();},shadeCol:mix('#33081c','#8a0f34',on),light:q=>{q.moveTo(-50,-46);q.lineTo(-50,-94);q.bezierCurveTo(-46,-130,-26,-140,-14,-143);q.bezierCurveTo(-34,-126,-36,-112,-36,-92);q.lineTo(-36,-46);q.closePath();},lightCol:'#ffc9b8cc'});
  // rotating reflector
  const rw=30*Math.abs(f)+7;cel(c,q=>{q.ellipse(Math.sin(a)*10,-82,rw,32,0,0,TAU);},mix('#7a3038','#fff2c0',on),{lw:3.5,shade:q=>q.rect(Math.sin(a)*10,-120,60,80),shadeCol:mix('#4a1828','#ffb04a',on)});
  if(on>0&&f>.2)bloom(c,Math.sin(a)*10,-82,210*f,'#ffcf90',on*.9*f);
  bloom(c,0,-84,190,'#ff2030',on*.6);
  for(const q of [-64,-22,22,64])ink(c,[[q*.98,-38],[q,-92],[q*.62,-146]],3.5,INK,.1,.4);
  plate(c,-86,-40,172,24,{b:6,bev:5});plate(c,-104,-18,208,24,{b:6,bev:6});bolt(c,-80,-6,6);bolt(c,80,-6,6);c.restore();}

// ---- cage ----
const iron=r=>({b:mix('#4b4860','#8a4a2c',r),s:mix('#211c34','#4a2028',r),l:mix('#a19dbb','#d89058',r)});
function bar(c,x1,y1,x2,y2,w1,w2,I,lw=4,r=0,seed=0){const n=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/n,ny=(x2-x1)/n;const sd=nx>0||(Math.abs(nx)<.3&&ny>0)?1:-1;const P=(k,q)=>[lerp(x1,x2,k)+nx*lerp(w1,w2,k)*q*sd,lerp(y1,y2,k)+ny*lerp(w1,w2,k)*q*sd];const strip=(a,b)=>poly([P(0,a),P(1,a),P(1,b),P(0,b)]);
  fillP(c,strip(-.5,.5),I.b);fillP(c,strip(.06,.5),I.s);fillP(c,strip(-.36,-.2),I.l);
  if(r>0)for(let i=0;i<6;i++){if(rnd(seed+i*3.1)>r*1.1)continue;const k=.05+.85*rnd(seed+i*7.7),h=.02+.035*rnd(seed+i);fillP(c,q=>curve(q,[P(k,-.45),P(k+h*.4,.1),P(k+h*.2,.45),P(k+h,.3),P(k+h*1.3,-.2),P(k+h,-.5)],true),i%2?'#c06a34':'#5a2630');}
  c.beginPath();strip(-.5,.5)(c);c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin='round';c.stroke();}
const FR={L:-300,R:300,T:-690,B:36},BK={L:-232,R:232,T:-618,B:-64};
// Gate geometry: s = 0 hinge (left) .. 1 free edge; returns x and a perspective factor
function gateAt(s,open){const a=clamp(open)*1.95,z=Math.sin(a)*560*s;const f=1500/(1500-z);return{x:(-280+560*s*Math.cos(a))*f,f,y:Y=>-330+(Y+330)*f};}
export function cageLockPos({x=0,y=0,scale=1,open=0}){const g=gateAt(.93,open);return{x:x+g.x*scale,y:y+g.y(-160)*scale};}
// Origin = floor centre. Extra options: swing (radians, sign), jolt (px, vertical shake of the front).
export function drawCage(c,{x=0,y=0,scale=1,open=0,rust=0,layer='back',sign=true,swing=null,jolt=0,t=0}={}){c.save();c.translate(x,y);c.scale(scale,scale);const I=iron(rust),D={b:mix(I.b,'#140f22',.5),s:mix(I.s,'#0b0716',.5),l:mix(I.l,'#2a2440',.6)};
  if(layer==='back'){
    fillP(c,q=>q.ellipse(0,30,420,66,0,0,TAU),'#05030c88');
    // floor slab and ceiling
    cel(c,poly([[BK.L,BK.B],[BK.R,BK.B],[FR.R,FR.B],[FR.L,FR.B]]),mix(I.b,'#1a142a',.45),{lw:4,shade:poly([[-60,BK.B],[BK.R,BK.B],[FR.R,FR.B],[60,FR.B]]),shadeCol:'#120d20'});
    for(let i=1;i<6;i++)ink(c,[[lerp(BK.L,BK.R,i/6),BK.B],[lerp(FR.L,FR.R,i/6),FR.B]],3,INK,.05,.05);
    cel(c,poly([[FR.L,FR.T],[FR.R,FR.T],[BK.R,BK.T],[BK.L,BK.T]]),'#151022',{lw:4});
    for(let i=1;i<8;i++){const q=lerp(BK.L,BK.R,i/8);bar(c,q,BK.T,q,BK.B,13,13,D,2.5,rust,i);}
    bar(c,BK.L,-340,BK.R,-340,14,14,D,2.5,rust,20);
    for(const s of [0,1]){for(let i=1;i<4;i++){const k=i/4,q=s?lerp(BK.R,FR.R,k):lerp(BK.L,FR.L,k);bar(c,q,lerp(BK.T,FR.T,k),q,lerp(BK.B,FR.B,k),12+k*6,12+k*6,D,3,rust,i+s*9);}
      bar(c,s?BK.R:BK.L,-340,s?FR.R:FR.L,-340,13,18,D,3);}
    for(const q of [BK.L,BK.R])bar(c,q,BK.T,q,BK.B,24,24,D,3.5,rust,q);
    bar(c,BK.L-10,BK.T,BK.R+10,BK.T,26,26,D,3.5);bar(c,BK.L-10,BK.B,BK.R+10,BK.B,22,22,D,3.5);
  }else{c.translate(0,jolt);
    // fixed frame
    bar(c,FR.R,FR.T,FR.R,FR.B,42,42,I,5,rust,70);bar(c,FR.L,FR.T,FR.L,FR.B,42,42,I,5,rust,71);
    bar(c,FR.L-34,FR.B+8,FR.R+34,FR.B+8,42,42,I,5,rust,72);
    bar(c,FR.L-34,FR.T,FR.R+34,FR.T,52,52,I,5.5,rust,73);bar(c,FR.L-14,FR.T-36,FR.R+14,FR.T-36,22,22,I,4.5,rust,74);
    for(let i=0;i<9;i++)bolt(c,lerp(FR.L,FR.R,i/8),FR.T,8,i);for(const q of [FR.L,FR.R]){bolt(c,q,FR.B+8,9);bolt(c,q,-150,7);bolt(c,q,-560,7);}
    // crown ring
    c.lineWidth=26;c.strokeStyle=INK;c.beginPath();c.arc(0,FR.T-72,34,0,TAU);c.stroke();c.lineWidth=17;c.strokeStyle=I.b;c.stroke();c.lineWidth=4;c.strokeStyle=I.l;c.beginPath();c.arc(-2,FR.T-74,38,2.6,4.8);c.stroke();
    // gate
    const T=-650,B=8;const n=7;const bars=[...Array(n+2).keys()];const cz=Math.cos(clamp(open)*1.95)<0;
    const rail=(Y,w)=>{const a=gateAt(0,open),b=gateAt(1,open);bar(c,a.x,a.y(Y),b.x,b.y(Y),w*a.f,w*b.f,I,4.5,rust,Y);};
    rail(-160,34);
    for(const i of bars){const s=i/(n+1),g=gateAt(s,open),e=i===0||i===n+1;const fw=(e?32:21)*g.f*(.62+.38*Math.abs(Math.cos(clamp(open)*1.95)));bar(c,g.x,g.y(T),g.x,g.y(B),fw,fw,I,4.5,rust,i*5+30);}
    rail(T,32);rail(B,32);
    for(const Y of [-560,-120]){cel(c,box(-312,Y-34,46,68,6),I.b,{lw:4.5,shade:poly([[-286,Y-34],[-260,Y-34],[-260,Y+34],[-286,Y+34]]),shadeCol:I.s});bolt(c,-290,Y-18,6);bolt(c,-290,Y+18,6);}
    const g=gateAt(.93,open),w=Math.max(.24,Math.abs(Math.cos(clamp(open)*1.95)));c.save();c.translate(g.x,g.y(-160));c.scale(g.f*w*(cz?-1:1),g.f);lockBody(c,.3,open>.02?1:0,rust);c.restore();
    if(sign){const a=swing??(.035*Math.sin(t*2.3));c.save();c.translate(0,FR.T+14);c.rotate(a);const y0=74;for(const s of [-1,1])for(let i=0;i<5;i++){c.beginPath();c.ellipse(s*112,8+i*15,i%2?3.5:7,10,0,0,TAU);c.lineWidth=7;c.strokeStyle=INK;c.stroke();c.lineWidth=3.5;c.strokeStyle='#a5a1ba';c.stroke();}
      cel(c,box(-158,y0,316,124,10),mix('#ead9ad','#b98a58',rust*.7),{lw:6,shade:poly([[158,y0],[158,y0+124],[-158,y0+124],[-158,y0+106],[132,y0+100],[140,y0]]),shadeCol:mix('#b08a5c','#7a4a34',rust)});
      c.strokeStyle='#a3182c';c.lineWidth=4;c.beginPath();box(-146,y0+11,292,102,8)(c);c.stroke();c.textAlign='center';c.textBaseline='middle';c.fillStyle=mix('#a3182c','#702030',rust);c.font='36px Dela, sans-serif';c.fillText('TIME-OUT',0,y0+41);c.fillStyle=INK;c.font='40px Dela, sans-serif';c.fillText('反省中',0,y0+86);bolt(c,-134,y0+22,5);bolt(c,134,y0+22,5);
      if(rust>.2)for(let i=0;i<5;i++)ink(c,[[-130+i*62,y0+4],[-128+i*62,y0+30+rnd(i)*50]],8*rust,'#8a4a2c99',.1,.8);
      c.restore();}
  }c.restore();}
function lockBody(c,s,open,rust=0){c.save();c.scale(s,s);const I=iron(rust);
  const up=-46*ease(open);
  // shackle bolt that slides out to the right
  c.save();c.translate(-open*88,0);cel(c,box(120,-62,190,124,14),'#8d8aa6',{lw:14,shade:q=>q.rect(110,6,220,80),shadeCol:'#3d3856',light:q=>q.rect(130,-44,170,14),lightCol:'#dcd9ee'});c.restore();
  fillP(c,box(-172,-168,360,380,34),'#05030c99');
  plate(c,-190,-190,380,380,{b:36,bev:24,base:I.b,shade:I.s,lite:I.l,lw:14});
  for(const [a,b] of [[-146,-146],[146,-146],[-146,146],[146,146]])bolt(c,a,b,17,a+b*.3);
  cel(c,q=>q.arc(0,0,122,0,TAU),'#b98d3c',{lw:12,shade:q=>{q.arc(0,0,122,-.5,2.3);q.arc(-20,-24,122,2.0,-.2,true);},shadeCol:'#6a4524',light:q=>{q.arc(0,0,112,3.3,4.6);q.arc(0,0,98,4.6,3.3,true);},lightCol:'#fbe3a0'});
  c.save();c.rotate(open*Math.PI/2);cel(c,q=>q.arc(0,0,76,0,TAU),'#8a6530',{lw:9});cel(c,box(-28,-104,56,208,22),'#d9b25c',{lw:11,shade:q=>q.rect(4,-110,40,220),shadeCol:'#7d5428',light:q=>q.rect(-19,-84,9,120),lightCol:'#fff0bc'});cel(c,q=>{q.arc(0,-10,13,.6,Math.PI-.6,true);q.lineTo(-13,34);q.lineTo(13,34);q.closePath();},'#120b1c',{lw:3});c.restore();c.restore();}
// Close-up of the square lock. Origin = centre, body about 380 px at scale 1. open: 0..1 turns the brass key-plate 90 degrees and draws back the bolt.
export function drawLock(c,{x=0,y=0,scale=1,open=0,rust=0,t=0}={}){c.save();c.translate(x,y);lockBody(c,scale,open,rust);c.save();c.scale(scale,scale);scratch(c,-150,120,280,50,6,9);c.restore();c.restore();}

// ---- console ---- Origin = bottom centre of the desk. About 1500 wide; desk top edge at y -330, screen from -1010 to -370.
// layer: 'back' = wall and main screen, 'front' = the desk with buttons, undefined = both.
export function drawConsole(c,{x=0,y=0,scale=1,t=0,mood='red',layer}={}){const red=mood==='red';c.save();c.translate(x,y);c.scale(scale,scale);
  if(layer!=='front'){
    const sx=-560,sy=-1000,sw=1120,sh=600;
    fillP(c,q=>q.rect(-1100,-1300,2200,1300),red?'#170a1c':'#4a3350');
    for(let i=-7;i<7;i++){fillP(c,box(i*160+4,-1300,152,1300),red?(i%2?'#1f0e24':'#1a0c20'):(i%2?'#5a3e58':'#523852'));fillP(c,box(i*160+4,-1300,10,1300),red?'#4a1430':'#8a5a62');}
    for(let i=0;i<5;i++)for(const s of [-1,1])cable(c,[[s*(620+i*26),-1300],[s*(640+i*22),-900],[s*(610+i*30),-560],[s*(660+i*20),-300]],15,i%2?(red?'#3a1428':'#6e4650'):(red?'#241430':'#4a3448'),red?'#a03048':'#d09a78');
    fillP(c,box(sx-30,sy-24,sw+84,sh+84,40),'#07040faa');
    plate(c,sx-44,sy-44,sw+88,sh+88,{b:44,bev:22,base:red?'#3c3049':'#7a6072',shade:red?'#1b1028':'#4a3550',lite:red?'#b8445a':'#f0bd8c',lw:7});
    for(let i=0;i<10;i++){bolt(c,sx+i*sw/9,sy-24,8,i);bolt(c,sx+i*sw/9,sy+sh+24,8,i);}
    c.save();c.beginPath();box(sx,sy,sw,sh,30)(c);c.clip();
    if(red){const g=c.createLinearGradient(0,sy,0,sy+sh);g.addColorStop(0,'#3a0414');g.addColorStop(1,'#8a0c20');c.fillStyle=g;c.fillRect(sx,sy,sw,sh);
      const fl=Math.floor(t*6)%2;c.strokeStyle='#ff5a3a44';c.lineWidth=2;for(let i=0;i<=16;i++){c.beginPath();c.moveTo(sx+i*70,sy);c.lineTo(sx+i*70,sy+sh);c.moveTo(sx,sy+i*50);c.lineTo(sx+sw,sy+i*50);c.stroke();}
      for(const r of [70,130,190,245]){c.beginPath();c.arc(-300,sy+240,r*.72,0,TAU);c.strokeStyle='#ff8a4a';c.lineWidth=r===245?6:3;c.stroke();}
      const a=t*3;c.fillStyle='#ff6a3a66';c.beginPath();c.moveTo(-300,sy+240);c.arc(-300,sy+240,176,a-.7,a);c.closePath();c.fill();for(let i=0;i<5;i++){c.fillStyle='#ffd070';c.fillRect(-300+Math.cos(i*2.3)*(40+i*24)-6,sy+240+Math.sin(i*2.3)*(40+i*24)-6,12,12);}
      const tri=poly([[260,sy+70],[430,sy+355],[90,sy+355]]);c.beginPath();tri(c);c.lineJoin='round';c.lineWidth=22;c.strokeStyle=fl?'#ffc23a':'#ff5a2a';c.stroke();c.fillStyle=fl?'#ffc23a':'#ff5a2a';c.fillRect(247,sy+165,26,105);c.fillRect(247,sy+290,26,26);
      stripes(c,sx,sy+sh-190,sw,20,{a:'#ff9a2a',b:'#5a0818'});c.textAlign='center';c.textBaseline='middle';c.font='108px Dela, sans-serif';c.fillStyle=fl?'#ffe0b0':'#ff6a4a';c.fillText('警報',-60,sy+sh-92);c.font='66px Dela, sans-serif';c.fillText('FEAR',270,sy+sh-92);
      c.beginPath();for(let i=0;i<=70;i++){const q=sx+i*16,v=Math.sin(i*.9-t*22)*(12+34*Math.abs(noise(i*.3+t*5,4)));i?c.lineTo(q,sy+45+v*.7):c.moveTo(q,sy+45+v*.7);}c.strokeStyle='#ffb060';c.lineWidth=4;c.stroke();
    }else{const g=c.createLinearGradient(0,sy,0,sy+sh);g.addColorStop(0,'#6f62a8');g.addColorStop(.4,'#d987a0');g.addColorStop(.72,'#ffbe86');g.addColorStop(1,'#ffe3a8');c.fillStyle=g;c.fillRect(sx,sy,sw,sh);
      bloom(c,180,sy+430,300,'#ffe6a0',.9);fillP(c,q=>q.arc(180,sy+430,58,0,TAU),'#fff6d8');
      const cloud=(cx,cy,s,a,b,seed)=>{const sh=(ox,oy,m)=>q=>{for(let i=0;i<13;i++){const k=i/12,h=Math.sin(k*Math.PI),rr=(26+62*h*(.55+.6*rnd(seed+i)))*s*m,px=cx+(k-.5)*560*s+ox,py=cy-h*70*s*rnd(seed+i+20)+oy;q.moveTo(px+rr,py);q.arc(px,py,rr,0,TAU);}};c.save();c.beginPath();c.rect(sx,sy,sw,cy+24*s-sy);c.clip();fillP(c,sh(0,0,1),a);c.beginPath();sh(0,0,1)(c);c.clip();fillP(c,sh(14*s,34*s,.93),b);c.restore();};const m=t*7;cloud(-330+m,sy+330,1,'#ffe9cf','#c98aa8',3);cloud(400+m*.7,sy+240,.8,'#ffdcc4','#b57fae',9);cloud(-60+m*1.2,sy+520,1.35,'#fff0d4','#dc9a9c',21);cloud(470+m*1.3,sy+560,1.2,'#ffe6c4','#d08e9a',33);cloud(-380+m*.5,sy+130,.45,'#f0b8c4','#a47ab4',44);
      for(let i=0;i<3;i++){const q=20+i*60+t*9,z=sy+170+i*18;ink(c,[[q-17,z-7],[q-5,z-9],[q,z],[q+7,z-9],[q+19,z-5]],4,'#6a4568');}}
    c.fillStyle='#1d123026';for(let i=0;i<sh;i+=6)c.fillRect(sx,sy+i,sw,2);
    c.fillStyle='#ffffff18';c.beginPath();poly([[sx,sy],[sx+300,sy],[sx+60,sy+sh],[sx,sy+sh]])(c);c.fill();c.restore();
    c.lineWidth=7;c.strokeStyle=INK;c.beginPath();box(sx,sy,sw,sh,30)(c);c.stroke();bloom(c,0,sy+sh*.6,820,red?'#ff2030':'#ffb070',red?.3+.1*Math.sin(t*9):.3);
    // side monitors
    for(const s of [-1,1])for(let i=0;i<2;i++){const mx=s*760-75,my=-860+i*190;plate(c,mx-14,my-14,178,148,{b:14,bev:9,base:red?'#3c3049':'#7a6072',shade:red?'#1b1028':'#4a3550'});fillP(c,box(mx,my,150,120,10),red?'#4a0a1c':'#3a5a70');c.beginPath();for(let j=0;j<=20;j++){const v=Math.sin(j*.8+t*8+i*3+s)*26*Math.sin(j*.157);j?c.lineTo(mx+j*7.4,my+60+v):c.moveTo(mx,my+60);}c.strokeStyle=red?'#ff8a4a':'#a8f0d8';c.lineWidth=4;c.stroke();}
  }
  if(layer!=='back'){const M={base:red?'#40364f':'#85687a',sh:red?'#1c132b':'#4c3752',li:red?'#c04a5c':'#ffcf98',top:red?'#2a2038':'#604a60'};
    // curved desk: arc edges, higher at the sides
    const Y=(q,b)=>b-70*Math.pow(q/760,2);const arc=(b,k=1,n=16)=>[...Array(n+1).keys()].map(i=>{const q=lerp(-780,780,i/n);return[q*k,Y(q,b)];});const band=(a,b,ka=1,kb=1)=>q=>{const p=arc(a,ka),r=arc(b,kb).reverse();q.moveTo(...p[0]);p.concat(r).forEach(v=>q.lineTo(...v));q.closePath();};
    // upper instrument riser
    cel(c,band(-330,-236,.97,.98),M.base,{lw:6,shade:band(-262,-230,.97,.98),shadeCol:M.sh,light:band(-326,-317,.97,.98),lightCol:M.li});
    cel(c,band(-236,-78,.98,1.08),M.top,{lw:6,light:band(-233,-226,.98,.98),lightCol:M.li+'88'});
    cel(c,band(-78,-44,1.08,1.08),M.base,{lw:6,light:band(-76,-68,1.08,1.08),lightCol:M.li});
    cel(c,band(-44,90,1.08,1.0),M.sh,{lw:6,shade:band(-44,-10,1.08,1.08),shadeCol:'#0d0818'});
    // riser gauges and lamps
    for(let i=0;i<13;i++){const q=-690+i*115,y=Y(q,-286);if(i%3===1){cel(c,box(q-36,y-28,72,46,6),red?'#5a0f20':'#2f5668',{lw:4});for(let j=0;j<6;j++){const h=6+26*Math.abs(noise(t*4+j,i));c.fillStyle=red?'#ff9a4a':'#a8f0d0';c.fillRect(q-29+j*10,y+12-h,7,h);}}
      else if(i%3===0){cel(c,k=>k.arc(q,y-6,25,0,TAU),'#efe4cc',{lw:4,shade:k=>k.arc(q+4,y+6,25,0,Math.PI),shadeCol:'#b9a69a'});const a=-2.4+(red?1.6+.6*noise(t*8,i):.6+.15*noise(t,i));ink(c,[[q,y-4],[q+Math.cos(a)*20,y-6+Math.sin(a)*20]],4,'#a3182c');}
      else for(let j=0;j<4;j++){const on=red?((Math.floor(t*8)+i+j)%3===0):true;c.fillStyle=on?(red?'#ff4a34':['#ffd86a','#8ff0c0','#ff9ab0','#9ad8ff'][j]):'#4a1a2a';c.beginPath();c.arc(q-27+j*18,y-4,6.5,0,TAU);c.fill();if(on)bloom(c,q-27+j*18,y-4,20,c.fillStyle,.6);}}
    // button rows with little bevels and bloom
    const cols=red?['#ff3a2e','#ffb030','#ff6a3a','#7a2030']:['#ffd35a','#ff8a6a','#7fe0c0','#f7a0c0','#8fc6ff'];
    for(let r=0;r<3;r++)for(let i=0;i<30;i++){if(i%6===5)continue;const q=(-690+i*47.6)*(.985+r*.035),b=-212+r*46,y=Y(q,b);const k=Math.floor(rnd(i*3.7+r*11)*cols.length),on=red?((Math.floor(t*6+rnd(i+r*9)*6))%3>0):rnd(Math.floor(t*1.5+rnd(i+r)*5)+i*5+r*31)>.25;const w=33+r*2,h=25+r*2,col=on?cols[k]:mix(cols[k],red?'#200c1c':'#4a3550',.68);
      fillP(c,box(q-w/2-2,y-2,w+4,h+8,6),'#120a1e');cel(c,box(q-w/2,y-3,w,h,5),col,{lw:2.5,shade:g=>g.rect(q-w/2,y+h-11,w,12),shadeCol:mix(col,'#3a0f34',.5),light:g=>g.rect(q-w/2+5,y+1,w*.5,4),lightCol:'#fff9'});if(on)bloom(c,q,y+8,38,cols[k],.42);}
    for(const q of [-560,-275,10,296,580]){const y=Y(q,-168);for(let j=0;j<2;j++){const z=y+j*40;fillP(c,box(q-7,z-26,14,34,5),'#0c0716');const k=(noise(t*(red?3:.6),q+j)+1)*9;cel(c,box(q-15,z-22+k,30,13,4),'#d8d2e2',{lw:3,shade:g=>g.rect(q-15,z-15+k,30,8),shadeCol:'#7d7792'});}}
    stripes(c,-250,-30,500,24,red?{}:{a:'#e0b060',b:'#5a4058'});for(let i=0;i<7;i++){const q=-720+i*240;ink(c,[[q,Y(q,-40)],[q*.98,70]],4,INK);}
  }c.restore();}

// A small spirit's 3-finger mitten gripping a horizontal bar, seen from its owner's side. Origin = middle of the bar under the hand; about 250 wide at scale 1; bar about 78 thick.
// arm = [dx,dy] where the arm goes out of the picture; squeeze 0..1; flip mirrors.
export function drawFist(c,{x=0,y=0,scale=1,rot=0,flip=false,arm=[-150,520],squeeze=0,rim='#ff5a48',rimA=.9,lw=8,front=false}={}){c.save();c.translate(x,y);c.rotate(rot);c.scale(scale*(flip?-1:1),scale);const F='#CDBFE8',D='#9A86C4',q=squeeze*10,[ax,ay]=arm;
  // arm
  const el=[ax*.45-20,ay*.48];const armP=k=>{curve(k,[[-86,60],[-104,130],[el[0]-88,el[1]+30],[ax-150,ay]]);k.lineTo(ax+110,ay+20);k.lineTo(el[0]+118,el[1]+30);k.quadraticCurveTo(96,150,84,60);k.closePath();};
  cel(c,armP,F,{lw,shade:k=>{k.moveTo(100,30);k.quadraticCurveTo(30,150,el[0]+48,el[1]+30);k.lineTo(ax+20,ay+30);k.lineTo(ax+300,ay);k.lineTo(240,60);k.closePath();},shadeCol:D,light:k=>{curve(k,[[-86,60],[-104,130],[el[0]-88,el[1]+30],[ax-150,ay]]);k.lineTo(ax-126,ay);curve(k,[[ax-126,ay],[el[0]-68,el[1]+36],[-86,136],[-70,70]]);},lightCol:rim+Math.round(rimA*255).toString(16).padStart(2,'0')});
  const RA=rim+Math.round(rimA*255).toString(16).padStart(2,'0');
  // three fat fingers folded over the bar, outer one lowest
  const fin=(cx,top,w,tilt,lit)=>{c.save();c.translate(cx,0);c.rotate(tilt);const T=top+q;cel(c,k=>{k.moveTo(-w,60);k.bezierCurveTo(-w*1.12,10,-w*1.1,T+30,-w*.86,T+18);k.bezierCurveTo(-w*.5,T-12,w*.5,T-12,w*.86,T+18);k.bezierCurveTo(w*1.1,T+30,w*1.12,10,w,60);k.closePath();},F,{lw,shade:k=>{k.moveTo(w*.45,T-20);k.bezierCurveTo(w*.75,T+40,w*.5,0,w*.1,60);k.lineTo(w*1.4,60);k.lineTo(w*1.4,T-20);k.closePath();},shadeCol:D,light:k=>{k.moveTo(-w*1.2,T+70);k.bezierCurveTo(-w*1.2,T-10,-w*.4,T-20,w*.5,T-6);k.bezierCurveTo(-w*.2,T+2,-w*.72,T+16,-w*.84,T+70);k.closePath();},lightCol:lit?RA:RA.slice(0,7)+'88'});c.restore();};
  fin(74,-84,39,.12,0);fin(-74,-78,40,-.12,1);fin(0,-98,42,0,0);
  // back of the hand, overlapping the fingers without an upper outline
  const P0=[-113,6],pal=k=>{k.moveTo(...P0);k.bezierCurveTo(-126,56,-116,104,-84,124);k.bezierCurveTo(-46,142,44,142,80,122);k.bezierCurveTo(112,100,122,52,111,2);k.bezierCurveTo(98,-22,60,-20,40,-4);k.bezierCurveTo(28,-26,-26,-26,-40,-4);k.bezierCurveTo(-60,-22,-100,-20,P0[0],P0[1]);k.closePath();};
  cel(c,pal,F,{lw:0,shade:k=>{k.moveTo(130,-30);k.bezierCurveTo(84,-6,96,60,40,86);k.bezierCurveTo(-10,106,-70,98,-130,70);k.lineTo(-130,170);k.lineTo(150,170);k.closePath();},shadeCol:D,light:k=>{k.moveTo(-140,-10);k.lineTo(-98,-10);k.bezierCurveTo(-108,40,-104,80,-88,112);k.lineTo(-140,120);k.closePath();},lightCol:RA});
  ink(c,[[-113,4],[-121,50],[-108,102],[-80,127]],lw*1.15,INK,.05,.3);ink(c,[[111,2],[118,46],[106,96],[78,124]],lw*1.1,INK,.05,.3);
  ink(c,[[-39,-14],[-37,14],[-28,40]],lw,INK,.02,.7);ink(c,[[39,-14],[36,14],[26,40]],lw,INK,.02,.7);
  for(const [a,b] of [[-76,-2],[0,-6],[72,-2]])ink(c,[[a-17,b+7],[a,b],[a+17,b+8]],lw*.55,'#6b5698',.4,.4);
  // wrist: soft fur zigzag
  for(const [a,b,d] of [[-62,132,14],[-34,140,16],[2,142,15],[38,137,14]])ink(c,[[a-13,b-6],[a,b+d],[a+13,b-5]],lw*.65,'#4a3a78',.5,.2,.2);
  // thumb tucked under the bar, on the inner side
  cel(c,k=>{k.moveTo(70,104);k.bezierCurveTo(66,70,94,28,130,20);k.bezierCurveTo(168,14,180,52,160,78);k.bezierCurveTo(142,102,112,112,96,124);},F,{lw:lw*.95,shade:k=>{k.moveTo(80,120);k.bezierCurveTo(110,96,140,84,176,34);k.lineTo(200,120);k.closePath();},shadeCol:D});
  if(squeeze>.4){ink(c,[[-24,44],[-2,36],[22,44]],lw*.55,'#6b5698');ink(c,[[-30,62],[-4,55],[20,63]],lw*.45,'#6b5698');}
  c.restore();}
// ---- small helpers used by the prop shots ----
export function focusLines(c,{cx=720,cy=540,inner=380,count=90,color='#fff',seed=1,alpha=1,w=16}={}){c.save();c.globalAlpha*=alpha;c.fillStyle=color;for(let i=0;i<count;i++){const a=(i+rnd(seed+i*1.7)*.9)/count*TAU,r=inner*(1+rnd(seed*3+i)*.7),q=w*(.3+rnd(seed*5+i));const x=Math.cos(a),y=Math.sin(a);c.beginPath();c.moveTo(cx+x*r,cy+y*r*.8);c.lineTo(cx+x*1500-y*q*2,cy+y*1500+x*q*2);c.lineTo(cx+x*1500+y*q*2,cy+y*1500-x*q*2);c.fill();}c.restore();}
export function sparks(c,{x,y,age,seed=1,n=26,spread=TAU,dir=0,power=900,life=.55}={}){if(age<0||age>life)return;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=dir+(rnd(seed+i*2.3)-.5)*spread,v=power*(.35+rnd(seed+i*5.1)),L=life*(.4+.6*rnd(seed+i*9.7));if(age>L)continue;const P=s=>[x+Math.cos(a)*v*s*(1-s*.6),y+Math.sin(a)*v*s*(1-s*.6)+900*s*s];const k=1-age/L;ink(c,[P(Math.max(0,age-.05)),P(Math.max(.004,age-.02)),P(age+.004)],4+8*k,i%3?'#ffc24a':'#fff4d0',.8,.1);}bloom(c,x,y,260,'#ffb040',Math.max(0,1-age*4));c.restore();}
export function star(c,x,y,r,{rot=0,color='#fff',alpha=1}={}){if(r<=1||alpha<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha*=alpha;c.globalCompositeOperation='lighter';bloom(c,0,0,r*.9,'#bfe0ff',.8);c.fillStyle=color;for(const [k,l,w] of [[0,r,.05],[TAU/4,r,.05],[TAU/8,r*.42,.05],[-TAU/8,r*.42,.05]]){c.save();c.rotate(k);c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-r*w,l,0);c.quadraticCurveTo(0,r*w,-l,0);c.fill();c.restore();}c.restore();}
// Turns the picture that is already on the canvas into a two-tone negative: the classic one-frame impact drawing.
export function inkNegative(c,tint='#ffffff'){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='saturation';c.fillStyle='#808080';c.fillRect(0,0,1440,1080);c.globalCompositeOperation='color-dodge';c.fillStyle='#9a9a9a';c.fillRect(0,0,1440,1080);c.globalCompositeOperation='difference';c.fillStyle='#fff';c.fillRect(0,0,1440,1080);c.globalCompositeOperation='multiply';c.fillStyle=tint;c.fillRect(0,0,1440,1080);c.restore();}
// Three fat fingertips wrapped round a vertical bar, seen from outside the cage.
export function drawGrip(c,{x=0,y=0,scale=1,flip=false,lw=5,rim='#a9d4ff'}={}){c.save();c.translate(x,y);c.scale(flip?-scale:scale,scale);for(const [i,w] of [[2,29],[1,33],[0,31]]){const Y=(i-1)*23;c.save();c.translate(i===1?2:0,Y);c.rotate((i-1)*.09);cel(c,k=>{k.moveTo(-24,-12);k.bezierCurveTo(0,-17,w-4,-17,w,-3);k.bezierCurveTo(w+2,11,w-12,14,-24,12);k.closePath();},'#CDBFE8',{lw,shade:k=>{k.moveTo(-30,4);k.bezierCurveTo(0,8,w-10,8,w+8,-8);k.lineTo(w+8,20);k.lineTo(-30,20);k.closePath();},shadeCol:'#9A86C4',light:k=>k.rect(-14,-11,w*.8,4),lightCol:rim});c.restore();}c.restore();}
// Dark stone cell used until the painted background arrives.
export function cellSet(c,{light='#7fa6d8',t=0}={}){c.save();const g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#0b0a1c');g.addColorStop(.75,'#262347');g.addColorStop(.76,'#1a1734');g.addColorStop(1,'#0c0a1a');c.fillStyle=g;c.fillRect(0,0,1440,1080);for(let r=0;r<9;r++)for(let i=0;i<9;i++){const w=190,x=i*w-(r%2)*95,y=r*91;c.fillStyle=mix('#1b1936','#2f2c56',rnd(i+r*13)*.6);c.fillRect(x+3,y+3,w-6,85);}c.globalCompositeOperation='lighter';c.globalAlpha=.16;c.fillStyle=light;c.beginPath();poly([[120,0],[420,0],[1080,1000],[380,1000]])(c);c.fill();c.restore();}
