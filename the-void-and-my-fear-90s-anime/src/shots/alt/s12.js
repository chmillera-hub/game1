// s12: the great black hand comes down on Fear's shoulder; the shaking stops dead; painted freeze frame.
import {W,H,clamp,lerp,ease,easeOut,onN,rnd,noise,layer} from '../../lib.js';import {dust,glow,paper,vignette} from '../../fx.js';import {room,pool,grit} from '../light_a.js';import {iris} from '../grit_a.js';import {fog,ash} from '../void_parts.js';import {kneel,voidHand} from './group_kit.js';
const seg=(u,a,b)=>clamp((u-a)/(b-a));let held=false;
const wash=(c,col,a,op)=>{c.save();c.globalCompositeOperation=op;c.globalAlpha=a;c.fillStyle=col;c.fillRect(0,0,W,H);c.restore();};
function scene(g,v){const t=onN(v,2),land=1.3,f=Math.floor(v*24+1e-6),tr=v<land-.001?1:0,J=a=>(rnd(Math.floor(f/1)*1.73+a*7.7)-.5)*17*tr;
 const set=ease(seg(t,land,1.92)),sink=20*set+(t>=land&&t<land+.13?5:0),q=easeOut(seg(t,.1,land)),z=1.04+.03*v/2;
 g.save();room(g,{name:'p_hall.jpg',x:.1,y:.1,zoom:1.35,bri:.5,sat:.3,blur:9});
 let fl=g.createLinearGradient(0,700,0,1000);fl.addColorStop(0,'rgba(10,10,14,0)');fl.addColorStop(.5,'rgba(14,14,18,.85)');fl.addColorStop(1,'rgba(6,6,9,1)');g.fillStyle=fl;g.fillRect(0,0,W,H);
 g.save();g.globalAlpha=.5;g.filter='blur(16px)';g.fillStyle='#8d99a3';g.beginPath();g.ellipse(720,900,620,48,0,0,7);g.fill();g.restore();
 glow(g,560,330,760,'#8ba0b4',.45);
 g.translate(W/2+4*noise(v*.8,1),H*.55+4*noise(v*.7,2));g.scale(z,z);g.translate(-W/2-60,-H*.55-14);
 kneel(g,{t,J,sink});
 const hx=926+lerp(150,0,q),hy=436+lerp(-640,0,q)+(t<land?-14*(1-q):sink*.95);
 if(q>.6){g.save();g.globalAlpha=.6*seg(q,.6,1);g.filter='blur(14px)';g.fillStyle='#000';g.beginPath();g.ellipse(870,525+sink,170,60,.35,0,7);g.fill();g.restore();}
 voidHand(g,{x:hx,y:hy,s:1.0,rot:lerp(.16,0,q),curl:lerp(.25,1,ease(seg(t,.85,1.45))),t});g.restore();
 grit(g,.5,{ox:.4,oy:.2,zoom:1.6});pool(g,{x:560,y:420,r:1120,hot:'#f4f8ff',mid:'#aab2bd',dark:'#1b1b24',add:'rgba(120,140,165,.22)',ar:760});}
export default {id:'s12',draw(c,u,k,d){const fz=u>=2;let q;
 if(!fz){const [a,g]=layer('as12');scene(g,u);c.drawImage(a,0,0);fog(c,{y:880,h:420,t:u,speed:24,color:'#727b86',alpha:.28});ash(c,{t:u,n:46,alpha:.4,color:'#b9c2cf',seed:12});iris(c,W*.46,H*.5,H*.5,H*1.02,.8);return;}
 const cv=layer('as12f',W,H);q=cv[0];scene(cv[1],2);const g=cv[1];fog(g,{y:880,h:420,t:2,speed:24,color:'#727b86',alpha:.28});ash(g,{t:2,n:46,alpha:.4,color:'#b9c2cf',seed:12});iris(g,W*.46,H*.5,H*.5,H*1.02,.8);
 const f=ease((u-2)/.3),z=1+.045*(u-2);c.save();c.translate(W*.52,H*.44);c.scale(z,z);c.translate(-W*.52,-H*.44);c.drawImage(q,0,0);
 wash(c,'#a5835a',.17*f,'color');wash(c,'#e0c196',.3*f,'soft-light');paper(c,{alpha:.85*f,seed:1});c.restore();wash(c,'#e6d7bd',.45*(1-seg(u,2,2.2)),'screen');}};
