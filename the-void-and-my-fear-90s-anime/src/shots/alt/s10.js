// "Why are you doing this?!" Fear screams through tears; then "my fear cried": the eyes squeeze shut and it sobs.
import {W,H,clamp,lerp,ease,easeOut,onN,noise,rnd,layer} from '../../lib.js';import {dust,glow} from '../../fx.js';
import {shake,kick,smear,negative,smoke,iris,flood,shade} from '../grit_a.js';import {pool,grit,room} from '../light_a.js';import {loud} from '../s08_11_kit.js';
import {fearFace,track,brim} from './fear_kit.js';
const HIT=.35,CRY=1.75;
export default {id:'s10',draw(c,u,k,d){
 const t2=onN(u,2),fr=Math.round(u*24),hitF=Math.ceil(HIT*24),ia=fr-hitF,on=ia>=0,cry=ease((t2-CRY)/.22);
 const L=on?loud('l09',20+u+.02):0,hold=on?1-cry:0,sobP=Math.max(0,Math.sin((t2-CRY)*13.5)),sob=cry*sobP;
 const mouth=on?clamp(lerp(.30+.78*L,.30+.26*sob,cry),.05,1.08):.16+.06*noise(t2*9,3);
 const kk=kick(u,hitF/24,{len:.45,wob:34}),second=kick(u,.93,{len:.3,wob:40}),tr=(2.5+5*hold+3*sob)*Math.sin(t2*97);
 const [sx,sy]=shake(u,on?lerp(15,7,cry):4,3),lunge=on?easeOut((u-hitF/24)/.14):-.25*ease(u/.33);
 const wx=on?lerp(-62+44*noise(t2*7,4),-6,cry)-90*Math.exp(-Math.max(0,u-HIT)*7):10,wy=-70*hold*(.6+.4*noise(t2*6,8));
 const J=mouth*96,sq=cry*.99,xf=g=>{g.translate(W/2+sx-20,H/2+sy);g.rotate(-.05-.05*hold*lunge+.02*noise(u*3,7)+.05*cry+.02*sob);const z=.97+.09*lunge+.05*k;g.scale(z,z);g.translate(-748+tr,-590+16*cry-26*sob);};
 const [q,g]=layer('alt10');g.save();room(g,{x:.25*Math.sin(u*3),y:-.1,zoom:1.5,bri:.42,sat:.6,blur:12});xf(g);
 fearFace(g,{t:u,hairT:t2*(on?lerp(4,1.6,cry):1.2),ha:lerp(1+1.6*hold,1.3,cry),wx,wy,mouth,open:on?.62+.12*L:1.12,squeeze:sq,crush:on?1:.75,lx:-.25,ly:.15,tremble:tr*.4,grim:.35+.65*cry,rot:on?.03*L*hold-.06*cry:-.03});g.restore();
 grit(g,.5,{ox:-.2,oy:.2});
 if(ia===0||ia===1){c.save();c.translate(W/2,H/2);c.rotate(ia?.05:-.04);c.scale(1.14,1.14);c.drawImage(q,-W/2,-H/2);c.restore();negative(c,{tint:ia?'#ff3a26':'#f3e6d6',inv:ia===1,con:4.8,bri:ia?1.7:1.95});return;}
 const sw=.5+.5*Math.sin((u-.5)*6.6);
 pool(g,{x:W*lerp(.30,.38,sw),y:H*.47,r:1120,hot:'#fff4ec',mid:'#ee8068',dark:'#2a0e14',add:`rgba(255,48,24,${.42+.22*sw})`,ar:900});
 // tears, after the light so that they catch it
 g.save();xf(g);g.translate(tr*.4,0);const T=.55+.45*ease((u-.1)/1.0),C='255,226,212';
 if(sq<.72){brim(g,792,484,132,1);brim(g,607,482,92,1);}
 track(g,[[762,512],[752,570],[770,630],[790,700],[782,790+J*.5],[748,872+J]],T,{w:21,t:t2,seed:1,col:C});track(g,[[832,512],[850,570],[846,640],[826,720],[806,800+J*.5]],clamp(T*1.1-.3+.4*cry),{w:14,t:t2,seed:4,col:C,a:.8});
 track(g,[[592,502],[576,552],[574,620],[584,690],[592,764+J*.6],[622,840+J]],T,{w:17,t:t2,seed:2,col:C});if(cry>0)track(g,[[626,502],[618,548],[600,600],[590,650]],cry,{w:11,t:t2,seed:6,col:C});
 // spit threads and thrown drops while it screams
 for(let i=0;i<16;i++){const p=((t2*2.1+rnd(i*3))%1),b=rnd(i*5.7),a=(on?1-p:0)*(b<.75*L*hold||sob>.5&&i<5?1:0);if(a<=0)continue;const x=lerp(640,560,rnd(i))-(120+320*rnd(i*2))*p,y=780+J*.4+(rnd(i*7)-.6)*330*p+260*p*p;g.fillStyle=`rgba(255,226,210,${.8*a})`;g.beginPath();g.ellipse(x,y,3+5*rnd(i*9),2+2.5*rnd(i*4),-.5,0,7);g.fill();}
 g.restore();
 smear(c,q,{dx:-70*Math.abs(kk)-10*hold,dy:150*Math.abs(kk)+90*Math.abs(second)*hold,n:14,x:36*kk,y:80*kk+30*second*hold,s:1.05+.09*Math.abs(kk),rot:-.03*kk});
 if(ia>1&&ia<8){const e=1-(ia-1)/7;c.save();c.globalCompositeOperation='screen';c.globalAlpha=.4*e;c.filter='grayscale(1) contrast(1.6) brightness(.7) sepia(1) hue-rotate(-38deg) saturate(3)';const s=1.07+.3*(1-e);c.translate(W/2-60*(1-e),H/2);c.scale(s,s);c.drawImage(q,-W/2,-H/2);c.restore();}
 flood(c,.10+.12*sw);shade(c,W*1.02,H*.45,W*.60,H*.42,.96,'4,3,6');
 smoke(c,{t:u,a:.07,col:'140,34,22',n:7,v:140});dust(c,{t:u*3,count:30,color:'#ff9a78',alpha:.24,seed:31});iris(c,W*.47,H*.48,H*.52,H*1.05,.8);
}};
