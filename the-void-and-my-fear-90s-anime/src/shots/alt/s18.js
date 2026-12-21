// s18: seen from behind, five adults shoulder to shoulder at the panel; the void full of galaxies watches over them.
import {W,H,lerp,ease,onN,noise,rnd,layer,ink} from '../../lib.js';import {dust,glow,vignette} from '../../fx.js';import {room,grit} from '../light_a.js';import {figure,hoodSky,fog,ash} from '../void_parts.js';import {back,armAcross,F,K} from './group_kit.js';
const P=[
 {x:196,y:706,s:1.18,hair:'long',coat:['#3a2a2c','#6a4c4a','#160f12'],hc:['#1c0f0c','#3a1d14','#54291a','#0e0708'],hl:'#9a5836',lit:-1,seed:2,tilt:.05},
 {x:456,y:690,s:1.24,hair:'curly',coat:['#2c3230','#525c57','#101413'],hc:['#120e0e','#241b19','#33261f','#090708'],hl:'#6b5342',lit:-1,seed:3,tilt:.07,w:1.03},
 {x:1246,y:682,s:1.24,hair:'short',coat:['#33302b','#5f584d','#14120f'],hc:['#1a1613','#2f2721','#453a30','#0c0a09'],hl:'#7d6a55',lit:1,seed:6,tilt:-.05},
 {x:716,y:716,s:1.15,hair:'messy',coat:['#474a52','#7b7f88','#1c1e24'],hc:['#97948e','#c9c4ba','#4b4c51','#dcd7cc','#6f6f75'],hl:'#f0ebe0',lit:1,seed:4,tilt:.05,scarf:true,w:.93},
 {x:984,y:680,s:1.28,hair:'beard',coat:['#232a3b','#45506a','#0b0e17'],hc:['#17110f','#2c211c','#3a2b23','#0c090a'],hl:'#6a5140',lit:1,seed:5,tilt:-.04,w:1.03}];
export default {id:'s18',draw(c,u,k,d){const e=ease(k*.9+.05),r=lerp(-26,30,e),t2=onN(u,2),z=1.05-.012*k;const [q,g]=layer('as18');
 g.save();room(g,{name:'p_hall.jpg',y:lerp(-.05,-.2,e),zoom:1.3,bri:.36,sat:.28,blur:9});glow(g,720,300,900,'#7389a8',.38);
 g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);
 const vx=720,vy=258+r*.45,vs=1.16;figure(g,{x:vx,y:vy,s:vs,red:0,cold:.75,spill:.95+.05*noise(u*3,2)});hoodSky(g,{x:vx,y:vy,s:vs,t:u+6,stars:1,neb:1,gal:1,spin:.13});glow(g,vx,vy,560,'#7f98bd',.3);
 fog(g,{t:u,y:600,h:460,speed:26,color:'#6d7c92',alpha:.42,seed:3});
 // control panel: a long dark desk with a raised back
 const py=628+r*.8;g.fillStyle='#0d0d11';g.beginPath();g.moveTo(-40,py+18);g.lineTo(60,py);g.lineTo(1380,py);g.lineTo(1480,py+18);g.lineTo(1480,1200);g.lineTo(-40,1200);g.fill();ink(g,[[-40,py+18],[60,py],[1380,py],[1480,py+18]],7,'#8c9cb0',.05,.05);g.fillStyle='#1b1a1d';g.fillRect(-40,py+30,1520,150);
 for(let i=0;i<13;i++){const x=20+i*112;g.fillStyle='#060608';g.fillRect(x,py+24,7,160);}
 for(let i=0;i<120;i++){const x=-6+(i%40)*37+8*rnd(i),y=py+46+Math.floor(i/40)*40,on=rnd(Math.floor(u*(1+rnd(i)*2.2)+i*7)+i*3.3)>.4;if(rnd(i*5.7)<.25)continue;g.fillStyle=on?(i%7===0?'#d8512c':'#f0a94e'):'#2a2019';g.fillRect(x,y,11,6);if(on)glow(g,x+5,y+3,24,'#e08a3a',.38);}
 glow(g,720,py+90,760,'#c47a35',.22+.02*noise(u*7,2));
 g.save();g.translate(0,r*1.15);P.forEach((p,i)=>back(g,{...p,t:t2,br:Math.sin(t2*1.9+i*1.3)}));
 // the friend's arm around Fear
 armAcross(g,[884,752],[760,790],[640,752],82,P[4].coat,-1);g.restore();
 grit(g,.42,{ox:.4,oy:.2,zoom:1.6});g.setTransform(1,0,0,1,0,0);
 g.globalCompositeOperation='multiply';const m=g.createLinearGradient(0,560,0,1080);m.addColorStop(0,'rgba(255,255,255,1)');m.addColorStop(.6,'#8f8f9c');m.addColorStop(1,'#1a1a22');g.fillStyle=m;g.fillRect(0,0,W,H);g.restore();
 c.drawImage(q,0,0);ash(c,{t:u,n:60,alpha:.45,color:'#c4cedb',seed:18});dust(c,{t:u,count:30,color:'#c8d2e0',alpha:.3,seed:18});vignette(c,.6);}};
