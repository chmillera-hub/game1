// The heart of the film: the black hood, one star, hundreds of stars, then a real sky opens inside it and its cold light falls on the hall.
import {W,H,lerp,ease,easeOut,clamp,noise} from '../lib.js';import {glow} from '../fx.js';import {backHall,figure,hoodSky,fog,ash,wash} from './void_parts.js';
export default {id:'s14',draw(c,u,k,d){const b=ease((u-2.0)/.75),st=u<.5?0:u<.85?.0001:Math.pow(clamp((u-.75)/1.35),1.7),z=1.9+.12*u+.3*ease((u-1.9)/1.6),x=W/2,y=500;
  backHall(c,{zoom:1.35+.03*u,px:.004*Math.sin(u),amb:.16,sat:.25,tint:'#7d8aa0',tintAmt:.4+.3*b,lights:[{x:.5,y:.5,z:.5,r:.55,color:'#a9bbdc',i:.75*b*(.93+.07*noise(u*4,3))},{x:.95,y:.2,z:.4,r:.4,color:'#7a3324',i:.5*(1-b)}]});fog(c,{t:u,y:560,h:1200,speed:20,color:'#2c333f',alpha:.35+.2*b,seed:2});
  figure(c,{x,y,s:z,red:.35*(1-b),cold:.3+.25*b,spill:(.1*clamp(st)+.8*b)*(.94+.06*noise(u*4,3))});
  if(u>=.5)hoodSky(c,{x,y,s:z,t:u,stars:st,neb:b,gal:b,spin:.11,alpha:clamp((u-.5)*6)});
  glow(c,x,y,900*z/2,'#53688c',.4*b);fog(c,{t:u,y:1000,h:640,speed:46,color:'#39424f',alpha:.3+.35*b,seed:4,blend:'screen'});ash(c,{t:u,n:90,alpha:.3+.45*b,color:'#b9c2cf',seed:9});}};
