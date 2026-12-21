// s11: Fear alone, seen from behind, before the giant. At 1.9 s it leans down and its shadow swallows Fear. (s18 repeats this picture with friends and galaxies.)
import {W,H,clamp,lerp,ease,onN,noise,layer} from '../../lib.js';import {dust,glow,vignette} from '../../fx.js';import {room,grit} from '../light_a.js';import {figure,fog,ash} from '../void_parts.js';import {loud} from '../s08_11_kit.js';import {back} from './group_kit.js';
const FEAR={hair:'messy',coat:['#474a52','#7b7f88','#1c1e24'],hc:['#97948e','#c9c4ba','#4b4c51','#dcd7cc','#6f6f75'],hl:'#f0ebe0',lit:1,seed:4,scarf:true,w:.93};
export default {id:'s11',draw(c,u,k,d){const t2=onN(u,2),b=ease((u-1.85)/1.3),v=loud('l11',22.7+t2),[q,g]=layer('as11');
 const sh=(noise(t2*13,1)*5+noise(t2*21,2)*3)*(.45+v)*(1-.4*b),z=1.02+.03*k;
 g.save();room(g,{name:'p_hall.jpg',y:lerp(-.05,-.12,k),zoom:1.32,bri:lerp(.62,.34,b),sat:.28,blur:9});glow(g,720,280,980,'#8ea2b6',lerp(.55,.2,b)+.03*noise(u*2,4));
 fog(g,{t:u,y:420,h:900,speed:20,color:'#64707c',alpha:.4,seed:2});
 g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);
 figure(g,{x:720,y:lerp(262,474,b),s:lerp(.94,1.46,b),red:.1,cold:lerp(.85,.6,b),redSide:1});
 fog(g,{t:u,y:690,h:520,speed:28,color:'#76848f',alpha:.55*(1-.65*b),seed:3});
 // light on the floor round Fear, then the shadow
 glow(g,720,880,520,'#93a5b4',.42*(1-b));
 back(g,{...FEAR,x:720+sh,y:lerp(742,756,b)+Math.abs(sh)*.4,s:1.42,tilt:lerp(.04,-.05,ease((u-.1)/.9))+.012*noise(t2*9,5)*(1+v),t:t2,br:2.2*v+Math.sin(t2*5.2)});
 grit(g,.42,{ox:.4,oy:.2,zoom:1.6});g.setTransform(1,0,0,1,0,0);
 g.globalCompositeOperation='multiply';const m=g.createLinearGradient(0,lerp(500,60,b),0,H);m.addColorStop(0,'rgba(255,255,255,1)');m.addColorStop(.55,b>0?`rgb(${lerp(200,96,b)|0},${lerp(204,98,b)|0},${lerp(214,112,b)|0})`:'#c8ccd6');m.addColorStop(1,`rgb(${lerp(70,16,b)|0},${lerp(72,16,b)|0},${lerp(82,22,b)|0})`);g.fillStyle=m;g.fillRect(0,0,W,H);g.restore();
 c.drawImage(q,0,0);fog(c,{t:u,y:1010,h:420,speed:-44,color:'#3a424a',alpha:.6,seed:5});ash(c,{t:u,n:70,alpha:.5,color:'#c4cedb',seed:11});dust(c,{t:u,count:30,color:'#c8d2e0',alpha:.28,seed:11});vignette(c,.65);}};
