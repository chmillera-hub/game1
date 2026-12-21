// s13: Fear lifts its head; a pale light grows on the wet face.
const PAINTED=false;      // true once the painted close-up is good enough
import {W,H,lerp,ease,onN,noise,curve} from '../lib.js';import {plate} from '../plate.js';import {dust,glow,rays,vignette} from '../fx.js';import {at,tear,wind,seg} from './s12.js';
import {paint,strands,profile,room} from './s18_figs.js';import {img,clamp} from '../lib.js';import {fog,ash} from './void_parts.js';
// staged version: Fear in profile, lifting the head out of the dark into a pale light from above
function staged(c,u,k){const l=ease(seg(u,.1,1.2)),g=ease(seg(u,.3,1.45)),t=onN(u,2),m=ease(seg(u,.75,1.35)),z=1.02+.06*k;
 c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2,-H/2+lerp(-10,20,l));
 if(!plate(c,'hall',{zoom:1.7,y:-.12,x:-.15,amb:.10,sat:.25,relief:3,tint:'#4a5660',tintAmt:.5,blur:9,lights:[{x:.12,y:.0,z:.5,r:.6,color:'#a9b9c4',i:.2+1.1*g}]}))room(c,{lx:.1,ly:.1,r:.8,floor:1,col:[86,98,108]});
 rays(c,{x:60,y:-260,angle:1.05,spread:.55,color:'#aebcc6',alpha:.30*g,t:u,count:7});
 const rot=lerp(-.50,.30,l)+.006*noise(t*2,4),f=profile({x:lerp(690,760,l),y:lerp(560,500,l),s:760,rot,mouth:m*1.1}),T=f.T,L=a=>a.map(T);const br=5*Math.sin(u*3);
 const sk=mixc([30,33,38],[86,88,90],g);
 paint(c,[{p:[[520,1200],[560,1010+br],[700,900+br],[930,850+br],[1180,880+br],[1420,960+br],[1600,1200]],col:'#17181b'},
  {p:f.p,col:sk,k:.33},
  {draw(q){q.fillStyle='#6b5a26';q.beginPath();const S=[[620,900],[760,850],[930,800],[1080,790],[1120,860],[1050,960],[860,1010],[680,1010],[600,960]].map(([a,b])=>[a,b+br]);curve(q,S,true);q.fill();q.lineWidth=14;q.filter='blur(4px)';q.strokeStyle='rgba(20,15,6,.6)';for(const d of [0,45,88]){q.beginPath();curve(q,[[640,930+d*.8],[800,890+d],[960,845+d],[1090,830+d*.8]].map(([a,b])=>[a,b+br]));q.stroke();}}},
  {draw(q){const R=(a)=>a.map(([x,y,dx,dy])=>{const p=T([x,y]);const co=Math.cos(rot*.6),si=Math.sin(rot*.6);return [p[0],p[1],dx*co-dy*si,dx*si+dy*co];});
   const C=['#8b8f92','#5a5e62','#2b2d31','#a7aaaa','#6f7377'];q.fillStyle='#45484c';q.beginPath();curve(q,L([[-.17,-.45],[-.13,-.3],[-.02,-.2],[.06,-.05],[.12,.1],[.2,.2],[.34,.24],[.45,.1],[.46,-.18],[.32,-.46],[.1,-.6],[-.08,-.57]]),true);q.fill();
   for(let j=0;j<7;j++){const ro=[.10,.19,.27,.35,.41,.455,.48][j],Z=[];for(let i=0;i<=14;i++){const th=lerp(-2.62,lerp(.5,.75,j/6),i/14),x=.06+Math.cos(th)*ro*.93,y=-.12+Math.sin(th)*ro*1.02;Z.push([x,y,lerp(-.42,.5,i/14)+(i<5?-.15:0),.85]);}strands(q,R(Z),{n:46+j*13,len:150+j*12,t,w:.13+.02*j,seed:3+j*7,lw:15,cols:C});}
   strands(q,R([[-.1,-.55,-.8,.25],[.06,-.6,-.1,.5],[.24,-.55,.7,.35],[.4,-.35,.7,.6]]),{n:60,len:130,t,w:.3,seed:91,lw:12,cols:C});strands(q,R([[-.19,-.44,-.30,.8],[-.10,-.52,-.2,.9]]),{n:26,len:190,t,w:.2,seed:66,lw:11,cols:C});}}],
 {seed:7,tex:.6,folds:[[L([[-.20,-.02],[-.15,.12],[-.19,.26]]),26,.28],[L([[-.10,.02],[-.06,.18],[-.1,.33],[-.2,.41]]),60,.30],[L([[-.30,-.13],[-.23,-.145],[-.14,-.105]]),15,.55],[L([[-.31,-.03],[-.24,.025],[-.16,.005]]),22,.42],[L([[-.375,.15],[-.33,.13],[-.34,.105]]),7,.8],[L([[-.365,.257],[-.32,.262],[-.27,.275]]),6+5*m,.9],[L([[-.30,.17],[-.27,.22],[-.265,.28]]),7,.3],[L([[-.02,.45],[.08,.62],[.12,.9]]),40,.5],[L([[-.05,.5],[-.02,.66],[0,.85]]),14,.4]],
  lights:[{dx:-3.2,dy:-2.4,col:'#cfd9dd',a:.25+.75*g}],
  after(q){const G1=T([-.42,-.1]),G2=T([.22,.12]),gr=q.createLinearGradient(...G1,...G2);gr.addColorStop(0,'rgba(6,7,10,0)');gr.addColorStop(.45,'rgba(6,7,10,.5)');gr.addColorStop(1,'rgba(6,7,10,.9)');q.save();q.globalCompositeOperation='source-atop';q.fillStyle=gr;q.fillRect(0,0,W,H);q.restore();const o=.35+.65*ease(seg(u,.5,1)),E=L([[-.308,-.052],[-.285,-.052-.024*o],[-.235,-.048-.021*o],[-.185,-.036]]),B=L([[-.302,-.045],[-.27,-.026],[-.225,-.022],[-.185,-.036]]);q.save();q.beginPath();curve(q,E);B.slice().reverse().forEach(p=>q.lineTo(...p));q.closePath();q.fillStyle=mixc([34,35,38],[86,87,87],g);q.fill();q.clip();const I=T([-.285,-.052]);q.fillStyle='#0d0e11';q.beginPath();q.ellipse(I[0]+4,I[1]-2,14,23,rot,0,7);q.fill();q.fillStyle=`rgba(240,246,248,${.9*g})`;q.beginPath();q.ellipse(I[0]-3,I[1]-10,2.4,3.6,0,0,7);q.fill();q.restore();
   q.lineCap='round';q.strokeStyle='#08090b';q.lineWidth=8;q.beginPath();curve(q,E);q.stroke();q.lineWidth=2.5;q.globalAlpha=.7;q.beginPath();curve(q,B);q.stroke();q.globalAlpha=.55;q.lineWidth=4;q.beginPath();curve(q,L([[-.312,-.082],[-.28,-.082-.022*o],[-.225,-.075-.02*o],[-.165,-.045]]));q.stroke();q.globalAlpha=.3;q.lineWidth=3;q.beginPath();curve(q,L([[-.29,-.012],[-.25,.012],[-.2,.0],[-.17,-.02]]));q.stroke();q.globalAlpha=1;}});
 tear(c,L([[-.262,-.022],[-.245,.04],[-.232,.11],[-.225,.19],[-.2,.28],[-.175,.35]]),.35+.65*ease(seg(u,0,1.6)),{w:5.5,alpha:.3+.5*g});tear(c,L([[-.295,-.03],[-.292,.03],[-.285,.09]]),1,{w:4,alpha:.15+.25*g});
 fog(c,{y:1000,h:460,t:u,speed:24,color:'#30363b',alpha:.5});ash(c,{t:u,n:46,alpha:.35*g+.1,color:'#c3ccd2'});vignette(c,.85);c.restore();}
const mixc=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t))).join(',')})`;
export default {id:'s13',draw(c,u,k,d){if(!PAINTED)return staged(c,u,k);
 const l=ease(seg(u,.1,1.15)),g=ease(seg(u,.35,1.5)),t2=onN(u,2),m=ease(seg(u,.8,1.4));
 const cam={zoom:1.18+.04*k,x:.004*noise(u*.6,2),y:lerp(.06,-.03,l),rot:lerp(.05,-.01,l)};
 plate(c,'s13_up',{...cam,amb:lerp(.2,.5,g),relief:5,sat:.75,con:1.15,lift:-.02,lights:[{x:.45,y:-.1,z:.5,r:.8,color:'#c9d3d6',i:lerp(.15,1.35,g)}],
  zones:[{x:.5,y:.45,rx:.5,ry:.6,dy:lerp(.035,0,l),r:lerp(.05,0,l)+.004*noise(t2*2,4)},{x:.5,y:.68,rx:.09,ry:.07,dy:.010*m},...wind([[.35,.2,.2,.2],[.6,.2,.2,.2]],u,.004)]});
 rays(c,{x:W*.45,y:-260,spread:.7,color:'#aebcc2',alpha:.16*g,t:u,count:6});dust(c,{t:u,count:40,color:'#c5ccd0',alpha:.3*g,seed:13});vignette(c,.7);
}};
