// s16: a push on the back from the giant starry hand; Fear stumbles into warm light.
import {W,H,lerp,ease,easeOut,onN,noise,clamp} from '../lib.js';import {plate} from '../plate.js';import {dust,glow,rays,vignette} from '../fx.js';import {hand,at,wind,seg} from './s12.js';
import {fig,room} from './s18_figs.js';import {shadeFloor} from './s12.js';import {fog,ash} from './void_parts.js';
const PAINTED=false;
// staged version: the control deck glows warm on the right, the giant starry hand comes out of the dark on the left
function staged(c,u,k){const T=.9,a=ease(seg(u,.05,T-.05)),q=onN(u,2),hit=easeOut(seg(q,T,T+.42)),back=ease(seg(u,T+.4,T+.95)),sk=u>=T?Math.exp(-(u-T)*7):0,w=ease(seg(u,T-.2,1.7));
 c.save();c.translate(W/2-40*hit+9*sk*Math.sin(u*70),H/2+10*sk*Math.cos(u*61)+5*noise(u,3));c.rotate(-.014*hit);c.scale(1.05+.05*hit,1.05+.05*hit);c.translate(-W/2,-H/2);
 if(!plate(c,'deck',{zoom:1.7,x:.05+.03*hit,y:.08,amb:.10,sat:.5,con:1.15,relief:3,blur:6,lights:[{x:1.02,y:.45,z:.45,r:.6,color:'#d8904e',i:lerp(.35,1.9,w)},{x:-.05,y:.2,z:.5,r:.4,color:'#5d7086',i:.35}]}))room(c,{lx:1,ly:.45,r:.9,floor:1});
 glow(c,W*1.02,H*.42,1000,'#c98548',.22+.42*w);rays(c,{x:W*1.12,y:H*.12,angle:2.8,spread:.6,color:'#d8a26a',alpha:.05+.20*w,t:u,count:7});fog(c,{y:760,h:760,t:u,speed:-40,color:'#7d5a3c',alpha:.22+.2*w});
 const fx=700+190*hit-14*back+3*noise(q*9,2)*(1-hit),fy=1130+22*Math.sin(Math.PI*hit);const look=u>T+.55;
 c.save();c.translate(fx,fy);c.rotate(.02+.17*hit-.09*back);c.translate(-fx,-fy);fig(c,{x:fx,y:fy,h:1010,seed:4,t:q*(1+2*sk),wide:.84,hair:'#85898c',col:'#1a1b1e',head:'side',flip:look?1:-1,lean:.10+.62*hit-.30*back,step:.12+.55*hit-.1*back,reach:.02+.42*hit*(1-.5*back),turn:look?-.06:.05,scarf:1,wind:.2+.7*sk,lights:[{dx:4,dy:-2,col:'#d08f55',a:.45+.5*w},{dx:-2.4,dy:-2,col:'#8397ac',a:.45}]});c.restore();
 hand(c,{x:lerp(-620,95,a)+120*hit-330*back,y:560+12*noise(u*.8,5),scale:1.28,rot:-.05+.05*hit,pose:'push',curl:lerp(.15,-.1,a),galaxy:.8,rim:{color:'#b0a898',side:1,amount:.5},t:u*.6,sleeve:1100},{filter:'hue-rotate(-38deg) saturate(.42) brightness(.6)',shadow:.7});
 dust(c,{t:u*1.6,count:50,color:'#d9b48a',alpha:.3,seed:16});ash(c,{t:u,n:36,alpha:.4,color:'#d6b18c'});vignette(c,.75);c.restore();}
export default {id:'s16',draw(c,u,k,d){if(!PAINTED)return staged(c,u,k);
 const T=.9,a=ease(seg(u,.1,T-.08)),hit=easeOut(seg(u,T,T+.38)),back=ease(seg(u,T+.45,d)),sk=Math.exp(-Math.max(0,u-T)*7)*(u>=T?1:0),w=ease(seg(u,T-.1,1.7));
 const cam={zoom:1.12+.05*hit,x:-.02+.045*hit+.006*sk*Math.sin(u*70),y:.004*noise(u,3)+.008*sk*Math.cos(u*61),rot:-.012*hit};
 plate(c,'s16_push',{...cam,amb:lerp(.42,.6,w),relief:4.5,sat:.75,con:1.15,lift:-.02,lights:[{x:1.1,y:.35,z:.4,r:.75,color:'#e0a262',i:lerp(.3,1.5,w)},{x:-.1,y:.3,z:.4,r:.4,color:'#7f93a8',i:.5}],
  zones:[{x:.5,y:.5,rx:.34,ry:.6,dx:-.03+.075*hit-.02*back,dy:.012*Math.sin(Math.PI*hit),r:.06*hit-.03*back},...wind([[.5,.25,.18,.2],[.45,.7,.2,.25]],u,.005+.01*sk)]});
 hand(c,{x:lerp(-620,-60,a)+150*hit-190*back,y:H*.56+10*noise(u*.8,5),scale:1.28,rot:-.06+.05*hit,pose:'push',galaxy:.8,rim:{color:'#b0a898',side:1,amount:.5},t:u*.6,sleeve:1100},{filter:'hue-rotate(-38deg) saturate(.42) brightness(.68) contrast(1.15)',shadow:.6});
 glow(c,W*1.05,H*.35,900,'#d09050',.38*w);rays(c,{x:W*1.15,y:H*.2,angle:2.95,spread:.6,color:'#d8a26a',alpha:.16*w,t:u,count:6});dust(c,{t:u*1.6,count:55,color:'#d9b48a',alpha:.35,seed:16});vignette(c,.65);
}};
