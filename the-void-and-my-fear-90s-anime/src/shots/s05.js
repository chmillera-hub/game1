// "Unmoving." Nothing about the void moves; only the red light and the dust do.
import {W,H,lerp,ease,noise} from '../lib.js';import {glow} from '../fx.js';
import {backHall,figure,fog,ash,wash} from './void_parts.js';
export function stand(c,t,{x=W/2,y=430,s=1.15,swing=0}={}){backHall(c,{zoom:1.2+(s-1.15)*.06,amb:.17,lights:[{x:.5+.55*swing,y:.3,z:.45,r:.5,color:'#c04a30',i:1.15},{x:.5-.6*swing,y:.75,z:.5,r:.4,color:'#5b6c86',i:.35}]});
  fog(c,{t,y:520,h:1100,speed:18,color:'#54423a',alpha:.45,seed:2});glow(c,x+swing*420,y-60,760,'#7d2a1a',.4+.1*noise(t*3,2));
  figure(c,{x,y,s,red:.55+.45*swing,cold:.35-.25*swing,redSide:1});}
export default {id:'s05',draw(c,u,k,d){const sw=Math.sin(u*2.6-.9);stand(c,u,{s:1.15,swing:sw});
  fog(c,{t:u,y:1000,h:620,speed:42,color:'#57483f',alpha:.4,seed:4});fog(c,{t:u,y:1080,h:420,speed:-70,color:'#2a2424',alpha:.8,seed:1});ash(c,{t:u,n:110,alpha:.8,seed:9});}};
