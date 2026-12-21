// Helpers for shots s08 to s11: picture-to-screen mapping, thin wet tears, iron bars, drifting smoke, dark shapes.
import {W,H,clamp,lerp,ease,rnd,noise,ink,layer,curve} from '../lib.js';
// Where a point of the picture (0..1) lands on the screen for the same options that were given to plate(). d = its depth.
export function scr(o,px,py,d=.6){const z=o.zoom??1.06,a=W/H,f=d-(o.focus??.5),r=o.rot||0;
  let x=px+(o.px||0)*f-(o.x||0)-.5,y=py+(o.py||0)*f-(o.y||0)-.5;
  for(const q of o.zones||[]){const l=Math.hypot((px-q.x)/q.rx,(py-q.y)/(q.ry||q.rx));if(l<1){let w=1-l*l*(3-2*l);w=w*w*(3-2*w);x+=(q.dx||0)*w;y+=(q.dy||0)*w;}}
  x*=z*a;y*=z;return [(( Math.cos(r)*x-Math.sin(r)*y)/a+.5)*W,(Math.sin(r)*x+Math.cos(r)*y+.5)*H];}
// Wet track down the skin: k 0..1 is how far it has run. pts are screen points.
export function tear(c,pts,k,{w=5,a=.8,t=0,seed=1,light='#ffd9cc'}={}){if(k<=0)return;const S=[];for(let i=0;i<pts.length-1;i++)for(let j=0;j<8;j++)S.push([0,1].map(q=>lerp(pts[i][q],pts[i+1][q],j/8)));S.push(pts[pts.length-1]);
  const n=Math.max(3,Math.ceil(S.length*clamp(k))),P=S.slice(0,n).map(([x,y],i)=>[x+noise(i*.7,seed)*w*.35,y]);
  c.save();c.globalAlpha*=a*.42;ink(c,P,w*1.7,'#0c0a10',.3,.06);c.globalAlpha=a*.55;c.globalCompositeOperation='screen';ink(c,P.map(([x,y])=>[x-w*.32,y]),w*.62,light,.35,.05);
  const e=P[P.length-1],b=((t*1.7+seed*.37)%1);const m=P[Math.floor(b*(P.length-1))];c.globalAlpha=a*.9;c.fillStyle=light;for(const [q,s] of [[e,1],[m,.6]]){c.beginPath();c.ellipse(q[0]-w*.15,q[1]-w*.4,w*.34*s,w*.95*s,0,0,7);c.fill();}c.restore();}
// Corroded steel: many-octave noise, dark metal with rust breaking through. Made once. st = vertical stretch of the grain.
const TX={};export function metal(name='iron',{st=2.2,rust=.5,base=[38,40,44],seed=1}={}){if(TX[name])return TX[name];const w=512,h=512,q=document.createElement('canvas');q.width=w;q.height=h;const c=q.getContext('2d'),D=c.createImageData(w,h),G={};
  const val=(x,y,n,s)=>{const g=G[n]||(G[n]=Array.from({length:n*n},(_,i)=>rnd(i*1.37+n*7.1+s)));const X=x*n,Y=y*n,a=Math.floor(X),b=Math.floor(Y),u=ease(X-a),v=ease(Y-b),f=(i,j)=>g[((j%n+n)%n)*n+((i%n+n)%n)];return lerp(lerp(f(a,b),f(a+1,b),u),lerp(f(a,b+1),f(a+1,b+1),u),v);};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x/w,Y=y/h;let n=0,A=.5;for(const k of [4,9,18,37,75,150]){n+=A*val(X,Y,k,seed);A*=.56;}n/=1.1;const f=rnd(x*1.13+y*517.7+seed),m=val(X,Y,7,seed+3)*.6+val(X,Y,40,seed+3)*.4;const r=clamp((n+m-1.02+rust*.32)*5),pit=n<.36?.45:1,l=(.62+n*.75+(f-.5)*.28)*pit;const R=[92,50,28];const i=(y*w+x)*4;for(let k=0;k<3;k++)D.data[i+k]=lerp(base[k],R[k]*(.55+.8*m),r*.85)*l;D.data[i+3]=255;}
  c.putImageData(D,0,0);return TX[name]=q;}
export function steel(c,x,y,w,h,name='iron',o={},sc=1){const p=c.createPattern(metal(name,o),'repeat');p.setTransform(new DOMMatrix([sc,0,0,sc*(o.st||1.6),x*1.7,y]));c.fillStyle=p;c.fillRect(x,y,w,h);}
// One old iron bar, x = centre: corroded, round, cold edge on one side.
export function bar(c,x,w,{y0=-60,y1=H+60,edge='#9fb0c0',edgeA=.5,red=0,seed=1}={}){c.save();c.translate(0,seed*137%400);y0-=400;steel(c,x-w/2,y0,w,y1-y0,'iron',{st:1.6},.8);c.globalCompositeOperation='multiply';let g=c.createLinearGradient(x-w/2,0,x+w/2,0);[[0,'#050506'],[.22,'#8d95a0'],[.4,'#6a6c70'],[.7,'#1c1b1c'],[1,'#030303']].forEach(q=>g.addColorStop(...q));c.fillStyle=g;c.fillRect(x-w/2-1,y0,w+2,y1-y0);
  c.globalCompositeOperation='screen';g=c.createLinearGradient(x-w*.42,0,x-w*.12,0);g.addColorStop(0,'#0000');g.addColorStop(.4,edge);g.addColorStop(1,'#0000');c.globalAlpha=edgeA*.42;c.fillStyle=g;c.fillRect(x-w*.42,y0,w*.3,y1-y0);if(red>0){g=c.createLinearGradient(x+w*.2,0,x+w*.5,0);g.addColorStop(0,'#0000');g.addColorStop(1,'#a3200f');c.globalAlpha=red;c.fillStyle=g;c.fillRect(x+w*.2,y0,w*.3,y1-y0);}c.restore();}
// Heavy gate: bars plus two flat cross rails.
export function gate(c,{x=0,y=0,n=6,w=62,gap=262,edgeA=.5,red=0,rails=[60,1010],seed=1}={}){c.save();c.translate(x,y);for(let i=0;i<n;i++)bar(c,65+i*gap,w,{edgeA:edgeA*(.6+.4*rnd(i+seed)),red,seed:seed+i,y0:-1300,y1:H+80});
  for(const r of rails){c.fillStyle='#000b';c.fillRect(-900,r+40,3300,26);steel(c,-900,r-46,3300,92,'iron',{st:1.6},.8);const g=c.createLinearGradient(0,r-46,0,r+46);g.addColorStop(0,'#c3ccd6');g.addColorStop(.09,'#5c6066');g.addColorStop(.6,'#2a2a2c');g.addColorStop(1,'#050505');c.save();c.globalCompositeOperation='multiply';c.fillStyle=g;c.fillRect(-900,r-46,3300,92);c.restore();
    for(let i=0;i<n;i++){const X=65+i*gap,k=c.createRadialGradient(X-6,r-8,1,X,r,19);k.addColorStop(0,'#6d7278');k.addColorStop(.5,'#26272a');k.addColorStop(1,'#050506');c.fillStyle='#000a';c.beginPath();c.arc(X+3,r+5,22,0,7);c.fill();c.fillStyle=k;c.beginPath();c.arc(X,r,18,0,7);c.fill();}}c.restore();}
// Old rim lock, seen close: steel case, worn collar, a turn-piece and the bolt. Centre at 0,0, case about 660 wide. open 0..1.
export function oldLock(c,open){const box=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);};const fillM=(x,y,w,h,n,o,s=1)=>{c.save();c.clip();steel(c,x,y,w,h,n,o,s);c.restore();};
  const lin=(x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(q=>g.addColorStop(...q));return g;};const rad=(x,y,r0,r1,st)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach(q=>g.addColorStop(...q));return g;};
  const O={st:1,rust:.25,base:[92,96,102],seed:5},I={st:1,rust:.62,base:[60,62,66],seed:9},B={st:1,rust:.1,base:[104,88,60],seed:13};
  // keeper on the frame, then the bolt
  c.save();c.filter='blur(16px)';c.fillStyle='#000c';c.fillRect(-300,-300,680,690);c.fillRect(395,-150,190,320);c.restore();
  c.save();c.translate(-150*open,0);box(250,-74,330,148,10);fillM(250,-74,330,148,'steel',O,.7);c.globalCompositeOperation='multiply';c.fillStyle=lin(0,-74,0,74,[[0,'#fff'],[.12,'#d9e2ea'],[.35,'#8e959c'],[.75,'#34363a'],[1,'#0b0b0c']]);c.fill();c.restore();
  box(420,-150,170,300,8);fillM(420,-150,170,300,'case',I);c.save();c.globalCompositeOperation='multiply';c.fillStyle=lin(420,-150,590,150,[[0,'#8d949c'],[.5,'#4a4a4c'],[1,'#121112']]);c.fill();c.restore();c.fillStyle='#000';c.globalAlpha=.8;c.fillRect(420,-84,9,168);c.globalAlpha=1;
  box(-330,-330,660,660,16);fillM(-330,-330,660,660,'case',I,1.3);c.save();c.globalCompositeOperation='multiply';c.fillStyle=lin(-330,-330,330,330,[[0,'#dfe6ee'],[.35,'#99999a'],[1,'#2a2523']]);c.fill();c.restore();
  // worn edges and long scratches
  c.save();c.clip();c.lineWidth=7;c.strokeStyle=lin(-330,-330,330,330,[[0,'#aab5bf'],[.4,'#4c4c4d'],[.6,'#0c0b0b'],[1,'#000']]);c.globalAlpha=.8;c.stroke();for(let i=0;i<46;i++){const a=rnd(i)*6.3,r=160+rnd(i*2.2)*190,x=Math.cos(a)*r,y=Math.sin(a)*r,l=20+120*rnd(i*3.1),b=a+1.57+(rnd(i*4)-.5);c.globalAlpha=.1+.25*rnd(i*5.5);c.strokeStyle=i%3?'#c0c6ca':'#050404';c.lineWidth=.8+1.4*rnd(i*6);c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(b)*l,y+Math.sin(b)*l);c.stroke();}
  for(let i=0;i<7;i++){const x=-280+rnd(i*9)*560,g=lin(0,-60,0,330,[[0,'#3a1c0c00'],[.3,'#2c150a'],[1,'#1a0d0600']]);c.globalAlpha=.55;c.fillStyle=g;c.fillRect(x,-60,5+16*rnd(i*4),390);}c.restore();
  for(const [x,y] of [[-268,-268],[268,-268],[-268,268],[268,268]]){c.fillStyle='#000b';c.beginPath();c.arc(x+5,y+7,33,0,7);c.fill();c.fillStyle=rad(x-9,y-11,2,32,[[0,'#8b9095'],[.45,'#494744'],[.85,'#201c1a'],[1,'#080707']]);c.beginPath();c.arc(x,y,29,0,7);c.fill();c.save();c.translate(x,y);c.rotate(x*.01+y*.004);c.fillStyle='#050404';c.fillRect(-25,-4,50,8);c.fillStyle='#8a8f9366';c.fillRect(-25,4,50,2);c.restore();}
  // collar: brass worn to brown
  c.save();c.filter='blur(12px)';c.fillStyle='#000c';c.beginPath();c.arc(12,20,212,0,7);c.fill();c.restore();c.beginPath();c.arc(0,0,206,0,7);fillM(-206,-206,412,412,'brass',B);c.save();c.globalCompositeOperation='multiply';c.fillStyle=lin(-150,-170,150,170,[[0,'#fff4dd'],[.4,'#8b8074'],[1,'#1a1512']]);c.fill();c.beginPath();c.arc(0,0,168,0,7);c.fillStyle=lin(-120,-130,120,130,[[0,'#1c1714'],[.6,'#7a7065'],[1,'#d9cbb2']]);c.fill();c.restore();
  c.beginPath();c.arc(0,0,154,0,7);fillM(-154,-154,308,308,'case',I,.8);c.save();c.globalCompositeOperation='multiply';c.fillStyle=rad(-50,-60,10,170,[[0,'#8b8b8c'],[1,'#1b1918']]);c.fill();c.restore();
  // the turn-piece throws a shadow, then turns
  const turn=k=>{c.rotate(open*Math.PI/2);c.beginPath();c.moveTo(-34,-150);c.quadraticCurveTo(0,-172,34,-150);c.lineTo(46,-30);c.lineTo(46,30);c.lineTo(34,150);c.quadraticCurveTo(0,172,-34,150);c.lineTo(-46,30);c.lineTo(-46,-30);c.closePath();};
  c.save();c.translate(16,24);turn();c.filter='blur(9px)';c.fillStyle='#000d';c.fill();c.restore();
  c.save();turn();fillM(-60,-180,120,360,'steel',O,.8);const a=-open*Math.PI/2,lx=Math.cos(a)*-.6+Math.sin(a)*.8,ly=Math.sin(a)*-.6-Math.cos(a)*.8;c.globalCompositeOperation='multiply';c.fillStyle=lin(lx*52,ly*150,-lx*52,-ly*150,[[0,'#ffffff'],[.3,'#a6a9ac'],[.52,'#8e8c8b'],[1,'#3e3b3b']]);c.fill();c.globalCompositeOperation='source-over';c.save();c.clip();c.lineWidth=5;c.strokeStyle=lin(lx*52,ly*150,-lx*52,-ly*150,[[0,'#d3dce2'],[.4,'#53555766'],[1,'#000']]);c.stroke();c.restore();
  c.fillStyle='#010101';c.beginPath();c.arc(0,-10,15,0,7);c.moveTo(-8,0);c.lineTo(-13,46);c.lineTo(13,46);c.lineTo(8,0);c.fill();c.restore();}
// Slow dirty smoke.
export function smoke(c,{t=0,y=800,h=420,n=16,col='120,128,140',a=.12,seed=1,v=26}={}){c.save();for(let i=0;i<n;i++){const x=((rnd(i+seed)*2000+t*v*(.5+rnd(i*3))*(i%2?1:.7))%2000)-280,Y=y+(rnd(i*2.7+seed)-.5)*h+18*noise(t*.4,i),r=150+rnd(i*4.1)*270;const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.save();c.translate(x,Y);c.scale(1.7,.62);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore();}c.restore();}
// Solid shape from points, optional blur.
export function shape(c,p,col='#020203',blur=0,a=1){c.save();c.globalAlpha*=a;if(blur)c.filter=`blur(${blur}px)`;c.beginPath();curve(c,p,true);c.fillStyle=col;c.fill();c.restore();}
// Multiply a linear shade over the frame.
export function shade(c,x0,y0,x1,y1,stops){c.save();c.globalCompositeOperation='multiply';const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach(([k,q])=>g.addColorStop(k,q));c.fillStyle=g;c.fillRect(0,0,W,H);c.restore();}
let LN=null;export function loud(id,film){if(!LN){LN={};try{const q=new XMLHttpRequest();q.open('GET','/audio/lines.json',false);q.send();for(const l of JSON.parse(q.responseText))LN[l.id]=l;}catch(e){console.log('lines',e.message);}}const l=LN[id];if(!l)return 0;const f=(film-l.start)*l.fps,i=Math.floor(f);const g=j=>l.loudness[j]??0;return f<0?0:lerp(g(i),g(i+1),f-i);}
const P=(c,p,col)=>{c.beginPath();curve(c,p,true,.9);c.fillStyle=col;c.fill();};
// Fear, small, on its knees, face raised
export function kneel(c,t,b,v,X=398,Y=896,S=.86){const q=t,s=noise(q*15,2)*1.6,br=Math.sin(q*5)*1.5;c.save();c.translate(X,Y);c.scale(S,Math.abs(S));
  c.save();c.filter='blur(9px)';c.fillStyle='#000c';c.beginPath();c.ellipse(-34,4,150,15,0,0,7);c.fill();c.restore();
  // shin and foot, thigh, coat
  P(c,[[-120,2],[-138,-14],[-104,-26],[-20,-30],[50,-24],[62,-4],[40,4]],'#08090b');
  P(c,[[-92+s*.3,-6],[-96,-70],[-84+s,-130+br],[-58+s,-176+br],[-18+s,-192+br],[22+s,-176+br],[40+s,-128+br],[44,-66],[58,-22],[40,0],[-40,4]],'#0d0f11');
  ink(c,[[-54+s,-170+br],[-74,-110],[-72,-50],[-82,-6]],7,'#050607');ink(c,[[-20+s,-150+br],[-34,-90],[-22,-20]],6,'#060708');ink(c,[[34+s,-156+br],[42,-100],[42,-60]],4,'#59646d',.4,.4);
  // arms hang, open hands
  P(c,[[2+s,-168+br],[22+s,-160+br],[34+s,-108],[42+s,-62],[36+s,-40],[22+s,-44],[14,-100],[-2,-140]],'#1a1d21');P(c,[[24+s,-46],[37+s,-44],[42+s,-28],[36+s,-12],[28+s,-14],[23+s,-30]],'#5d5753');
  // scarf
  P(c,[[-40+s,-196+br],[-14+s,-206+br],[20+s,-196+br],[26+s,-180+br],[4+s,-170+br],[-30+s,-172+br]],'#57430f');P(c,[[-34+s,-186+br],[-52,-160],[-74+noise(q*2,4)*10,-122],[-88+noise(q*2,5)*13,-86],[-70+noise(q*2,5)*13,-92],[-50,-126],[-24+s,-172+br]],'#3f300d');ink(c,[[-32+s,-190+br],[0+s,-186+br],[24+s,-186+br]],3,'#2a1f0a');
  // head thrown back, facing the giant: an adult head, small on the shoulders, mostly in its own shadow
  c.translate(s-1,-200+br);c.rotate(-.42+.2*b+.014*noise(q*13,7));c.scale(.78,.8);P(c,[[-16,8],[-18,-30],[-6,-60],[14,-66],[25,-56],[27,-44],[36,-29],[27,-25],[29,-17],[25,-4+3*v],[13,5+5*v],[4,-2],[8,14]],'#6f6b68');P(c,[[-18,10],[-24,-34],[-6,-56],[8,-44],[9,-20],[6,0],[8,14]],'#26262a');P(c,[[12,-46],[24,-47],[25,-38],[14,-36]],'#2a2524');
  c.fillStyle='#0b0808';c.beginPath();c.ellipse(24,-11+1.5*v,5,1.4+4.5*v,.2,0,7);c.fill();
  P(c,[[-26,6],[-36,-22],[-32,-54],[-10,-74],[14,-73],[25,-60],[14,-54],[6,-44],[0,-28],[-4,-6],[-14,14]],'#5d6163');
  for(let i=0;i<34;i++){const f=i/33,a=-2.9+f*2.5,X=-6+Math.cos(a)*(24+5*rnd(i)),Y=-42+Math.sin(a)*(29+4*rnd(i*2)),len=18+30*rnd(i*3.3),w=noise(q*2.6,i*.6)*7;strand(c,[[X,Y],[X-len*.35-3,Y+len*.35],[X-len*.6+w,Y+len*(.8+.4*rnd(i*4))+w*.3]],5+5*rnd(i*5),['#8d9293','#4a4e51','#a9acab','#6a6f71','#33363a'][i%5]);}
  for(let i=0;i<7;i++)ink(c,[[4+i*3,-68+i],[15+i*2.4,-58+i],[17+i*2+noise(q*2.6,i+40)*3,-44+4*rnd(i)]],3.4,i%2?'#989d9d':'#5a5f61',.1,.7);c.restore();}
let WL=null;export function wall(){if(WL)return WL;const q=WL=document.createElement('canvas');q.width=W;q.height=H;const c=q.getContext('2d');const p=c.createPattern(metal('conc',{rust:-3,base:[84,90,95],seed:33}),'repeat');p.setTransform(new DOMMatrix([2.2,0,0,2.6,0,0]));c.fillStyle=p;c.fillRect(0,0,W,H);c.globalCompositeOperation='multiply';
  let g=c.createLinearGradient(0,0,0,H);[[0,'#262b30'],[.45,'#6d767d'],[.79,'#3d444a'],[.8,'#0d0f11'],[.83,'#4b5359'],[1,'#121416']].forEach(s=>g.addColorStop(...s));c.fillStyle=g;c.fillRect(0,0,W,H);
  for(const [x,w] of [[40,120],[330,90],[600,70],[1380,140]]){g=c.createLinearGradient(x-w,0,x+w,0);[[0,'#fff'],[.25,'#1a1d20'],[.6,'#33383c'],[.78,'#4d555b'],[.8,'#fff'],[1,'#fff']].forEach(s=>g.addColorStop(...s));c.fillStyle=g;c.fillRect(x-w,0,w*2,H*.8);}
  c.globalCompositeOperation='source-over';for(let i=0;i<40;i++){const x=rnd(i)*W,l=120+rnd(i*2)*520;g=c.createLinearGradient(0,0,0,l);g.addColorStop(0,'#05060766');g.addColorStop(1,'#05060700');c.fillStyle=g;c.fillRect(x,0,2+14*rnd(i*5),l);}return q;}
// Lock of hair: wide at the root, needle-sharp at the tip. p = root, two controls, tip.
export function strand(c,p,w,col){const [a,b,d,e]=p.length>3?p:[p[0],p[1],p[1],p[2]];const l=Math.hypot(e[0]-a[0],e[1]-a[1])||1,nx=-(e[1]-a[1])/l*w/2,ny=(e[0]-a[0])/l*w/2;c.fillStyle=col;c.beginPath();c.moveTo(a[0]+nx*.5,a[1]+ny*.5);c.bezierCurveTo(b[0]+nx*1.3,b[1]+ny*1.3,d[0]+nx,d[1]+ny,e[0],e[1]);c.bezierCurveTo(d[0]-nx*.6,d[1]-ny*.6,b[0]-nx*1.3,b[1]-ny*1.3,a[0]-nx*.5,a[1]-ny*.5);c.fill();}
