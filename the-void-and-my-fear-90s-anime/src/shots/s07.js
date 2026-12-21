// The narrator kneels and reaches out. Quiet: slow alarm pulse behind, the hand drifts closer.
import {W,H,clamp,lerp,ease,onN,noise,layer,ink} from '../lib.js';import {dust,glow} from '../fx.js';
import {shake,smoke,iris} from './grit_a.js';import {narrator,openHand} from './face_a.js';import {pool,grit,room} from './light_a.js';
let L=null;fetch('/audio/lines.json').then(r=>r.json()).then(j=>{L=(Array.isArray(j)?j:j.lines||Object.values(j)).find(x=>(x.id||x.name)==='l06')||null;}).catch(()=>{});
export default {id:'s07',draw(c,u,k,d){
 const T=10.10+u,t2=onN(u,2),t3=onN(u,3),e=ease(k*1.05),pu=Math.pow(.5+.5*Math.sin(u*2.4-.7),2),[sx,sy]=shake(u*.5,3,7),br=Math.sin(u*2.2);
 const ld=L&&L.loudness?(L.loudness[Math.floor((t2+10.10-L.start)*24)]||0):(u>.3&&u<2.3?.5+.5*noise(t2*8,3):0);
 const [q,g]=layer('s07');g.save();room(g,{x:.1+.10*k,y:-.35,zoom:1.3+.03*k,bri:.62,sat:.6,blur:4});g.save();glow(g,W*.80+20*k,H*.20,520,'#d42a18',.25+.65*pu);glow(g,W*.80+20*k,H*.20,90,'#ffb49a',.2+.7*pu);g.restore();
 g.save();const z=1.16+.035*k;g.translate(W*.5+sx,H*.5+sy);g.scale(z,z);g.translate(-745+8*k,-505);narrator(g,{t:u,hairT:t2*.8,bow:.03*ease((u-.3)/1.6),br,talk:clamp(ld)});g.restore();
 // the arm: a heavy sleeve from the shoulder to the cuff, foreshortened towards us
 g.save();g.translate(sx*1.5,sy*1.5);const AR=[[470,452],[560,432],[640,470],[700,560],[716,690],[690,840],[600,900],[520,830],[470,700],[430,560]];
 const curveP=(P)=>{g.beginPath();const n=P.length;let m=[(P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2];g.moveTo(...m);for(let i=0;i<n;i++){const q=P[(i+1)%n],e=[(P[i][0]+q[0])/2,(P[i][1]+q[1])/2];g.quadraticCurveTo(P[i][0],P[i][1],e[0],e[1]);}g.closePath();};
 curveP(AR);g.fillStyle='#1f2637';g.fill();g.save();curveP(AR);g.clip();curveP([[430,440],[560,410],[610,470],[590,600],[600,760],[540,900],[400,800],[400,560]]);g.fillStyle='#2f3a52';g.fill();curveP([[660,470],[760,560],[760,900],[600,930],[640,760],[650,620]]);g.fillStyle='#0a0c14';g.fill();
 for(const f of [[[520,470],[570,520],[580,610]],[[600,470],[630,560],[618,660]],[[500,600],[560,660],[650,670]],[[520,700],[590,760],[680,760]],[[640,520],[668,640],[650,760]]])ink(g,f,9,'#07070b',.2,.5);g.restore();
 curveP(AR);g.lineWidth=7;g.strokeStyle='#07070b';g.stroke();ink(g,[[452,520],[486,458],[566,438],[640,474]],7,'#7482a0',.3,.4);g.restore();
 g.save();g.translate(sx*2,sy*2);openHand(g,{x:lerp(415,435,e)+3*noise(t3*1.5,1),y:lerp(700,705,e)+4*noise(t3*1.2,2),s:lerp(1.0,1.26,e),t:t2,rot:.40-.05*e});g.restore();g.restore();
 grit(g,.5,{ox:.4,oy:.2,zoom:1.6});
 pool(g,{x:W*.36,y:H*.42,r:1080,hot:'#fff0e4',mid:'#a59c9c',dark:'#1c1a24',add:'rgba(150,120,110,.22)'});
 pool(g,{x:W*.86,y:H*.22,r:1500,hot:'#ffffff',mid:'#ffffff',dark:'#d8d2da',add:`rgba(230,44,26,${.10+.5*pu})`,ar:900});
 c.drawImage(q,0,0);smoke(c,{t:u,a:.05+.05*pu,col:'120,40,30',n:9,v:30});dust(c,{t:u,count:50,color:'#c8a89a',alpha:.3,seed:33});iris(c,W*.48,H*.48,H*.52,H*1.04,.8);
}};
