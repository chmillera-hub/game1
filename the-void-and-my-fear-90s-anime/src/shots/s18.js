// s18: wide shot from behind, all at the panel, the void full of galaxies standing over them.
import {W,H,lerp,ease,onN,noise,rnd,layer} from '../lib.js';import {plate} from '../plate.js';import {dust,glow,vignette} from '../fx.js';import {drawGalaxyField} from '../void.js';import {at,wind,seg} from './s12.js';
import {fig,room} from './s18_figs.js';import {img} from '../lib.js';
import {figure,sky,fog,ash} from './void_parts.js';
// staged version: the void with its galaxies towers behind six adults at a lit control panel
const PAINTED=false;
function staged(c,u,k){const r=lerp(24,-24,ease(k));c.save();c.translate(W/2,H/2);c.scale(1.05+.02*k,1.05+.02*k);c.translate(-W/2,-H/2);
 if(!plate(c,'deck',{zoom:1.16,y:.02,py:lerp(.012,-.012,k),amb:.34,relief:3,sat:.5,con:1.15,lights:[{x:.5,y:.7,z:.4,r:.5,color:'#d08a50',i:.7+.05*noise(u*6,4)}],blur:1.5}))room(c,{lx:.5,ly:.7,r:.75,floor:.84,col:[122,88,62]});c.save();c.translate(0,r*.6);figure(c,{x:720,y:235,s:.62,red:0,cold:.55,spill:0});
 const [q,g]=layer('s18sky');sky(g,720,560,980,1150,{t:u*1.5+3,stars:.9,neb:.5,gal:1,spin:.05});g.globalCompositeOperation='destination-in';const [m,e]=layer('s18m');figure(e,{x:720,y:235,s:.62,red:0,cold:0});g.drawImage(m,0,0);const s=g.createRadialGradient(720,560,120,720,560,560);s.addColorStop(0,'rgba(0,0,0,1)');s.addColorStop(.6,'rgba(0,0,0,.75)');s.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=s;g.fillRect(0,0,W,H);c.globalCompositeOperation='screen';c.globalAlpha=1;c.drawImage(q,0,0);c.restore();
 fog(c,{y:780,h:560,t:u,speed:26,color:'#8a6a4c',alpha:.4});
 c.translate(0,-r*.35);{const f=c.createLinearGradient(0,860,0,1000);f.addColorStop(0,'#0b0908');f.addColorStop(1,'#050505');c.fillStyle=f;c.fillRect(-100,880,W+200,400);c.save();c.globalAlpha=.35;c.filter='blur(12px)';c.fillStyle='#6b4526';c.fillRect(180,890,1080,26);c.restore();}c.fillStyle='#08080a';c.fillRect(110,742,1220,170);c.fillStyle='#241b12';c.fillRect(110,742,1220,5);glow(c,720,735,640,'#b87a40',.3+.03*noise(u*7,2));
 for(let i=0;i<72;i++){const on=rnd(Math.floor(u*(1.2+rnd(i)*2.4)+i*7)+i*3.3)>.42,x=130+(i%36)*33+6*rnd(i),y=764+Math.floor(i/36)*26;c.fillStyle=on?['#a5672c','#8f3520','#8a8872'][i%3]:'#17120f';c.fillRect(x,y,9,5);if(on)glow(c,x+5,y+2,16,'#a5672c',.22);}
 [[262,905,500,1,'#2b1c12'],[430,935,535,2,'#17130f'],[1010,935,520,5,'#4a4038'],[1180,905,480,6,'#1b120e'],[620,965,560,3,'#2a1d14'],[822,965,525,4,'#a3a5a5']].forEach(([x,y,h,s,hair])=>{const t=onN(u,3),sd=x<720?1:-1;fig(c,{x,y,h,seed:s,t,hair,scarf:s===4,reach:s===3?.32:0,col:s===3?'#10131b':s===4?'#17181a':'#0e0d0d',lights:[{dx:sd*2.2,dy:-1.2,col:'#b57d4b',a:.75},{dx:-sd*.8,dy:-1.6,col:'#7f8fa5',a:.35}],lean:.05*sd*(s%3)+.03*noise(t*.8,s),wind:.15});});
 fog(c,{y:960,h:330,t:u+9,speed:-18,color:'#1a1715',alpha:.7});ash(c,{t:u,n:50,alpha:.4});c.restore();}
export default {id:'s18',draw(c,u,k,d){
 const cam={zoom:1.1,x:.003*noise(u*.4,1),y:lerp(.035,-.035,ease(k))};
 if(!PAINTED)staged(c,u,k);else plate(c,'s18_wide',{...cam,py:lerp(.01,-.01,k),amb:.8,relief:3,sat:.72,con:1.15,lift:-.03,lights:[{x:.5,y:.75,z:.3,r:.4,color:'#c98a52',i:.5+.06*noise(u*6,3)}]});
 dust(c,{t:u,count:45,color:'#b9b4ac',alpha:.28,seed:18});vignette(c,.75);
}};
