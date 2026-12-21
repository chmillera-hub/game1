// Fear freezes and looks back. The red light slides off the face; one side goes black. One bead of sweat.
import {W,H,clamp,lerp,ease,onN,noise,layer,mix} from '../lib.js';import {dust} from '../fx.js';
import {shake,shade,smoke,wet,iris} from './grit_a.js';import {fearFace} from './face_a.js';import {pool,grit,room} from './light_a.js';
export default {id:'s03',draw(c,u,k,d){
 const t2=onN(u,2),off=ease((u-.1)/1.2),br=Math.max(0,1-u/.42),turn=1-ease(u/.2),z=1.13+.12*ease(k),[sx,sy]=shake(u,1.3,5);
 const [q,g]=layer('s03');g.save();room(g,{x:-.3+.05*k,y:.1,zoom:1.5+.05*k,bri:.34,sat:.5,blur:7,flip:true});
 g.translate(W/2+sx+90*turn,H/2+sy);g.rotate(-.03+.05*turn);g.scale(z,z);g.translate(-745,-505+7*br*Math.sin(u*15));
 fearFace(g,{t:u,hairT:onN(u,3)*.8,mouth:.10*br+.02,open:1+.10*ease(u/.25),lx:lerp(.75,.95,ease(u/.2)),ly:.02,tremble:2.4*br*Math.sin(t2*92)});
 g.restore();grit(g,.45,{ox:-.4,oy:-.2,zoom:1.7});
 pool(g,{x:W*lerp(.40,.74,off),y:H*lerp(.36,.42,off),r:lerp(1150,840,off),hot:'#fff0e8',mid:mix('#d0705c','#8e6a64',off),dark:'#17121a',add:`rgba(255,52,28,${lerp(.62,.42,off)*(1+.06*noise(u*22,2))})`,ar:lerp(760,560,off)});
 c.drawImage(q,0,0);
 c.save();c.translate(W/2+sx+90*turn,H/2+sy);c.rotate(-.03+.05*turn);c.scale(z,z);c.translate(-745,-505);wet(c,[[900,330],[908,392],[930,470],[922,540],[886,596],[846,650],[822,720]],.06+.94*ease((u-.3)/1.15),{w:12,a:clamp((u-.2)/.2),col:'255,206,186'});c.restore();
 shade(c,W*lerp(-.15,.34,off),H*.42,W*lerp(.15,.60,off),H*.5,1.0*ease(u/.8));
 smoke(c,{t:u,a:.05,col:'84,80,90',n:7,v:26});dust(c,{t:u,count:34,color:'#a8a4a4',alpha:.26,seed:21});iris(c,W*.55,H*.45,H*.48,H*1.02,.85);
}};
