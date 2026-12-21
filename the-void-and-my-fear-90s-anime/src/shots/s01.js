// Hands clamp round the alarm lever and yank it. 0.30 = ink impact, sparks, red flood.
import {W,H,clamp,lerp,ease,easeOut,onN,noise,layer} from '../lib.js';import {plate} from '../plate.js';import {dust,glow,vignette} from '../fx.js';
import {alarmScene} from './hands_a.js';import {grit} from './light_a.js';import {shake,kick,smear,negative,steel,smoke,iris,flood} from './grit_a.js';
const PAINT=false; // true once a painted s01_hands with sound hands exists
const Y=.30,P={cx:.5,cy:.5},SP=[.77,.4];
function stand(g,{raw,u,a,hit,grip,sw,red,t2}){
 const pull=hit?clamp(easeOut(a/.13)+.05*Math.sin(a*60)*Math.exp(-a*9)):-.02*grip,st=(hit?2.4:1.5+3*grip)*Math.sin(t2*95);
 const z=hit?1.22+.12*easeOut(a/.8):1.30+.09*grip,fy=hit?lerp(470,730,easeOut(a/.16)):455;
 g.save();g.translate(W/2,H*.5);g.rotate(hit?.05:-.085);g.scale(z,z);g.translate(-W/2,-fy);alarmScene(g,{pull,flash:hit?.5+.5*Math.sin(u*22):.1,t:u,strain:st,red:hit?1:0});g.restore();
 if(raw)return;grit(g,.55,{ox:.3,oy:.4,zoom:1.4});
 // light: a moving pool on multiply, everything else falls off
 const lx=W*(hit?lerp(.05,.95,sw):.40+.10*Math.sin(u*9)),ly=hit?H*.5:H*.34;g.save();g.globalCompositeOperation='multiply';let q=g.createRadialGradient(lx,ly,60,lx,ly,1050);q.addColorStop(0,hit?'#ffd2c0':'#ffffff');q.addColorStop(.35,hit?'#d0604c':'#d8cec6');q.addColorStop(1,hit?'#3a1214':'#5a5c66');g.fillStyle=q;g.fillRect(0,0,W,H);
 g.globalCompositeOperation='overlay';q=g.createRadialGradient(lx,ly,0,lx,ly,760);q.addColorStop(0,hit?'rgba(255,70,40,.7)':'rgba(214,120,90,.5)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore();}
export default {id:'s01',draw(c,u,k,d){
 const a=u-Y,hit=a>=0,t2=onN(u,2),kk=kick(u,Y,{len:.42,wob:34}),k2=kick(u,.72,{len:.3,wob:40});
 const [sx,sy]=shake(u,hit?9*Math.exp(-a*1.6)+3:3.5,1),grip=hit?0:ease(u/.28);
 const sw=(u*1.15+.25)%1,red=hit?clamp(1.15-a*.25):.22;
 const [q,g]=layer('s01');
 const strain=(hit?.0022:.0014+.002*grip)*Math.sin(t2*95);
 if(PAINT){plate(g,'s01_hands',{zoom:1.14+(hit?.10*easeOut(a/.8)+.02:.035*grip),x:0,y:hit?-.03*easeOut(a/.12):-.004*grip,px:.012*(u-.5),py:hit?.02:0,dolly:.04*u,
  zones:[{x:P.cx,y:P.cy,rx:.42,ry:.42,dx:strain,dy:(hit?.035*easeOut(a/.08):-.006*grip)+strain*.6,s:1+.012*grip}],
  amb:hit?.42:.40,relief:7,sat:.72,con:1.22,lift:-.03,
  lights:[{x:lerp(-.3,1.3,sw),y:.12,z:.4,r:.55,color:'#ff2a16',i:hit?2.5:.75},{x:.82,y:.1,z:.5,r:.6,color:'#9db4c8',i:hit?.35:.95}]});}
 else stand(g,{u,a,hit,grip,sw,red,t2});
 if(!hit){g.save();const p=.5+.5*Math.sin(u*14);glow(g,W*.99,H*.04,760,'#c2261a',.55+.25*p);glow(g,W*.02,H*1.0,620,'#5a7086',.30);g.restore();}
 smear(c,q,{dx:sx*.5,dy:260*Math.abs(kk)*(a<.12?1:.35)+70*Math.abs(k2),n:18,x:sx,y:sy+(hit?150*kk+48*k2:0),s:1.05+.09*Math.abs(kk),rot:hit?.035*kk-.012*k2:.002*noise(u*5,3)});
 const f=hit?Math.floor(a*24+1e-3):-1;if(f===0||f===1){if(!PAINT){const [r,h]=layer('s01raw');stand(h,{raw:true,u,a,hit,grip,sw,red,t2});c.save();c.translate(W/2,H/2);c.rotate(f?.05:-.06);c.scale(1.12+.1*f,1.12+.1*f);c.drawImage(r,-W/2,-H/2+(f?60:-30));c.restore();}negative(c,{tint:f?'#ff4a34':'#f3e6d6',inv:f===0,con:PAINT?5:4.5,bri:PAINT?2.1:2.3});steel(c,{x:W*SP[0],y:H*SP[1],age:a+.05,seed:4,n:130,power:1900,life:.8});return;}
 smoke(c,{t:u,a:hit?.16:.07,col:hit?'150,34,20':'70,74,84',n:9,v:120});
 if(hit){flood(c,.55*Math.exp(-a*1.2)+.18*red);
  steel(c,{x:W*SP[0],y:H*SP[1],age:a+.05,seed:4,n:130,power:1900,life:.8});steel(c,{x:W*.24,y:H*SP[1],age:a-.38,seed:19,n:40,power:1300,life:.4});
  glow(c,W*SP[0],H*SP[1],420,'#ff9a50',.7*Math.exp(-a*14));}
 dust(c,{t:u*(hit?5:1.4),count:46,color:hit?'#ff9a78':'#aeb6c0',alpha:.32,seed:8});
 iris(c,W/2,H*.48,H*.42,H*.95,.85);
}};
