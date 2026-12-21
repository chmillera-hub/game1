// The other emotions: four tired, kind adults at the control deck turn toward us; one holds out an open hand.
import {W,H,lerp,ease,easeOut,onN,noise,clamp,ink,img,cover} from '../../lib.js';import {dust,glow} from '../../fx.js';
import {pool,room} from '../light_a.js';import {smoke,iris,shake} from '../grit_a.js';import {cel1,openHand,K,still,gritOnce} from './others_kit.js';import {layer} from '../../lib.js';
const F=[['sad',500,372,.76,.42,1,.06],['joy',1195,340,.90,.30,1,.10],['anger',205,350,.90,.16,-1,.10],['love',800,420,1.0,.04,1,.16]];
export default {id:'s17',draw(c,u,k,d){const q2=onN(u,2),e=ease(k),[sx,sy]=shake(u*.6,3,17),[q,g]=layer('s17o');
 g.save();const z=1.03+.04*e;g.drawImage(still('r17',W,H,x=>room(x,{y:.1,zoom:1.25,bri:.95,sat:.7,blur:7,name:'p_deck.jpg'})),W/2*(1-z),H/2*(1-z),W*z,H*z);glow(g,W*.52,H*.34,980,'#d8803a',.62+.05*noise(u*7,2));glow(g,W*.52,H*.30,420,'#ffbe7c',.45);
 g.translate(W/2+sx,H/2+sy);g.scale(1+.05*e,1+.05*e);g.translate(-W/2,-H/2);
 F.forEach(([n,x,y,s,t0,fl,pz],i)=>{const a=q2-t0,pose=a<.08?0:a<.25?1:2,bl=(a>=0&&a<.17)?.35:(i===1&&q2>1.35&&q2<1.48)||(i===0&&q2>1.1&&q2<1.2)?.12:.92;const turn=pose===0?1:0,br=2.5*Math.sin(u*2+i*1.7);
  const im=cel1(n,{pose,h:Math.floor(u*8+1e-6)%3*.35,open:bl,lx:pose===2?.15*fl*(i===2?-1:1):-.3});
  g.save();g.translate(x+(x-W/2)*pz*e*.5+(n==='love'?-10*e:0),y+br);g.rotate((.02*noise(q2*.7,i)+(turn?-.02:0)+(n==='love'?-.03*ease(u/1.2):0))*fl);g.scale(fl*s*.92,s*.92);g.drawImage(im,-540,-270);g.restore();
  if(i===0)smoke(g,{t:u+3,a:.10,col:'190,110,56',n:6,v:22});});
 // her arm and hand, coming out of the picture
 const o=easeOut((q2-.55)/.6),o2=ease((u-.55)/1.4);if(q2>.5){const hx=lerp(660,598,o)-14*o2,hy=lerp(910,800,o)+4*noise(u*1.2,3),hs=lerp(.6,.88,o)+.10*o2;
  g.save();const X=hx+70*hs,Y=hy-165*hs;g.fillStyle='#3b2a28';g.beginPath();g.moveTo(632,650);g.quadraticCurveTo(X+20,Y-90,X-84*hs,Y-26*hs);g.lineTo(X+110*hs,Y+70*hs);g.quadraticCurveTo(730,Y+230,800,860);g.closePath();g.fill();ink(g,[[X+100*hs,Y+66*hs],[730,Y+220],[790,850]],8,K,.3,.4);ink(g,[[X+30,Y-40],[X+40,Y+10],[X+20,Y+50]],7,K,.3,.5);
  g.globalAlpha=.4;g.filter='blur(20px)';g.fillStyle='#000';g.beginPath();g.ellipse(hx+50,hy+60,150*hs,190*hs,0,0,7);g.fill();g.restore();
  openHand(g,{x:hx,y:hy,s:hs,t:q2,rot:.36});}
 g.restore();gritOnce(g,.5,'17',x=>{x.filter='grayscale(1) contrast(1.35) brightness(1.15)';cover(x,img('p_deck.jpg'),0,0,W,H,1.5,.3,.1);});
 pool(g,{x:W*.48,y:H*.40,r:1250,hot:'#fff2e0',mid:'#e3c3a4',dark:'#4a3430',add:'rgba(240,150,70,.30)',ar:900});
 c.drawImage(q,0,0);smoke(c,{t:u,a:.05,col:'190,120,70',n:8,v:28,y0:.6});dust(c,{t:u,count:50,color:'#e0b88c',alpha:.32,seed:17});iris(c,W*.5,H*.45,H*.6,H*1.1,.7);
}};
