// s17: the other emotions turn round in warm backlight; one reaches out a hand toward us.
import {W,H,lerp,ease,onN,noise,clamp} from '../lib.js';import {plate} from '../plate.js';import {dust,glow,rays,vignette} from '../fx.js';import {wind,seg} from './s12.js';
import {fig,room,paint} from './s18_figs.js';import {hand} from './s12.js';import {fog,ash} from './void_parts.js';
const PAINTED=false;
// staged version: four tired adults against the glow of the deck turn toward us; one holds out a hand
function staged(c,u,k){const e=ease(k),q=onN(u,3),cam=e*46;c.save();c.translate(W/2,H/2);c.scale(1.04+.05*e,1.04+.05*e);c.translate(-W/2,-H/2);
 if(!plate(c,'deck',{zoom:1.25,y:.03,x:.012*e,amb:.22,sat:.55,con:1.15,relief:3,blur:4,lights:[{x:.5,y:.45,z:.45,r:.62,color:'#dc9552',i:1.5+.07*noise(u*6,2)}]}))room(c,{lx:.5,ly:.45,r:.9,floor:1});
 glow(c,W*.5,H*.40,900,'#c98548',.5+.03*noise(u*5,3));rays(c,{x:W*.5,y:-420,angle:1.57,spread:1.0,color:'#d8a26a',alpha:.17,t:u,count:9});fog(c,{y:700,h:760,t:u,speed:30,color:'#8c6340',alpha:.35});
 const F=[[215,1500,1190,1,'#20150f',.25,1],[1235,1500,1160,6,'#3b332c',.45,-1],[505,1560,1230,2,'#15110f',.55,1],[930,1600,1290,5,'#2c1b12',.12,-1]];
 F.forEach(([x,y,h,s,hair,t0,fl],i)=>{const f=u>t0+.22,m=u>t0&&!f;fig(c,{x:x+(x-720)*.05*e*(i>1?1.6:.6)+3*noise(q,s),y:y+4*Math.sin(u*1.8+s),h:h*(1+.02*e),seed:s,t:q,hair,col:['#12100f','#141210','#0f0f12','#16120f'][i],head:m||!f?'side':'front',flip:fl*(m?-1:1)*-1,turn:m?0:f?.02*noise(q*.8,s):.03*fl,lean:.05*noise(q*.5,s+3)+(s===5?-.10*e:0),wind:.22,lights:[{dx:3.2,dy:-1.8,col:'#cf8f55',a:.75},{dx:-3.2,dy:-1.8,col:'#cf8f55',a:.75}]});if(i===1)fog(c,{y:760,h:700,t:u+5,speed:24,color:'#9a6b42',alpha:.28});});
 const o=ease(seg(u,.35,1.25)),br=6*Math.sin(u*2.2);if(o>0){const S=lerp(.72,1.12,o)+.10*e,cx=lerp(800,610,o)-14*e,cy=lerp(800,668,o)+br,X=(a,b)=>[cx+a*S,cy+b*S],M=p=>p.map(([a,b])=>X(a,b)),fl=8*noise(q*1.1,4),sk='#30221a';const sx=870,sy=560+br*.5;
  paint(c,[{p:M([[10,30],[-70,44],[-140,40],[-196,30+fl],[-238,26+fl],[-242,38+fl],[-200,52+fl],[-130,64],[-50,58],[10,46]]),col:'#251a13',edge:3},{p:M([[10,20],[-80,26],[-150,16],[-215,6+fl],[-262,4+fl],[-266,18+fl],[-215,30+fl],[-150,42],[-70,50],[10,40]]),col:'#2a1d16',edge:3},{p:M([[6,-38],[-60,-42],[-120,-26],[-185,-16],[-240,-18+fl*.6],[-272,-14+fl*.6],[-274,-1+fl*.6],[-235,6+fl*.6],[-180,14],[-120,30],[-50,42],[6,38]]),col:sk,edge:3},{p:M([[-20,-34],[-54,-58],[-92,-86],[-124,-99],[-137,-91],[-128,-76],[-104,-54],[-86,-30],[-50,-14]]),col:sk,edge:2},
   {p:[X(-14,-60),X(-22,-20),X(-20,30),X(-6,64),[lerp(cx,sx,.5),lerp(cy,sy,.5)+92],[sx+40,sy+150],[sx+90,sy-20],[sx,sy-70],[lerp(cx,sx,.45),lerp(cy,sy,.45)-78]],col:'#120e0b',edge:3,k:.4}],
   {seed:5,tex:.55,folds:[[M([[-60,-4],[-120,-2],[-180,-2]]),5,.35],[M([[-44,-26],[-66,-8],[-60,18]]),7,.35],[M([[-14,-50],[6,0],[-6,56]]),7,.6],[[X(60,-50),X(80,10),X(120,60)],12,.6],[[X(130,-90),X(140,-20),X(190,40)],14,.6]],lights:[{dx:1.2,dy:-3.4,col:'#d59a62',a:.85}]});}
 dust(c,{t:u,count:66,color:'#e0bb8c',alpha:.36,seed:17});vignette(c,.8);c.restore();}
export default {id:'s17',draw(c,u,k,d){if(!PAINTED)return staged(c,u,k);
 const e=ease(k),q=onN(u,3);
 plate(c,'s17_others',{zoom:1.1+.03*k,x:.006*noise(u*.5,4),y:.004*noise(u*.6,9),dolly:.10*e,focus:.35,px:lerp(.012,-.008,e),amb:.62,relief:3.5,sat:.72,con:1.15,lift:-.03,lights:[{x:.5,y:.1,z:.3,r:.6,color:'#d99a5c',i:.7+.08*noise(u*5,2)}],
  zones:[[.2,.4],[.4,.4],[.6,.4],[.8,.4]].map(([x,y],i)=>({x,y,rx:.13,ry:.3,dx:.004*noise(q*1.3,i),dy:.004*Math.sin(q*2+i*1.4),r:.012*noise(q*.9,i+20)}))});
 rays(c,{x:W*.5,y:-200,spread:1.1,color:'#d8a468',alpha:.17,t:u,count:8});dust(c,{t:u,count:70,color:'#e0bb8c',alpha:.4,seed:17});vignette(c,.7);
}};
