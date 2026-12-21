// s19: the narrator, wind in the hair, low sun, one tear, the smallest smile; おわり.
import {W,H,lerp,ease,onN,noise} from '../lib.js';import {plate} from '../plate.js';import {dust,glow,rays,vignette} from '../fx.js';import {at,tear,wind,seg} from './s12.js';import {grit} from './light_a.js';
export default {id:'s19',draw(c,u,k,d){
 const cam={zoom:1.1+.04*ease(k),x:.004*noise(u*.4,5),y:.003*noise(u*.5,7)},s=ease(seg(u,1.35,2.1));
 plate(c,'s19_narr',{...cam,amb:.60,relief:5,sat:.36,con:1.38,lift:-.055,lights:[{x:1.05,y:.25,z:.4,r:.62,color:'#c98a52',i:1+.06*noise(u*2,2)}],zones:[...wind([[.35,.2,.18,.2],[.5,.15,.2,.18],[.65,.2,.18,.2]],u,.008),{x:.5,y:.9,rx:.4,ry:.2,dy:-.004*Math.sin(u*2)},{x:.502,y:.440,rx:.05,ry:.045,dx:.004*s,dy:-.0085*s},{x:.436,y:.461,rx:.035,ry:.035,dx:-.003*s,dy:-.004*s}]});
 // grit: the pink goes to dirty amber, the far side of the face falls into shadow
 c.save();c.globalCompositeOperation='color';c.globalAlpha=.38;c.fillStyle='#9a765a';c.fillRect(0,0,W,H);c.globalCompositeOperation='multiply';c.globalAlpha=1;const sg=c.createLinearGradient(0,H*.75,W*.95,H*.1);sg.addColorStop(0,'#7d7c8a');sg.addColorStop(.42,'#dcd8d6');sg.addColorStop(1,'#ffffff');c.fillStyle=sg;c.fillRect(0,0,W,H);c.restore();grit(c,.3,{ox:.4,oy:.2,zoom:1.6});
 tear(c,[[.337,.338],[.335,.377],[.341,.426],[.359,.481],[.389,.524],[.412,.556]].map(p=>at(...p,cam)),ease(seg(u,.8,1.62)),{w:7,alpha:.85*(1-.35*seg(u,1.8,2.6)),color:'#f3e6d8'});
 glow(c,W*1.02,H*.2,760,'#c98548',.3);dust(c,{t:u*1.3,count:36,color:'#dcb487',alpha:.28,seed:19});vignette(c,.65);
 const a=ease(seg(u,1.7,2.05));if(a>0){c.save();c.globalAlpha=a*.95;c.fillStyle='#f1ece2';c.font='54px Mincho';c.textAlign='right';c.shadowColor='#000';c.shadowBlur=14;c.fillText('おわり',W-96,H-96);c.restore();}
}};
