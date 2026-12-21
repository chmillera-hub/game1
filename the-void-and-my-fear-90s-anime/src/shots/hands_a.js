// Drawn stand-in for s01: gaunt adult hands on the alarm lever, seen from above the wrists. Hard two-tone light, deep blacks.
import {W,H,curve,ink,rnd,noise,lerp,layer} from '../lib.js';import {drawAlarm,alarmHandle} from '../props.js';
const P=(c,p)=>{c.beginPath();curve(c,p,true,.8);};
const K='#0a0708';
// one right hand; origin = middle of the bar under the hand; the arm runs down; warm = red light 0..1
export function hand(c,{x,y,s=1,flip=false,rot=0,red=0,strain=0,seed=1}={}){c.save();c.translate(x,y);c.rotate(rot);c.scale(flip?-s:s,s);
 const lit=red>.5?'#c4705c':'#a4988c',mid=red>.5?'#6b2620':'#5d5552',dk='#1d1516';
 const part=(p,sh,hi,lw=7)=>{P(c,p);c.fillStyle=mid;c.fill();c.save();P(c,p);c.clip();if(hi){P(c,hi);c.fillStyle=lit;c.fill();}if(sh){P(c,sh);c.fillStyle=dk;c.fill();}c.restore();P(c,p);c.lineWidth=lw;c.strokeStyle=K;c.lineJoin='round';c.stroke();};
 // sleeve, torn edge
 const tear=[];for(let i=0;i<=16;i++)tear.push([lerp(-118,122,i/16),398+(i%2?-1:1)*lerp(6,26,rnd(i+seed*7))+strain*3]);
 // forearm and wrist
 part([[-62,250],[-70,340],[-92,520],[110,520],[84,340],[66,250],[0,226]],[[10,240],[34,340],[20,540],[140,540],[110,300],[74,240]],[[-64,262],[-52,330],[-66,520],[-22,520],[-18,340],[-22,262]]);
 // back of the hand
 part([[-122,62],[-116,130],[-86,214],[-64,276],[0,292],[68,276],[90,206],[118,130],[124,70],[60,42],[-60,40]],[[52,60],[36,140],[50,220],[30,300],[120,300],[150,120],[130,50]],[[-118,60],[-110,130],[-80,214],[-58,270],[-34,262],[-34,180],[-50,120],[-40,62]]);
 // tendons and veins
 [[-88,84,-34,250],[-28,76,-10,250],[32,78,12,250],[88,92,34,248]].forEach(([a,b,d,e],i)=>{ink(c,[[a+7,b],[lerp(a,d,.5)+9+strain,lerp(b,e,.5)],[d+4,e]],7,K,.1,.7);ink(c,[[a-5,b+4],[lerp(a,d,.5)-4+strain,lerp(b,e,.5)],[d-4,e-30]],5,lit,.2,.7);});
 ink(c,[[-70,190],[-48,214],[-52,246],[-36,282],[-44,330]],4,'#3c2c33',.3,.5);ink(c,[[-48,214],[-20,200],[-8,172]],3.4,'#3c2c33',.3,.6);
 // thumb hooked under the bar
 part([[-104,150],[-144,112],[-158,66],[-148,34],[-124,30],[-112,62],[-90,100],[-74,150]],[[-116,34],[-116,72],[-88,112],[-70,160],[-56,96],[-104,24]],[[-142,42],[-152,68],[-134,108],[-124,104],[-140,68],[-130,44]]);
 // fingers folded over the bar: first joint towards us, then away over the top
 [[-91,64,60],[-30,68,64],[31,66,62],[89,58,56]].forEach(([fx,w,len],i)=>{const h=w/2,o=noise(i+seed,3)*4,T=-56-o;
  part([[fx-h,70],[fx-h-2,20],[fx-h+3,T+10],[fx-h*.4,T-8],[fx+h*.4,T-8],[fx+h-3,T+10],[fx+h+2,20],[fx+h,72],[fx,90]],[[fx+h*.25,T-20],[fx+h*.3,20],[fx+h*.1,60],[fx+h*.4,100],[fx+h+12,90],[fx+h+12,T-20]],[[fx-h,60],[fx-h+3,18],[fx-h+6,T+6],[fx-h*.3,T],[fx-h*.35,24],[fx-h*.1,56]],7);
  // knuckle: bony ridge, dirt in the folds
  P(c,[[fx-h*.55,56],[fx,44],[fx+h*.35,58],[fx,76]]);c.fillStyle=lit;c.fill();ink(c,[[fx-h*.6,80],[fx,90],[fx+h*.7,78]],6,K,.4,.4);ink(c,[[fx-h*.6,2],[fx,-5],[fx+h*.6,3]],4.5,K,.5,.5);ink(c,[[fx-h*.45,-8],[fx,-15],[fx+h*.4,-8]],3.2,K,.5,.5);});
 // pen hatching where the hand turns from the light
 c.save();P(c,[[-122,62],[-116,130],[-86,214],[-70,340],[84,340],[90,206],[118,130],[124,70],[60,42],[-60,40]]);c.clip();for(let i=0;i<46;i++){const X=14+i*2.6+20*rnd(i+seed),Y=70+250*rnd(i*2.7+seed),L=18+34*rnd(i*4.1);ink(c,[[X,Y],[X+L*.45,Y+L*.35],[X+L*.8,Y+L]],2.6,i%4?'rgba(10,6,8,.75)':'rgba(200,170,155,.25)',.3,.6);}for(let i=0;i<18;i++){const X=-110+70*rnd(i*3+seed),Y=90+220*rnd(i*1.7+seed);ink(c,[[X,Y],[X+16,Y+5]],2,'rgba(10,6,8,.5)',.4,.5);}c.restore();
 [[-91,60],[-30,68],[31,66],[89,58]].forEach(([fx,w],i)=>{for(let j=0;j<7;j++){const Y=-44+j*17;ink(c,[[fx+w*.02,Y],[fx+w*.2,Y+4],[fx+w*.4,Y+2]],2.6,'rgba(10,6,8,.7)',.4,.4);}
  ink(c,[[fx-w*.3,66],[fx-w*.05,60],[fx+w*.2,67]],3,'#7a2a22',.4,.4);});
 // cuts and grime
 for(let i=0;i<9;i++){const a=rnd(i*3+seed),b=rnd(i*5+seed);ink(c,[[-80+a*160,100+b*130],[-70+a*160+14,104+b*130+8]],2.6,i%3?'#2a1618':'#7d1a14',.4,.4);}
 // coat sleeve
 c.beginPath();tear.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.lineTo(230,900);c.lineTo(-230,900);c.closePath();c.fillStyle='#2b2b30';c.fill();c.lineWidth=8;c.strokeStyle=K;c.stroke();
 c.beginPath();c.moveTo(10,392);c.lineTo(124,396);c.lineTo(240,900);c.lineTo(40,900);c.closePath();c.fillStyle='#0e0d11';c.fill();
 [[-90,430,-130,620],[-50,420,-70,700],[-10,450,20,640]].forEach(([a,b,d,e])=>ink(c,[[a,b],[lerp(a,d,.4)+14,lerp(b,e,.5)],[d,e]],8,K,.2,.6));ink(c,[[-108,410],[-140,560],[-190,760]],9,red>.5?'#a8402e':'#75777c',.1,.7);
 for(let i=0;i<9;i++){const p=tear[i];ink(c,[p,[p[0]+6*noise(i,2),p[1]-26*rnd(i+3)]],2.4,'#4a4a50',.2,.8);}
 c.restore();}
// Whole stand-in picture: wall, alarm box, hands. pull 0..1
export function alarmScene(c,{pull=0,flash=0,t=0,strain=0,red=0}={}){
 const S=2.15,ax=W/2,ay=330;c.fillStyle='#101013';c.fillRect(0,0,W,H);
 {const w=c.createLinearGradient(0,0,W,H);w.addColorStop(0,'#24262b');w.addColorStop(1,'#0d0d10');c.fillStyle=w;c.fillRect(-500,-500,W+1000,H+1000);}
 const [q,g]=layer('alarm_a',W,H+400);drawAlarm(g,{x:ax,y:ay,scale:S,pull,flash,t,siren:false});
 c.save();c.filter=`saturate(.42) brightness(${.62+.15*red}) contrast(1.35)`;c.drawImage(q,0,0);c.restore();
 // rust runs, soot and scratches
 c.save();c.filter='blur(7px)';c.globalCompositeOperation='multiply';for(let i=0;i<34;i++){const x=rnd(i*3.7)*W,y=rnd(i*1.9)*H*.8,l=60+260*rnd(i*5),w=5+34*rnd(i*8);const k=c.createLinearGradient(0,y,0,y+l);k.addColorStop(0,'rgba(92,44,22,.7)');k.addColorStop(1,'rgba(60,40,34,0)');c.fillStyle=k;c.fillRect(x,y,w,l);}c.restore();
 for(let i=0;i<60;i++){const x=rnd(i*2.3+5)*W,y=rnd(i*4.1+5)*H,a=-.5+rnd(i);ink(c,[[x,y],[x+Math.cos(a)*40*rnd(i*6),y+Math.sin(a)*40]],1.6,i%2?'rgba(170,165,160,.3)':'rgba(0,0,0,.6)',.4,.4);}
 const h=alarmHandle({x:ax,y:ay,scale:S,pull});const hs=1.02+.1*pull;
 for(const f of [0,1]){c.save();c.globalAlpha=.6;c.filter='blur(16px)';c.fillStyle='#000';c.beginPath();c.ellipse(h.x+(f?1:-1)*150+24,h.y+110,170,190,0,0,7);c.fill();c.restore();}
 hand(c,{x:h.x+166,y:h.y+strain,s:hs,rot:-.10,red,strain,seed:2});hand(c,{x:h.x-168,y:h.y-strain,s:hs,flip:true,rot:.10,red,strain,seed:5});
 return h;}
