// s11: scale and silence. Fear on its knees before the giant; at 1.9 it leans down and its shadow slides over Fear.
import {W,H,clamp,lerp,ease,noise,onN,rnd,curve,layer,ink} from '../lib.js';import {plate} from '../plate.js';import {dust,vignette,glow} from '../fx.js';import {smoke,shape,shade,loud,metal,kneel,wall} from './s08_11_kit.js';
const P=(c,p,col)=>{c.beginPath();curve(c,p,true,.9);c.fillStyle=col;c.fill();};
// the giant, seen half from the side, facing left; b = how far it has bent down
function giant(c,t,b){const n=(i,a=5)=>noise(t*.55,i)*a;const [L,l]=layer('b8giant');l.translate(1180,1080);l.scale(.9,.9);l.translate(-1180,-1080);
  // cloak and legs stay, the upper body turns round the hip
  l.save();P(l,[[850+n(1),1120],[812+n(2),860],[830+n(3),640],[880,470],[1010,350],[1300,340],[1520,520],[1600,1120]],'#040506');
  l.translate(1130,700);l.rotate(-.5*b);l.scale(1+.1*b,1+.1*b);l.translate(-1130,-700);
  P(l,[[838+n(4),760],[806+n(5),560],[828,400],[880,290],[960,220],[1090,190],[1230,215],[1370,310],[1470,480],[1500,760],[1200,860]],'#040506');
  l.translate(1010,250);l.rotate(-.3*b);l.translate(-1010,-250);
  // the hood: long peak, drooping rim
  P(l,[[846,318],[812+n(6,3),232],[806+n(7,3),130],[842,28],[920,-52],[1030,-74],[1140,-20],[1214,90],[1250,230],[1200,340],[1040,370],[920,364]],'#0b0e11');l.save();l.filter='blur(7px)';ink(l,[[900,-34],[1010,-40],[1120,20],[1190,120],[1210,250]],34,'#171d23',.3,.3);ink(l,[[1000,-10],[1090,90],[1110,230],[1060,340]],22,'#030405',.3,.3);l.restore();ink(l,[[874,2],[936,60],[968,150],[960,250],[910,350]],17,'#2c353d',.3,.3);P(l,[[850,330],[812,240],[806,134],[838,40],[876,14],[926,66],[954,150],[944,250],[900,346]],'#000000');
  l.restore();
  // cloth: worn weave and long folds, only just visible
  l.save();l.globalCompositeOperation='source-atop';l.save();l.translate(1130,700);l.rotate(-.5*b);l.translate(-1130,-700);l.filter='blur(5px)';for(let i=0;i<17;i++){const x=850+i*40,s=rnd(i*3);ink(l,[[1000+i*14,260+90*s],[x+20*s,480],[x-6+n(i,8),760],[x+n(i+9,14),1150]],7+22*s,i%2?'#0e1216':'#000',.4,.2);}
  l.filter='blur(9px)';ink(l,[[840,300],[822,210],[832,110],[880,20]],26,'#1d242b',.4,.4);ink(l,[[846,420],[816,560],[838,740]],22,'#20272e',.4,.4);l.filter='none';l.restore();
  l.globalCompositeOperation='source-atop';l.globalAlpha=.1;l.fillStyle=l.createPattern(metal('cloth',{rust:-.6,seed:21}),'repeat');l.fillRect(600,-200,1000,1400);l.restore();
  c.save();c.globalCompositeOperation='screen';c.filter='blur(24px) brightness(0) invert(.27)';c.drawImage(L,-9,-7);c.restore();c.save();c.filter='blur(1.6px)';c.drawImage(L,0,0);c.restore();}
export default {id:'s11',draw(c,u,k){const q=onN(u,2),b=ease((u-1.9)/1.25),v=loud('l11',22.7+q);
  c.save();const z=1.03+.035*k;c.translate(W*.4,H*.86);c.scale(z,z);c.translate(-W*.4+4*noise(u*.6,1),-H*.86+3*noise(u*.7,2));
  // hall: wet concrete, a cold light somewhere behind the giant
  c.drawImage(wall(),-60,-60,W+120,H+120);glow(c,560,330,900,'#8ea1ae',lerp(.75,.45,b)+.03*noise(u*2,4));glow(c,1000,250,760,'#8397a6',.6);
  smoke(c,{t:u,y:560,h:700,n:14,a:.1,col:'150,168,180',v:20});
  giant(c,q,b);
  // floor light Fear kneels in, eaten by the shadow
  c.save();c.globalCompositeOperation='screen';c.filter='blur(18px)';c.fillStyle='#75818a';c.globalAlpha=.42*(1-.7*b);c.beginPath();c.ellipse(400,905,330,36,0,0,7);c.fill();c.restore();
  kneel(c,q,b,v);
  c.save();c.globalCompositeOperation='multiply';c.filter='blur(46px)';c.fillStyle='#07080a';c.globalAlpha=.8*ease(b*1.15);const e=lerp(1500,130,b);c.beginPath();c.moveTo(e+260,560);c.lineTo(e-120,H+200);c.lineTo(1900,H+200);c.lineTo(1900,560);c.fill();c.restore();
  smoke(c,{t:u,y:960,h:140,n:18,a:.13,col:'112,126,138'});c.restore();
  dust(c,{t:u,count:46,color:'#aab6bf',alpha:.32});vignette(c,.75);}};
