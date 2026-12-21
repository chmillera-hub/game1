// "So I put my fear into a cage." The gate slams between us and Fear; then the fists close round the bars and it cries.
import {W,H,clamp,lerp,ease,easeIn,easeOut,onN,noise,layer} from '../../lib.js';import {dust,glow} from '../../fx.js';
import {shake,kick,smear,negative,steel,smoke,iris,flood,shade} from '../grit_a.js';import {pool,grit,room} from '../light_a.js';import {gate} from '../s08_11_kit.js';import {hand} from '../hands_a.js';
import {fearFace,track,brim} from './fear_kit.js';
const HIT=1.65;let GC=null;
const gateC=()=>{if(!GC){GC=document.createElement('canvas');GC.width=W+1200;GC.height=H+240;const g=GC.getContext('2d');g.translate(600,120);g.save();g.translate(-725,0);gate(g,{x:0,y:0,n:8,w:76,gap:380,edgeA:1,rails:[70,1050],seed:3});g.restore();g.globalCompositeOperation='source-atop';g.fillStyle='rgba(70,50,42,.12)';g.fillRect(-600,-120,W+1200,H+240);}return GC;};
export default {id:'s08',draw(c,u,k,d){
 const t2=onN(u,2),fr=Math.round(u*24),hf=Math.ceil(HIT*24),ia=fr-hf,hit=ia>=0,a=u-hf/24,kk=kick(u,hf/24,{len:.5,wob:36}),grip=hit?easeOut((t2-HIT-.2)/.2):0,near=hit?ease((t2-HIT-.15)/.35):0;
 const sob=near*Math.max(0,Math.sin((t2-HIT)*11)),gx=hit?18*kk:lerp(-1900,0,easeIn((u-.95)/(HIT-.95))),[sx,sy]=shake(u,hit?6:3,6);
 const flinch=hit?Math.exp(-a*5):0,wide=ease((t2-.8)/.4)*(hit?0:1),mouth=hit?.16*flinch+.24*near+.2*sob:.06+.12*wide,sq=hit?clamp(flinch*1.4-.3+(sob>.3?1.3:0)):0;
 const xf=g=>{g.translate(W/2+sx,H/2+sy);const z=lerp(.86,.92,ease(u/HIT))+.10*near-.04*flinch;g.scale(z,z);g.rotate(-.02+.03*sob-.03*near);g.translate(-745,-540+14*sob);};
 const [q,g]=layer('alt08');g.save();room(g,{name:'p_hall.jpg',x:.3,y:-.1,zoom:1.5,bri:.5,sat:.35,blur:9});xf(g);
 fearFace(g,{t:u,hairT:t2,ha:1+.8*flinch,wx:60*flinch,mouth,open:hit?.85:1+.12*wide,squeeze:sq,crush:hit?.6+.4*near:.45,lx:hit?-.1:lerp(-.2,-.75,wide),ly:.1,tremble:2.5*(near+wide)*Math.sin(t2*95),rot:-.04*near,grim:near,lip:'#4b3f3d'});g.restore();
 grit(g,.5,{name:'p_hall.jpg',ox:.2,oy:-.2,zoom:1.6});
 pool(g,{x:W*.40,y:H*.42,r:1080,hot:'#fff2e6',mid:'#aca29a',dark:'#10131a',add:'rgba(190,205,215,.34)',ar:800});
 g.save();xf(g);const J=mouth*96,C='234,238,240',T=clamp(.35+u*.12+near*.5);if(sq<.72){brim(g,792,486,132,1,C);brim(g,607,482,92,1,C);}
 track(g,[[766,512],[754,570],[770,632],[788,706],[780,790+J*.5],[748,870+J]],T,{w:18,t:t2*.5,seed:1,col:C});track(g,[[592,502],[577,552],[575,620],[584,690],[592,764+J*.6],[622,838+J]],T*.9,{w:15,t:t2*.5,seed:2,col:C});track(g,[[830,512],[848,572],[844,640],[824,716]],near,{w:13,t:t2*.5,seed:4,col:C});g.restore();
 shade(g,W,H*.45,W*.60,H*.42,.88,'4,4,7');
 // shadows of the bars lie over the face, then the bars themselves
 if(u>.9){g.save();g.globalCompositeOperation='multiply';for(let i=-3;i<7;i++){g.save();g.transform(1,0,.14,1,0,0);const X=i*380+120+gx*.9,G=g.createLinearGradient(X,0,X+78,0);G.addColorStop(0,'rgba(14,14,18,0)');G.addColorStop(.28,'rgba(14,14,18,.62)');G.addColorStop(.72,'rgba(14,14,18,.62)');G.addColorStop(1,'rgba(14,14,18,0)');g.fillStyle=G;g.fillRect(X,-40,78,H+90);g.restore();}g.restore();
  g.save();g.translate(sx*1.6,sy*1.6);if(!hit&&gx<-30){for(let i=0;i<6;i++){g.globalAlpha=1/(i+1);g.drawImage(gateC(),-600+gx-i*16,-120);}}else g.drawImage(gateC(),-600+gx,-120+10*kk);g.restore();}
 // only the fingers come round to our side; palm and arm stay behind the iron
 if(grip>0){const tr=2.5*Math.sin(t2*90),oy=sy*1.6-10*sob;
  for(const [bx,y,f,sd] of [[480,800,true,5],[860,742,false,2]]){const X=bx+sx*1.6,o=f?-1:1;g.save();g.beginPath();if(f)g.rect(X-84,y+oy-300,300,428);else g.rect(X-216,y+oy-300,300,428);g.clip();g.translate(X+o*(-12+120*(1-grip)),y+oy);g.rotate(f?Math.PI/2:-Math.PI/2);hand(g,{x:0,y:0,s:1,flip:f,rot:0,strain:tr,seed:sd,red:0});g.restore();
   if(grip>.9){g.save();const G=g.createLinearGradient(X+o*14,0,X+o*72,0);G.addColorStop(0,'rgba(6,5,8,0)');G.addColorStop(1,'rgba(6,5,8,.95)');g.fillStyle=G;g.fillRect(f?X-85:X+20,y+oy-120,65,262);g.restore();}}}
 if(ia===0||ia===1){c.save();c.translate(W/2,H/2);c.rotate(ia?-.03:.03);c.scale(1.1,1.1);c.drawImage(q,-W/2,-H/2);c.restore();negative(c,{tint:ia?'#d9dde0':'#f3e6d6',inv:ia===1,con:4.6,bri:1.9});steel(c,{x:W*.9,y:H*.5,age:a+.05,seed:9,n:90,power:1900,dir:3.4,life:.55});return;}
 smear(c,q,{dx:110*Math.abs(kk),dy:20*Math.abs(kk),n:14,x:34*kk,y:26*kk,s:1.03+.05*Math.abs(kk),rot:.02*kk});
 steel(c,{x:W*.92,y:H*.5,age:hit?a+.05:-1,seed:9,n:90,power:1900,dir:3.4,life:.6});
 smoke(c,{t:u,a:hit?.09:.05,col:'112,118,126',n:8,v:30});if(hit)glow(c,W*1.02,H*.6,620,'#c8301c',.14+.10*Math.sin(u*6));
 dust(c,{t:u+(hit?easeOut(a)*3:0),count:hit?70:34,color:'#c8c2ba',alpha:.34,seed:61});iris(c,W*.46,H*.46,H*.55,H*1.08,.8);
}};
