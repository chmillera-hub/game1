// s12: the giant black hand settles on Fear's shoulder; the shaking stops; painted freeze frame. Also holds small helpers used by s13, s16-s19.
import {W,H,clamp,lerp,ease,easeOut,onN,rnd,noise,layer,curve} from '../lib.js';import {plate} from '../plate.js';import {dust,glow,paper,vignette,rgba} from '../fx.js';import {drawVoidHand,drawGalaxyField} from '../void.js';
export const seg=(u,a,b)=>clamp((u-a)/(b-a));
// frame position (px) of a picture point, for a flat plate() camera (no parallax), so overlays stay glued to the painting
export const at=(x,y,o={})=>{const z=o.zoom??1.06,r=o.rot||0,asp=W/H;let a=(x-.5-(o.x||0))*z*asp,b=(y-.5-(o.y||0))*z;const X=a*Math.cos(r)-b*Math.sin(r),Y=a*Math.sin(r)+b*Math.cos(r);return [(X/asp+.5)*W,(Y+.5)*H];};
// the void's hand: near-black, a heavy torn sleeve over the wrist, charcoal texture instead of clean cel lines
function sleeveShape(o){if(o.cloth){const L=o.sleeve;return [[-L,-150],[-L*.6,-128],[-L*.25,-92],[-20,-78],[0,-60],[-6,-20],[4,20],[-8,58],[-24,76],[-L*.3,104],[-L*.6,140],[-L,170]];}const L=o.sleeve??1200,sh=o.sh??1,P=[],n=44;for(let i=0;i<=n;i++){const f=i/n,y=lerp(-150,165,f);P.push([26+34*Math.sin(f*3.1)-(i%2?20+rnd(i*3.3)*60:rnd(i*2.2)*18)+7*noise((o.t||0)*1.3+i*.4,4),y]);}return [[-L,-400],[-L*.5,-265],[-150,-190],...P,[-170,235],[-L*.5,360],[-L,520]].map(([a,b])=>[a,b*sh]);}
let char=null;export function charcoal(){if(char)return char;char=document.createElement('canvas');char.width=W;char.height=H;const g=char.getContext('2d');for(let i=0;i<5200;i++){const x=rnd(i*1.1)*W,y=rnd(i*2.3)*H,l=lerp(10,90,rnd(i*3.7)),a=1.35+1.1*noise(x*.003+y*.002,2);g.strokeStyle=rnd(i*5.1)>.4?`rgba(150,152,156,${.02+.05*rnd(i*7.7)})`:`rgba(0,0,0,${.06+.2*rnd(i*8.3)})`;g.lineWidth=lerp(.7,3,rnd(i*9.1)**2);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}return char;}
export function hand(c,o,{filter='saturate(.2) brightness(.6) contrast(1.15)',alpha=1,shadow=0}={}){const [q0,g0]=layer('b3hand0');drawVoidHand(g0,{...o,sleeve:0});const [q,g]=layer('b3hand');g.filter=filter+' blur(1.1px)';g.drawImage(q0,0,0);g.filter='none';
 const rim=o.rim||{color:'#9fb0bd',amount:.5},S=sleeveShape(o);const put=()=>{g.translate(o.x,o.y);g.rotate(o.rot||0);g.scale((o.flip?-1:1)*o.scale,o.scale);};
 g.save();put();g.beginPath();S.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.shadowColor='#000';g.shadowBlur=o.cloth?0:40;g.fillStyle=o.cloth||'#060608';g.fill();g.shadowBlur=0;g.clip();
 if(o.galaxy>0){g.save();g.globalAlpha=.55*o.galaxy;g.filter='saturate(.4) brightness(.6)';drawGalaxyField(g,-1200,-420,1300,960,{t:o.t||0,amount:.75,seed:11});g.restore();}
 for(let i=0;i<16;i++){const y=lerp(-150,190,rnd(i*3.1+1)),w=lerp(6,34,rnd(i*4.3)),lg=g.createLinearGradient(60,0,-900,0);lg.addColorStop(0,i%3?'rgba(0,0,0,.75)':'rgba(120,128,136,.07)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.beginPath();g.moveTo(50,y);g.quadraticCurveTo(-300,y*1.25-w,-1000,y*1.9);g.quadraticCurveTo(-300,y*1.25+w,50,y+4);g.fill();}
 g.restore();
 g.save();put();g.globalAlpha=.55*rim.amount;g.strokeStyle=rim.color;g.lineWidth=3;g.lineJoin='round';g.filter='blur(1px)';g.beginPath();S.slice(0,3).forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.stroke();g.restore();
 g.globalCompositeOperation='source-atop';g.globalAlpha=.8;g.drawImage(charcoal(),0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 c.save();c.globalAlpha*=alpha;if(shadow){const [q2,g2]=layer('b3sh',W/4,H/4);g2.filter='blur(8px) brightness(0)';g2.drawImage(q,0,0,W/4,H/4);c.save();c.globalAlpha*=shadow;c.drawImage(q2,-14,34,W,H);c.restore();}c.drawImage(q,0,0);c.restore();}
// a thin wet line that crawls along pts (px) up to k, with a bead at its head
export function tear(c,pts,k,{w=5,alpha=1,color='#e8eef0',dark='#1a1c22'}={}){if(k<=0)return;const S=[];for(let i=0;i<pts.length-1;i++)for(let j=0;j<12;j++){const t=j/12,g=n=>pts[clamp(n,0,pts.length-1)],a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);S.push([0,1].map(q=>.5*(2*b[q]+(d[q]-a[q])*t+(2*a[q]-5*b[q]+4*d[q]-e[q])*t*t+(3*b[q]-a[q]-3*d[q]+e[q])*t*t*t)));}S.push(pts.at(-1));
 const n=Math.max(2,Math.round(S.length*clamp(k))),P=S.slice(0,n);const ln=(dx,ww,col,a)=>{c.lineCap='butt';for(let i=1;i<P.length;i++){const f=i/P.length;c.globalAlpha=alpha*a*(.3+.7*f);c.lineWidth=ww*(.5+.5*f);c.strokeStyle=col;c.beginPath();c.moveTo(P[i-1][0]+dx,P[i-1][1]);c.lineTo(P[i][0]+dx,P[i][1]);c.stroke();}};
 c.save();ln(w*.35,w*1.2,dark,.35);ln(0,w*.8,'#aab4b8',.4);ln(-w*.3,w*.32,color,.95);const [x,y]=P.at(-1);c.globalAlpha=alpha*.55;c.fillStyle='#aeb8bc';c.beginPath();c.ellipse(x,y,w*.75,w*1.25,0,0,7);c.fill();c.globalAlpha=alpha;c.fillStyle='#fff';c.beginPath();c.ellipse(x-w*.25,y+w*.3,w*.22,w*.5,0,0,7);c.fill();c.restore();}
// wind: overlapping zones over the hair, held on 2s
export const wind=(L,t,a=.006,sp=1.6)=>L.map(([x,y,rx,ry],i)=>{const q=onN(t,2)*sp+i*.63;return {x,y,rx,ry,dx:a*(noise(q,i+3)+.5*Math.sin(q*2.3+i)),dy:a*.6*noise(q*1.2,i+31),r:a*4*noise(q*.9,i+61)};});
export function wash(c,col,a,op='multiply'){c.save();c.globalCompositeOperation=op;c.globalAlpha=a;c.fillStyle=col;c.fillRect(0,0,W,H);c.restore();}

import {paint,strands,room} from './s18_figs.js';import {img} from '../lib.js';import {fog,ash} from './void_parts.js';
export function shadeFloor(c,y,a=.92){const g=c.createLinearGradient(0,y*H,0,H);g.addColorStop(0,'rgba(5,5,7,0)');g.addColorStop(.45,`rgba(5,5,7,${a})`);g.addColorStop(1,`rgba(4,4,6,${a})`);c.fillStyle=g;c.fillRect(-100,y*H,W+200,H);}
// staged version: Fear curled up on the floor, arms over the head, only the edges lit
function crouch(c,u,{dx=0,dy=0,sink=0,hr=0,zoom=1,amt=1}){const q=onN(u,2);c.save();c.translate(W/2,H*.55);c.scale(zoom,zoom);c.translate(-W/2,-H*.55);if(!plate(c,'hall',{zoom:1.35,y:.10,x:.10,amb:.12,sat:.3,con:1.1,relief:3,tint:'#4a5660',tintAmt:.5,blur:3,lights:[{x:.5,y:.2,z:.5,r:.6,color:'#8fa3b2',i:1.25}]}))room(c,{lx:.36,ly:.3,r:.62,floor:.8,col:[86,98,108]});shadeFloor(c,.70);fog(c,{y:760,h:600,t:u,speed:20,color:'#59626a',alpha:.35});
 c.save();c.filter='blur(18px)';c.fillStyle='rgba(0,0,0,.85)';c.beginPath();c.ellipse(800,925,430,38,0,0,7);c.fill();c.restore();
 const M=(p,a=1)=>p.map(([x,y])=>[x+dx*a+(y<800?dx*.4:0),y+(dy+sink*(900-y)/500)*a]);const HX=[-14,10];
 const head=M([[455,560],[490,480],[570,440],[655,462],[700,540],[690,640],[640,715],[560,735],[490,700],[455,630]]).map(([x,y])=>[x+hr*20,y]);
 paint(c,[{p:M([[1150,925],[1165,820],[1130,680],[1050,545],[930,445],[800,405],[700,432],[640,520],[620,660],[600,800],[590,925]]),col:'#1b1d20'},
  {p:M([[520,930],[505,850],[560,775],[700,750],[900,790],[1090,850],[1120,930]],.4),col:'#141518',edge:3},
  {p:head,col:'#4b4e52',k:.5},
  {draw(g){const R=[];for(let i=0;i<=10;i++){const a=-2.95+i*.33;R.push([575+dx*1.4+Math.cos(a)*112,580+dy+sink*.6+Math.sin(a)*122,Math.cos(a)*.35-.35,.55+.4*Math.abs(Math.sin(a*.7))]);}strands(g,R,{n:120,len:150,t:q,w:.12,seed:3,lw:12,cols:['#8d9194','#5f6367','#2a2c30','#a9acac']});strands(g,R.slice(0,6),{n:50,len:190,t:q,w:.15,seed:8,lw:9,cols:['#777b7f','#3a3d41','#b5b7b6']});
   g.fillStyle='#584a1f';g.beginPath();curve(g,M([[640,700],[700,610],[745,520],[790,560],[760,660],[690,760]]),true);g.fill();g.strokeStyle='#2a230f';g.lineWidth=6;g.beginPath();curve(g,M([[665,705],[725,620],[762,545]]));g.stroke();}},
  {p:M([[745,455],[850,470],[870,560],[760,700],[600,830],[500,868],[440,835],[455,775],[560,700],[660,590]]),col:'#202226',edge:4},
  {p:M([[440,840],[425,770],[470,640],[545,520],[590,470],[640,500],[625,570],[560,690],[520,800],[490,860]]),col:'#24272b',edge:4},
  {p:M([[552,520],[575,470],[610,430],[650,405],[668,415],[655,440],[690,425],[702,440],[680,462],[706,458],[712,476],[684,490],[700,494],[698,510],[660,525],[610,545]]),col:'#434447',edge:2,k:.4},{draw(g){strands(g,M([[560,470],[600,440],[640,440]]).map(([x,y])=>[x,y+18,-.45,.9]),{n:26,len:110,t:q,w:.14,seed:21,lw:9,cols:['#7f8386','#4a4d51','#26282c']});}}],
 {seed:4,folds:[[M([[840,470],[960,560],[1050,700],[1080,860]]),16,.8],[M([[900,520],[960,680],[960,820]]),12,.7],[M([[760,600],[840,720],[900,800]]),10,.7],[M([[980,520],[1060,640],[1110,800]]),9,.6,'#3a3e43'],[M([[840,440],[930,520],[1000,640]]),7,.5,'#454a50'],[M([[730,560],[640,690],[530,790]]),9,.7],[M([[800,520],[720,650],[600,770]]),6,.5,'#444950'],[M([[500,800],[530,700],[590,590]]),8,.6],[M([[620,450],[640,500]]),3,.8],[M([[655,440],[665,490]]),3,.8],[M([[1060,900],[900,850],[700,830]]),10,.7]],
  lights:[{dx:-2.6,dy:-3.6,col:'#a9b8c2',a:.85*amt}]});c.restore();}

const PAINTED=false;const SH={x:.60,y:.52};                                   // the shoulder in the picture
export default {id:'s12',draw(c,u,k,d){
 const frz=u>=2,v=frz?2+(u-2)*.0:u,t2=onN(v,2),land=1.3,q=seg(v,.25,land),dn=easeOut(q)*.85+ease(q)*.15,set=seg(v,land,1.95);
 const tr=v<land?1+.5*q:0,sh=Math.floor(v*24+1e-6),J=a=>(rnd(sh*1.7+a)-.5)*tr;
 const br=ease(set)*.02,z=1.1+.05*u/d+(frz?.05*ease((u-2)/1):0);
 const cam={zoom:z,x:.005*noise(u*.5,1),y:.01*ease(k)};
 const paintP=o=>plate(c,'s12_crouch',{...cam,relief:4,sat:.72,con:1.18,lift:-.02,...o,zones:[{x:.5,y:.5,rx:.42,ry:.5,dx:J(1)*.010,dy:J(2)*.008+br},{x:.5,y:.38,rx:.24,ry:.26,dx:J(5)*.009,dy:J(6)*.007+br*.5,r:J(7)*.03}]});
 const staged=!PAINTED;if(staged)crouch(c,v,{dx:J(1)*15,dy:J(2)*11,sink:28*ease(set),hr:J(7),zoom:z-.06,amt:lerp(1,.55,dn)});else paintP({amb:lerp(.62,.4,dn),lights:[{x:.12,y:-.05,z:.5,r:.7,color:'#93a7b8',i:1.25}]});
 let [sx,sy]=at(SH.x,SH.y+br,cam);if(staged){sx=W/2+(850-W/2)*(z-.06);sy=H*.55+(440+20*ease(set)-H*.55)*(z-.06);}const up=(1-dn)*-820;
 hand(c,{x:sx+170+(1-dn)*160,y:sy+-322+up+br*300,scale:.98*z/1.1,rot:2.0-.16*(1-dn),pose:'reach',curl:lerp(-.45,.2,ease(seg(v,1.0,1.55))),rim:{color:'#b4c4d0',side:-1,amount:.95},t:v,sleeve:1200},{shadow:.7*dn});
 dust(c,{t:u,count:34,color:'#a9b2b8',alpha:.22,seed:12});vignette(c,.75);
 if(frz){const f=ease((u-2)/.25);wash(c,'#8a7f70',.35*f,'color');wash(c,'#cfc3ae',.30*f,'soft-light');paper(c,{alpha:.95*f,seed:onN(u,6)*4%2<1?1:2});vignette(c,.5*f);const fl=1-seg(u,2,2.17);if(fl>0)wash(c,'#d8d2c4',.5*fl,'screen');}
}};
