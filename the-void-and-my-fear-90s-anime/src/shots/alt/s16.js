// A gentle push: the starry hand on Fear's back, a lurch into warm light, then the face, looking back with the start of a smile.
import {W,H,lerp,ease,easeOut,easeIn,onN,noise,rnd,clamp,curve,ink,layer} from '../../lib.js';import {dust,glow} from '../../fx.js';import {drawVoidHand} from '../../void.js';
import {pool,grit,room} from '../light_a.js';import {smoke,iris,shake,shade} from '../grit_a.js';import {fearFace,lock,F,clip,K} from './others_kit.js';
// Fear from behind, slightly turned to the right. Head centre 0,0; crown -190, collar 190.
function back(g,h){const P=[[-560,1000],[-520,560],[-450,360],[-300,262],[-110,205],[120,200],[300,250],[430,340],[490,540],[540,1000]];
 F(g,P,'#33343a',.7);clip(g,P,()=>{F(g,[[150,190],[330,240],[470,340],[560,1000],[330,1000],[380,560],[300,360]],'#6d6a68');F(g,[[-600,1000],[-540,400],[-340,240],[-200,250],[-330,420],[-300,700],[-360,1000]],'#141419');F(g,[[-60,300],[20,420],[-10,700],[20,1000],[-90,1000],[-80,640]],'#17171c');
  for(const p of [[[10,250],[24,520],[10,980]],[[-330,330],[-280,520],[-320,800]],[[330,330],[290,520],[330,820]],[[-240,290],[-170,420],[-60,470]],[[230,290],[180,400],[60,450]],[[-200,520],[-120,600],[-30,610]],[[250,560],[160,640],[40,660]],[[400,420],[420,600],[400,760]],[[-200,700],[-110,800],[-40,820]]])ink(g,p,9,K,.25,.5);
  for(let i=0;i<90;i++){const X=lerp(-480,470,rnd(i*3)),Y=lerp(280,980,rnd(i*7));ink(g,[[X,Y],[X-8,Y+26],[X-4,Y+60]],3.4,i%4?'rgba(5,4,7,.55)':'rgba(190,170,150,.25)',.4,.6);}
  // tears in the cloth with loose threads
  for(const [x,y,r] of [[-150,400,.5],[210,480,-.4],[90,720,.2]]){g.save();g.translate(x,y);g.rotate(r);F(g,[[-60,0],[-10,-14],[56,-4],[20,12],[-24,16]],'#060508');for(let i=0;i<8;i++)ink(g,[[-46+i*13,-10],[-42+i*13,4],[-48+i*13,16]],2.4,'#9b9288',.3,.5);g.restore();}});
 g.beginPath();curve(g,P,false,.7);g.lineWidth=9;g.strokeStyle=K;g.stroke();ink(g,[[190,214],[310,252],[434,342],[494,540],[520,800]],13,'#e0a068',.3,.5);
 // hair behind, then scarf, then hair falling over it
 const S=[[-196,120],[-226,200],[-150,282],[0,306],[160,276],[218,190],[180,112],[60,150],[-80,154]];
 F(g,[[60,-40],[110,0],[118,80],[90,170],[0,180],[0,0]],'#3a2c2a');
 F(g,S,'#5d481c');clip(g,S,()=>{F(g,[[90,110],[230,90],[230,250],[100,300],[60,230]],'#a5803a');F(g,[[-240,110],[-130,150],[-90,230],[-160,320],[-260,260]],'#1c150c');for(let i=0;i<13;i++)ink(g,[[-190+i*32,120],[-160+i*28,200],[-170+i*28,300]],i%3?6:11,K,.3,.4);});ink(g,[...S.slice(0,7)],8,K,.2,.2);
 F(g,[[-120,250],[-40,280],[-50,420],[-100,560],[-190,540],[-150,400]],'#5d481c');F(g,[[-120,260],[-96,290],[-130,420],[-160,550],[-196,540],[-160,400]],'#1c150c');for(let i=0;i<9;i++)ink(g,[[-186+i*11,530],[-190+i*11+noise(h*2,i)*10,570],[-196+i*11+noise(h*2,i)*16,606]],5,'#7d6229',.2,.6);ink(g,[[-60,290],[-66,420],[-110,550]],6,K);
 F(g,[[-150,-40],[-120,-150],[-20,-200],[80,-186],[146,-100],[150,20],[126,120],[60,170],[-60,176],[-140,110]],'#2a2b30');
 // ear and the edge of the cheek, on the light side
 F(g,[[118,-30],[146,-46],[158,-8],[146,44],[122,52]],'#b3907c');ink(g,[[126,-34],[148,-40],[156,-6],[144,42]],6,K);ink(g,[[132,-18],[144,-10],[136,26]],4,'#4a322c');
 for(let i=0;i<120;i++){const u=rnd(i*2.7+1),w=noise(h*(1.1+rnd(i)),i%11)*12,x=lerp(-168,166,u),y=lerp(20,205,rnd(i*5.3))-60*Math.abs(u-.5);const br=u>.62;lock(g,[-10+60*(rnd(i)-.5)+x*.25,-176+40*rnd(i*3)],[x+w,y],18+30*rnd(i*2),br?['#e6dccb','#b4a898','#6f6a68','#cbbfae'][i%4]:u>.3?['#8d8b8a','#55565b','#a9a5a0','#2a2b30'][i%4]:['#3c3d43','#1c1c21','#5c5d62','#2a2b30'][i%4],u<.5?.2:-.2);}
 for(let i=0;i<10;i++){const a=lerp(-2.8,-.3,rnd(i*3));ink(g,[[Math.cos(a)*150,-40+Math.sin(a)*150],[Math.cos(a+.2)*190,-40+Math.sin(a+.2)*182],[Math.cos(a+.45)*200+noise(h*2,i)*10,-40+Math.sin(a+.45)*180]],5,'#c9bba8',.3,.7);}
 for(let i=0;i<6;i++){const a=-1.2+i*.24,R=162-6*(i%2);ink(g,[0,.08,.16,.25].map(v=>[Math.cos(a+v)*R,-24+Math.sin(a+v)*(R+8)]),7,'#f0b478',.45,.5);}
}
// the hand is drawn once per pose (fingers bent, fingers flat) and moved as a cel
const HC={};function handCel(p){if(!HC[p]){const a=document.createElement('canvas');a.width=1400;a.height=1200;drawVoidHand(a.getContext('2d'),{x:300,y:600,scale:1.95,pose:'push',curl:p?-.06:.12,galaxy:.6,rim:{color:'#c8b8a8',side:1,amount:.7},t:1,sleeve:1100});const b=HC[p]=document.createElement('canvas');b.width=1400;b.height=1200;const g=b.getContext('2d');g.filter='saturate(.42) brightness(1.25) contrast(1.1)';g.drawImage(a,0,0);}return HC[p];}
const T=.9,CUT=1.35;
export default {id:'s16',draw(c,u,k,d){const q2=onN(u,2),h=onN(u,3),[q,g]=layer('s16o');g.save();
 if(u<CUT){const hit=easeOut((q2-T)/.34),sk=u>=T?Math.exp(-(u-T)*8):0,a=ease((q2-.02)/(T-.06)),[sx,sy]=shake(u,2,16),w=ease((u-.7)/.6);
  room(g,{x:.35+.06*hit,y:.1,zoom:1.5,bri:.62+.3*w,sat:.6,blur:7,name:'p_deck.jpg'});shade(g,0,0,W*.75,0,.85);glow(g,W*1.02,H*.38,1000,'#dc8a42',.45+.4*w);
  g.translate(W/2+sx+16*sk*Math.sin(u*70),H/2+sy+10*sk*Math.cos(u*61));g.scale(1.03+.05*hit,1.03+.05*hit);g.translate(-W/2,-H/2);
  g.save();g.translate(790+215*hit,430+44*Math.sin(hit*Math.PI*.7)+3*noise(q2*8,2)*(1-hit));g.rotate(.03+.17*hit);g.scale(1.12+.03*hit,1.12-.03*hit);back(g,h*(1+2*hit));g.restore();
  g.save();g.translate(lerp(-1080,-215,a)+190*hit-50*ease((u-1.12)/.3),785+8*noise(u,5));g.rotate(-.06+.05*hit);g.drawImage(handCel(q2>T-.1?1:0),-300,-600);g.restore();
  g.restore();grit(g,.45,{name:'p_deck.jpg',zoom:1.6});pool(g,{x:W*lerp(.72,.78,w),y:H*.40,r:1250,hot:'#fff2e2',mid:'#d9b99c',dark:'#2a2226',add:`rgba(255,150,64,${.18+.24*w})`,ar:900});
 }else{const v=u-CUT,e=ease(v/.75),sm=ease((onN(v,2)-.08)/.34),st=Math.exp(-v*7),[sx,sy]=shake(u,2,3);
  room(g,{x:.5,y:.1,zoom:1.7,bri:.8,sat:.6,blur:9,name:'p_deck.jpg',flip:true});glow(g,W*1.0,H*.35,1050,'#e0904a',.7);
  g.translate(W/2+sx-46*st,H/2+sy+10*st);g.rotate(.05-.05*e);g.scale(-(1.06+.05*e),1.06+.05*e);g.translate(-760,-520);
  fearFace(g,{t:u,hairT:h*1.6,mouth:.07*(1-sm)+.015,open:lerp(.98,.72,sm),lx:lerp(.95,.55,e),ly:.05,smile:sm*.85,tremble:0});g.restore();
  grit(g,.4,{name:'p_deck.jpg',zoom:1.6});pool(g,{x:W*.62,y:H*.45,r:1250,hot:'#fff4e6',mid:'#e6c4a4',dark:'#3a2a28',add:'rgba(255,150,70,.42)',ar:950});shade(g,-W*.1,0,W*.38,0,.75);}
 c.drawImage(q,0,0);smoke(c,{t:u,a:.05,col:'190,120,70',n:7,v:40});dust(c,{t:u*1.5,count:44,color:'#e0b88c',alpha:.32,seed:16});iris(c,W*.55,H*.45,H*.58,H*1.08,.75);
}};
