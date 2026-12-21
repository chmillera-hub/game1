// s09: the narrator walks away while a black hand comes down behind; the lock is turned; the door lets the light in.
import {W,H,clamp,lerp,ease,easeOut,rnd,noise,onN,layer,curve,ink} from '../lib.js';import {dust,vignette,glow,rgba} from '../fx.js';import {drawVoidHand} from '../void.js';import {strand,kneel,wall,oldLock,gate,bar,smoke,shape,shade,metal} from './s08_11_kit.js';
const path=(c,p,k=.6)=>{c.beginPath();curve(c,p,true,k);};const P=(c,p,col,k)=>{path(c,p,k);c.fillStyle=col;c.fill();};const soft=(c,b,f)=>{c.save();c.filter=`blur(${b}px)`;f();c.restore();};
// the narrator from behind: dark hair, navy jacket, hands in the pockets
function back(c,q,sway){const [Q,l]=layer('b9n');const n=(i,a)=>noise(q*1.6,i)*a;
  const J=[[430,480],[330,520],[226,560],[160,640],[120,800],[70,980],[60,1300],[960,1300],[930,1000],[880,800],[850,650],[790,565],[690,520],[590,480]];
  P(l,[[440,380],[580,380],[600,500],[510,540],[420,500]],'#473a36');soft(l,8,()=>P(l,[[510,380],[600,380],[610,520],[530,540]],'#150f10'));
  P(l,[[424,476],[508,452],[596,476],[604,520],[510,540],[416,520]],'#8d8f92');soft(l,6,()=>P(l,[[520,440],[610,470],[616,530],[530,540]],'#1b1d22'));
  P(l,J,'#1b2230');l.save();path(l,J);l.clip();soft(l,20,()=>{P(l,[[560,470],[800,560],[960,800],[990,1300],[600,1300],[540,900]],'#07090d');ink(l,[[420,500],[330,540],[230,590],[176,680]],26,'#475468');ink(l,[[170,700],[140,860],[112,1100]],20,'#36425a');});soft(l,6,()=>{ink(l,[[508,530],[514,760],[508,1240]],12,'#06080c');for(const [x,d] of [[330,40],[400,-30],[640,36],[720,-26]])ink(l,[[x+n(x,6),640],[x+d+n(x+1,8),820],[x+d*.3,1040],[x+d,1260]],14,'#090c12',.4,.4);ink(l,[[262,700],[250,880],[276,1090],[262,1250]],22,'#05070a',.3,.3);ink(l,[[790,690],[810,880],[780,1090]],22,'#040507',.3,.3);ink(l,[[300,700],[296,860],[318,1000]],9,'#38455c',.4,.4);});ink(l,[[508,530],[512,700],[508,1240]],3,'#020305');ink(l,[[404,512],[452,540],[508,548],[570,540],[616,512]],5,'#04060a');l.restore();
  // head: hair moves with the step
  P(l,[[398,310],[396,220],[430,150],[510,118],[596,148],[630,220],[624,320],[600,400],[560,436],[510,444],[460,436],[420,396]],'#0e0a09');P(l,[[386,318],[397,306],[407,332],[406,372],[395,366]],'#54443d');
  for(let i=0;i<520;i++){const f=rnd(i*1.7),a=f*6.283,r=Math.sqrt(rnd(i*2.9)),cx=Math.cos(a)*r,cy=Math.sin(a)*r,X=512+cx*108,Y=250+cy*134,len=(44+70*rnd(i*3.3))*(1-.35*Math.abs(cx)),dir=Math.atan2(cy*.35+1,cx*.75)+(rnd(i*6)-.5)*1.1,w=n(i*.21,9)+sway*6,lit=clamp(.55-cx*.6-cy*.35+.45*(rnd(i*4)-.5)),g=lerp(9,34,lit*lit);strand(l,[[X-Math.cos(dir)*18,Y-Math.sin(dir)*18],[X,Y],[X+Math.cos(dir)*len*.6+w*.4,Y+Math.sin(dir)*len*.5],[X+Math.cos(dir)*len+w,Y+Math.sin(dir)*len+10]],7+9*rnd(i*5),`rgb(${g|0},${g*.82|0},${g*.72|0})`);}
  l.globalCompositeOperation='source-atop';l.globalAlpha=.03;l.fillStyle=l.createPattern(metal('cloth',{rust:-3,base:[96,100,104],seed:21}),'repeat');l.fillRect(0,0,W,1300);l.globalAlpha=1;
  return Q;}
function walk(c,u){const st=u*Math.PI*2*.98,bob=Math.abs(Math.sin(st)),q=onN(u,2),f=ease((u-.3)/1.15);c.save();const z=1+.035*u;c.translate(W/2,H/2);c.scale(z,z);c.rotate(.003*Math.sin(st));c.translate(-W/2+6*noise(u*.7,1),-H/2-5*bob);
  c.drawImage(wall(),-80-10*u,-60,W+160,H+120);shade(c,0,0,W,0,[[0,'#30363c'],[.55,'#8c969e'],[1,'#7b858d']]);
  // the cell at the end of the room: cold light, Fear on the floor, the bars
  c.save();c.translate(-22*u,0);c.fillStyle='#040506';c.fillRect(850,230,500,600);const g=c.createRadialGradient(1100,300,20,1100,520,470);g.addColorStop(0,'#8396a2');g.addColorStop(.5,'#3c4750');g.addColorStop(1,'#0b0e10');c.fillStyle=g;c.fillRect(866,246,468,574);soft(c,14,()=>{c.fillStyle='#0a0c0e';c.fillRect(866,760,468,60);c.fillStyle='#7f8f9888';c.beginPath();c.ellipse(1100,800,170,16,0,0,7);c.fill();});
  kneel(c,q,.9,0,1130,806,.86);
  // the hand's shadow comes down over the light
  const [L,l]=layer('b9sh');drawVoidHand(l,{x:1160+16*noise(q*1.4,3),y:lerp(-330,175,f),scale:1.02,rot:Math.PI/2+.1,pose:'open',curl:.2+.45*f,t:q,rim:{amount:0},sleeve:900});c.save();c.filter='blur(7px) brightness(0)';c.globalAlpha=.9;c.drawImage(L,0,0);c.restore();
  c.save();c.translate(850,190);c.scale(.36,.62);gate(c,{n:6,w:44,gap:250,edgeA:.5,rails:[60,1010]});c.restore();c.restore();
  smoke(c,{t:u,y:850,h:160,n:16,a:.12,col:'110,124,134'});
  const Q=back(c,q,Math.sin(st)),dx=-40-26*u+7*Math.sin(st),dy=30-14*bob+10*u;c.save();c.filter='blur(30px) brightness(0)';c.globalAlpha=.7;c.drawImage(Q,dx+30,dy);c.restore();
  // cold rim from the cell light on its right edge, hair and shoulder
  const [E,e]=layer('b9e');e.drawImage(Q,0,0);e.globalCompositeOperation='destination-out';e.filter='blur(3px)';e.drawImage(Q,-8,4);e.filter='none';e.globalCompositeOperation='source-in';e.fillStyle='#93a9b8';e.fillRect(0,0,W,H);c.drawImage(Q,dx,dy);c.save();c.globalCompositeOperation='screen';c.globalAlpha=.7-.5*f;c.drawImage(E,dx,dy);c.restore();c.restore();
  dust(c,{t:u,count:30,color:'#aeb8c0',alpha:.28});vignette(c,.8);}
function lock(c,u){const open=ease((u-2.62)/.17),q=onN(u,2),a=u-2.75,jolt=a>0?Math.exp(-a*16)*12*noise(u*30,3):0,z=1+.09*(u-1.7);
  c.save();c.fillStyle='#050506';c.fillRect(0,0,W,H);c.translate(W/2+jolt,H/2+jolt*.6);c.rotate(-.045);c.scale(z,z);c.translate(-W/2,-H/2);
  for(const x of [130,1060,1380])bar(c,x,120,{edgeA:.7,seed:x});
  c.save();c.translate(640,480);oldLock(c,open);c.restore();
  // finger comes in from the right, touches the key plate and turns it
  const inn=easeOut((u-1.75)/.55),[M,m]=layer('b8hand');drawVoidHand(m,{x:lerp(2050,1290,inn)-165*open,y:lerp(1300,880,inn)-78*open,scale:1.42,rot:.5-.06*open,flip:true,pose:'point',curl:.05*noise(q*2,1)+.12*open,t:q,rim:{color:'#9fb0bd',amount:.6,side:1}});c.save();c.shadowColor='#000';c.shadowBlur=50;c.shadowOffsetX=-24;c.shadowOffsetY=44;c.filter='saturate(.2) contrast(1.5) brightness(.85)';c.drawImage(M,0,0);c.restore();c.restore();
  shade(c,0,0,W,H,[[0,'#ffffff'],[.55,'#d8d0c8'],[1,'#4a403a']]);const g=a>0?Math.exp(-a*9):0;if(g>.02){glow(c,1040,410,380*g+40,'#c9dcea',.75*g);c.save();c.globalCompositeOperation='screen';c.globalAlpha=g;c.fillStyle='#e8f2fa';c.beginPath();c.ellipse(1040,410,520*g,3,-.05,0,7);c.fill();c.restore();}
  smoke(c,{t:u,y:900,a:.05});dust(c,{t:u,count:26,color:'#c2b7a8',alpha:.25});c.save();c.globalCompositeOperation='color-dodge';c.fillStyle='#3a3a3a';c.fillRect(0,0,W,H);c.restore();vignette(c,.85);}
function open(c,u){const v=u-3,o=easeOut(v/.7),q=onN(u,2);c.save();const z=1.02+.05*v;c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2+4*noise(u,1),-H/2);
  c.drawImage(wall(),-60,-60,W+120,H+120);c.save();c.globalCompositeOperation='multiply';const d=Math.round(lerp(70,120,o));c.fillStyle=`rgb(${d},${d+3},${d+6})`;c.fillRect(-60,-60,W+120,H+120);c.restore();
  // the shaft: from the open door, upper right, down to the floor
  const beam=(a,b,al)=>{c.save();c.globalCompositeOperation='screen';c.filter=`blur(${b}px)`;const g=c.createLinearGradient(1350,-40,560,930);g.addColorStop(0,`rgba(214,220,214,${al*o})`);g.addColorStop(1,`rgba(140,156,166,${al*.35*o})`);c.fillStyle=g;c.beginPath();c.moveTo(1230,-80);c.lineTo(1520,-80);c.lineTo(lerp(820,980,o)+a,905);c.lineTo(lerp(760,330,o)-a,905);c.fill();c.restore();};beam(40,34,.38);beam(-50,14,.22);
  c.save();c.globalCompositeOperation='screen';c.filter='blur(16px)';c.fillStyle=`rgba(170,180,182,${.55*o})`;c.beginPath();c.ellipse(655,915,lerp(40,350,o),38,0,0,7);c.fill();c.restore();
  soft(c,12,()=>{c.globalAlpha=.8*o;P(c,[[640,914],[560,900],[300,916],[180,936],[330,950],[600,936]],'#020303');});
  const [K,l]=layer('b9k');kneel(l,q,.15*(1-o),0,660,908,1.5);l.globalCompositeOperation='source-atop';let kg=l.createLinearGradient(800,560,520,900);kg.addColorStop(0,'#cfd6d638');kg.addColorStop(.3,'#00000022');kg.addColorStop(1,'#020304cc');l.fillStyle=kg;l.fillRect(0,0,W,H);l.globalAlpha=.07;l.fillStyle=l.createPattern(metal('cloth',{rust:-3,base:[96,100,104],seed:21}),'repeat');l.fillRect(0,0,W,H);c.save();c.filter=`brightness(${lerp(.6,1.25,o)})`;c.drawImage(K,0,0);c.restore();c.restore();
  // the gate swings away to the left, very close to the lens
  c.save();c.translate(-60,0);c.transform(Math.max(.05,Math.cos(o*1.42)),.16*Math.sin(o*1.42),0,1,0,-60*o);gate(c,{n:6,edgeA:.6});c.restore();
  smoke(c,{t:u,y:950,a:.08});dust(c,{t:u,count:70,color:'#dfe0d2',alpha:.5*o});vignette(c,.8);}
export default {id:'s09',draw(c,u){if(u<1.7)walk(c,u);else if(u<3)lock(c,u);else open(c,u);}};
