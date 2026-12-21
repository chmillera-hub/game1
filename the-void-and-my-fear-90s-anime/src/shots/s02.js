// Fear hauls on the lever again and again. Every jerk throws the picture and leaves a ghost; the red light sweeps between.
import {W,H,clamp,lerp,ease,easeOut,onN,noise,layer} from '../lib.js';import {dust,glow} from '../fx.js';
import {shake,kick,smear,negative,steel,smoke,iris,flood} from './grit_a.js';import {fearFace} from './face_a.js';import {hand} from './hands_a.js';import {pool,grit,room} from './light_a.js';
const J=[.25,.75,1.25,1.65];
function bar(g,y){g.save();g.translate(W/2,y);g.rotate(-.05);const q=g.createLinearGradient(0,-46,0,46);for(const [a,b] of [[0,'#1a0809'],[.18,'#8a2a22'],[.34,'#5b1615'],[.7,'#2b0a0c'],[1,'#090305']])q.addColorStop(a,b);g.fillStyle=q;g.fillRect(-900,-44,1800,88);g.fillStyle='#050304';g.fillRect(-900,-52,1800,9);g.fillRect(-900,42,1800,12);for(let i=0;i<26;i++){g.fillStyle=i%2?'rgba(190,150,130,.35)':'rgba(0,0,0,.5)';g.fillRect(-880+i*70,-34+(i*37)%60,26+(i*13)%30,2.5);}g.restore();}
export default {id:'s02',draw(c,u,k,d){
 const t2=onN(u,2);let kk=0,last=-9,n=0;J.forEach((j,i)=>{kk+=kick(u,j,{len:.36,wob:36})*(1+.16*i);if(u>=j-1e-6){last=j;n=i+1;}});
 const age=u-last,next=J.find(j=>j>u),wind=next!=null?ease(1-clamp((next-u)/.22)):0,pull=n?Math.exp(-Math.max(0,age)*6):0,ink0=n>0&&Math.floor(age*24+1e-3)===0;
 const [sx,sy]=shake(u,8+4*n,2),tr=4*Math.sin(t2*103),side=n%2?1:-1,scream=clamp(.62+.38*pull+.12*noise(t2*9,5)-.25*wind,.3,1.05);
 const sw=(((u-.25)/.5+.55)%1+1)%1,lx=W*lerp(-.15,1.15,sw);
 const z=1.10+.075*n+.05*u,[q,g]=layer('s02');
 g.save();room(g,{x:.3*Math.sin(u*2),y:-.2,zoom:1.35+.05*n,bri:.6,sat:.55,blur:5});
 g.translate(W/2+22*side*(n?1:0),H*.5);g.rotate(.035*side*(n?1:0)-.05);g.scale(z,z);g.translate(-W/2-20,-H*.5);
 g.save();g.translate(0,-46-26*wind+74*pull);g.translate(750,860);g.rotate(.05*side*pull);g.translate(-750,-860);fearFace(g,{t:u,hairT:t2+n*.37,mouth:scream,lx:.1,ly:-.1+.5*pull,open:1.05-.35*pull,tremble:tr});g.restore();
 // lever and fists between us and the face
 const by=838-60*wind+110*pull;bar(g,by);hand(g,{x:1085,y:by-14+tr*.5,s:1.12,rot:.02,strain:tr*.6,seed:2,red:0});hand(g,{x:372,y:by+18-tr*.5,s:1.16,flip:true,rot:-.02,strain:tr*.6,seed:5,red:0});g.restore();
 grit(g,.5,{ox:.2*n-.3,oy:.3});
 if(ink0){const bg=n%2===1;c.save();c.translate(W/2+30*side,H/2+50);c.rotate(.05*side);c.scale(1.16,1.16);c.drawImage(q,-W/2,-H/2);c.restore();negative(c,{tint:bg?'#ff4a34':'#f3e6d6',inv:bg,con:4.6,bri:1.75});steel(c,{x:W*(side>0?.8:.2),y:H*.74,age:age+.04,seed:7+(n-1)*31,n:80,power:1900,life:.55});return;}
 const beam=clamp(1-Math.abs(sw-.5)*1.5);pool(g,{x:lx,y:H*.42,r:1150,hot:'#fff0e6',mid:'#d8705a',dark:'#3a222a',add:`rgba(255,44,20,${.5+.5*beam})`});
 smear(c,q,{dx:60*side*pull,dy:(age<.1?200:80)*Math.abs(kk),n:16,x:sx+40*side*kk,y:sy+100*kk,s:1.05+.07*Math.abs(kk),rot:.03*side*kk+.005*noise(u*2,6)});
 if(n&&age<.3){const e=1-age/.3;c.save();c.globalCompositeOperation='screen';c.globalAlpha=.5*e;c.filter='grayscale(1) contrast(1.6) brightness(.85) sepia(1) hue-rotate(-38deg) saturate(3)';const s=1.06+.3*(1-e);c.translate(W/2-110*side*(1-e),H/2-150*(1-e));c.scale(s,s);c.drawImage(q,-W/2,-H/2);c.restore();}
 smoke(c,{t:u,a:.10,col:'140,34,22',n:9,v:160});
 J.forEach((j,i)=>steel(c,{x:W*(i%2?.2:.8),y:H*.74,age:u-j+.04,seed:7+i*31,n:60+14*i,power:1900,life:.55}));
 flood(c,.08+.34*pull);if(pull>.3)glow(c,W*(side>0?.8:.2),H*.74,360,'#ff8a48',.45*pull);
 dust(c,{t:u*4,count:40,color:'#ff9a78',alpha:.28,seed:12});iris(c,W/2,H*.46,H*.5,H*1.02,.85);
}};
