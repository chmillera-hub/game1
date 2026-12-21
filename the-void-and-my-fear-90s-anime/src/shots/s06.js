// "Pure darkness." The camera falls into the hood until nothing is left; black from 1.35 s to the end.
import {W,H,lerp,ease,easeIn,clamp} from '../lib.js';import {fog,ash,wash} from './void_parts.js';import {stand} from './s05.js';
export default {id:'s06',draw(c,u){const p=clamp(u/1.35),q=Math.pow(p,2.3);if(p<1){const s=1.15*Math.pow(9.5,q);stand(c,1.4+u,{s,x:W/2,y:lerp(430,520,q),swing:Math.sin((u+1.4)*2.6-.9)*(1-p)});fog(c,{t:u+1.4,y:1000+900*q,h:620,speed:42,color:'#57483f',alpha:.6*(1-q),seed:4});ash(c,{t:u,n:60,alpha:.5*(1-p),seed:9,vel:0});}
  wash(c,'#000',ease((p-.62)/.38));}};
