// "It looked up." The bowed head lifts out of the dark; cold light slides up over the wet face.
import {W,H,clamp,lerp,ease,easeOut,onN,noise,layer} from '../../lib.js';import {dust,glow} from '../../fx.js';
import {shake,smoke,iris,shade} from '../grit_a.js';import {pool,grit,room} from '../light_a.js';import {fearFace,track,brim,headXf} from './fear_kit.js';
export default {id:'s13',draw(c,u,k,d){
 const t2=onN(u,2),q0=clamp((t2-.35)/.75),lift=ease(q0),li=ease((u-.38)/.85),op=ease((t2-.74)/.2),[sx,sy]=shake(u,1.6,8);
 const br=Math.sin(t2*5)*3*(1-lift),rot=lerp(-.52,.13,lift)+.012*Math.sin(Math.max(0,t2-1.1)*4),dy=lerp(40,-6,lift)+br,dx=lerp(-30,30,lift),hang=1-ease((t2-.38)/.6);
 const blink=0,mouth=lerp(.02,.13,ease((t2-.95)/.35));
 const xf=g=>{g.translate(W/2+sx-10,H/2+sy);const z=lerp(1.04,1.12,ease(k));g.scale(z,z);g.translate(-745+dx*.4,-490+dy*.5);};
 const [q,g]=layer('alt13');g.save();room(g,{name:'p_hall.jpg',x:-.2,y:-.2+.1*k,zoom:1.4+.05*k,bri:.5,sat:.35,blur:9});xf(g);g.translate(0,dy*.5);
 const o={t:u,hairT:t2,ha:lerp(.8,1.1,lift),wy:30*(1-lift),wx:lerp(0,26*Math.sin(q0*3.14),1),mouth,open:1.12*Math.max(.3,op),squeeze:op<.12?1:blink,crush:.45*(1-.5*lift),lx:.12,ly:lerp(.8,-1.3,op),up:lift*.9,rot,hang,lip:'#4b3f3d'};
 fearFace(g,o);g.restore();grit(g,.45,{name:'p_hall.jpg',ox:-.3,oy:-.2,zoom:1.7});
 // cold light from above left; it climbs from the chin to the eyes
 pool(g,{x:W*.36,y:H*lerp(.95,.36,li),r:lerp(620,1080,li),hot:'#fff2e4',mid:'#a3a6a6',dark:'#0c1018',add:`rgba(170,205,230,${.15+.30*li})`,ar:760});
 g.save();xf(g);g.translate(0,dy*.5);headXf(g,rot);const A=ease((t2-.45)/.35),C='226,240,250';
 brim(g,792,478,132,A*(blink||op<.5?0:1),C);brim(g,607,476,92,A*(blink||op<.5?0:1),C);
 track(g,[[766,510],[756,570],[772,632],[790,706],[782,790],[750,868]],1,{w:19,t:0,seed:1,col:C,a:A});track(g,[[592,500],[577,552],[575,620],[584,690],[592,764],[622,838]],1,{w:15,t:0,seed:2,col:C,a:A});
 track(g,[[826,512],[846,572],[842,640],[822,712]],ease((u-1.0)/.7),{w:14,t:t2,seed:4,col:C,a:A});g.restore();
 c.drawImage(q,0,0);
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=lerp(.45,0,li);c.fillStyle='#1a2028';c.fillRect(0,0,W,H);c.restore();
 glow(c,W*.16,-80,900,'#b8d2e4',.08+.30*li);shade(c,W*1.05,H*.5,W*.62,H*.42,.9);
 smoke(c,{t:u,a:.05,col:'110,126,142',n:7,v:22});dust(c,{t:u,count:46,color:'#cfdde8',alpha:.4*li+.08,seed:44});iris(c,W*.48,H*.45,H*.52,H*1.06,.8);
}};
