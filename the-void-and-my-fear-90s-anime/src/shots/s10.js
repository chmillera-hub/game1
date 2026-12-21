// s10: the peak. Fear screams, eyes crushed shut, head thrown back in the red alarm light; tears, hand-held camera.
import {W,H,clamp,lerp,ease,noise,onN,rnd,curve,layer,ink} from '../lib.js';import {dust,vignette,glow} from '../fx.js';import {tear,smoke,loud,shade,metal,strand} from './s08_11_kit.js';
const path=(c,p,k=.9)=>{c.beginPath();curve(c,p,true,k);};const P=(c,p,col,k)=>{path(c,p,k);c.fillStyle=col;c.fill();};
const soft=(c,b,f)=>{c.save();c.filter=`blur(${b}px)`;f();c.restore();};
const HEAD=[[560,120],[720,150],[812,232],[846,318],[852,356],[838,392],[846,424],[884,474],[932,528],[940,552],[918,572],[884,580],[890,604],[906,634],[892,660],[856,654],[800,640],[744,662],[704,712],[640,760],[560,800],[430,760],[330,560],[360,300]];
const JAW=[[560,560],[650,640],[700,700],[742,768],[800,812],[850,816],[868,838],[858,864],[838,880],[858,914],[852,956],[812,992],[748,996],[660,950],[560,880],[480,780],[480,640]];
export default {id:'s10',draw(c,u,k){const q=onN(u,2),v=loud('l09',20+q),L=loud('l09',20+u),aft=ease((u-1.58)/.3),sob=aft*(.35+.35*Math.sin(q*17)),open=clamp(.14+.95*v*(1-aft)+.42*sob+.35*Math.max(0,1-Math.abs(u-.2)/.2)),j=lerp(-.2,.13,open);
  const sw=((u+.12)/.92)%1,beam=Math.pow(Math.max(0,Math.sin(sw*Math.PI)),1.6);                     // the turning alarm light
  c.save();c.fillStyle='#070506';c.fillRect(0,0,W,H);
  const z=1.02+.1*ease(u/1.6)+.012*L;c.translate(W/2+16*noise(u*2.7,1)+9*noise(u*11,2)*(.3+L),H/2+13*noise(u*3,3)+9*noise(u*12,4)*(.3+L));c.rotate(-.02+.014*noise(u*1.8,5));c.scale(z,z);c.translate(-W/2,-H/2);
  // behind: smoke lit red by the lamp
  soft(c,30,()=>{glow(c,1180,420,900,'#b3200f',.34+.5*beam);glow(c,1330,300,420,'#ff6a3c',.12+.4*beam);});smoke(c,{t:u*2.4,y:520,h:1000,n:18,a:.16,col:'46,14,12',v:60});smoke(c,{t:u*2,y:700,h:700,n:10,a:.2,col:'8,6,7',v:40});
  const sh=(.35+.65*Math.max(v,sob)),hx=noise(q*19,6)*4*sh,hy=noise(q*21,7)*4*sh;
  const xf=l=>{l.translate(680+hx,505+hy);l.rotate(-.24-.05*open+.012*noise(q*9,3));l.scale(1.08,1.08);l.translate(-690,-560);};const [Q,l]=layer('b10');xf(l);const [C,cl]=layer('b10c');xf(cl);
  // neck, collar, scarf
  P(l,[[400,640],[560,820],[660,930],[700,1010],[716,1130],[760,1300],[200,1300],[250,900]],'#4d3d39');
  l.save();path(l,[[400,640],[560,820],[660,930],[700,1010],[716,1130],[760,1300],[200,1300],[250,900]]);l.clip();soft(l,16,()=>{ink(l,[[520,820],[600,960],[640,1180]],60,'#1a1213');ink(l,[[640,930],[670,1010],[680,1120]],26,'#1d1314');ink(l,[[600,900],[656,1010],[672,1130]],12+6*v,'#8a6c62');});l.restore();
  // mouth: dark throat, tongue, teeth
  soft(cl,5,()=>P(cl,[[620,640],[760,620],[872,640],[846,700],[826,745],[834,830],[780,900],[680,860]],'#090304'));
  const jaw=(f,l0=l)=>{l0.save();l0.translate(520,610);l0.rotate(j);l0.translate(-520-34*(1-open),-610);f();l0.restore();};
  jaw(()=>{soft(cl,6,()=>P(cl,[[660,716],[740,738],[806,782],[790,822],[700,800]],'#3a1412'));},cl);
  // upper teeth: small, uneven, in shade
  for(let i=0;i<6;i++){const x=882-i*21-3*rnd(i),y=646-3*rnd(i+4)-Math.sin(i/7*2.6)*13+Math.max(0,i-4)*7;P(l,[[x-10,y-8],[x+9,y-8],[x+8,y+15-i*.8],[x,y+19-i],[x-8,y+15-i*.8]],i<2?'#857a6e':i<4?'#5e554d':'#362e2b',.4);}
  jaw(()=>{for(let i=0;i<7;i++){const x=838-i*19-2*rnd(i),y=822-i*9+3*rnd(i+7);P(l,[[x-9,y+8],[x+8,y+9],[x+7,y-13],[x-7,y-13]],i<3?'#6e645a':'#332c29',.4);}
    P(l,JAW,'#6e564f');l.save();path(l,JAW);l.clip();soft(l,17,()=>{P(l,[[470,640],[600,760],[700,860],[780,900],[800,1010],[600,1040],[420,820]],'#241819');P(l,[[800,868],[846,880],[838,912],[786,906]],'#33211f');ink(l,[[846,842],[864,850],[850,872]],18,'#a4857a');ink(l,[[838,920],[850,950],[812,984]],20,'#a08176');ink(l,[[700,740],[752,800],[800,822]],18,'#8f7268');});
    ink(l,[[800,812],[850,815],[868,838],[846,870]],14,'#5a2f2c');ink(l,[[806,820],[848,822],[862,838]],4,'#b58c80');ink(l,[[814,872],[842,882],[848,896]],4,'#1d1112');l.restore();});
  // cheek skin pulled tight between the two
  const cj=j*170;P(l,[[470,520],[640,600],[742,650],[752,664+cj*.1],[716,690+cj*.35],[716,740+cj*.75],[728,776+cj],[640,840+cj*.4],[500,800],[430,640]],'#6b544d');
  // the face itself
  P(l,HEAD,'#755c54');l.save();path(l,HEAD);l.clip();
  soft(l,24,()=>{P(l,[[300,100],[560,240],[640,420],[600,640],[520,820],[280,820]],'#1b1315');P(l,[[640,470],[760,540],[800,610],[730,660],[640,700],[560,600]],'#4a3632');P(l,[[700,330],[800,372],[836,400],[806,450],[720,440],[660,400]],'#2b1d1e');});
  soft(l,9,()=>{P(l,[[716,494],[806,470],[852,500],[846,540],[780,548]],'#9b7c70');ink(l,[[850,424],[884,476],[928,530]],22,'#b49387');ink(l,[[700,250],[800,270],[836,330]],34,'#927468');P(l,[[862,560],[900,566],[886,578],[858,574]],'#170d0e');ink(l,[[846,548],[816,590],[790,640]],18,'#38221f');ink(l,[[842,420],[826,404],[806,398]],10,'#1a1011');});
  l.restore();
  l.save();path(l,[[470,520],[640,600],[742,650],[716,740+cj*.75],[728,776+cj],[640,840+cj*.4],[500,800],[430,640]]);l.clip();soft(l,15,()=>{P(l,[[420,560],[600,640],[690,760],[620,880],[440,820]],'#1f1516');ink(l,[[742,640],[704,700+cj*.3],[718,790+cj]],20,'#33211f');ink(l,[[800,560],[700,610],[672,700]],22,'#8a6c61');});l.restore();
  // creases: brow, crushed lids, the folds round the mouth
  const D='#160d0e',w=noise(q*12,9)*2;P(l,[[886,556],[912,560],[902,572],[884,570]],'#0d0607');
  ink(l,[[728,418+w],[770,432+w],[812,430+w],[838,414+w]],11,D,.3,.2);ink(l,[[748,404],[790,414+w],[830,404]],5,D);ink(l,[[742,440],[786,452+w],[822,444]],4,'#2a1a1a');ink(l,[[722,408],[700,396],[684,380]],4,D);ink(l,[[724,420],[698,418],[676,410]],4,D);ink(l,[[728,430],[704,438],[688,440]],3,D);ink(l,[[752,462],[790,472],[822,462]],3,'#3a2623');
  for(let i=0;i<9;i++)ink(l,[[764+i*7,432],[768+i*7.6,441],[776+i*8,447+2*rnd(i)]],2.6,D,.1,.7);
  for(let i=0;i<12;i++)ink(l,[[846-i*9,372-i*4+w],[832-i*10,358-i*4.4+w],[806-i*11,356-i*3+w]],7,i%2?'#3d3533':'#8d8480',.1,.7);  // brow, dragged down
  ink(l,[[848,362],[832,374],[826,392]],5,D);ink(l,[[842,340],[826,346],[818,356]],3.4,'#2a1a19');
  ink(l,[[848,560],[806,588],[762,622],[716,672]],7,'#24161600'.slice(0,7),.3,.5);ink(l,[[884,580],[852,574],[838,556],[846,538]],5,'#1a0f10');ink(l,[[904,634],[880,644],[850,644],[796,634],[744,656],[706,708]],9,'#3f2220',.2,.4);ink(l,[[760,520],[720,560],[700,610]],3,'#3a2623',.4,.6);
  // tears: from the crushed lid down the cheek, and into the corner of the mouth
  const T=[[[806,446],[798,490],[770,560],[742,640],[728,700+cj*.4],[742,790+cj]],[[772,448],[752,500],[716,570],[684,660],[672,760+cj*.3],[690,860+cj*.7]],[[828,440],[838,490],[836,540],[806,590],[790,636]]];
  // hair: ragged, shaking, wet
  for(let i=0;i<340;i++){const f=rnd(i*1.7),a=lerp(-2.95,-.62,f),r0=lerp(150,330,Math.sqrt(rnd(i*2.9))),X=560+Math.cos(a)*r0*1.02,Y=385+Math.sin(a)*r0*.95,len=130+300*rnd(i*3.7),sk=noise(q*7,i*.31)*26*sh+noise(q*2,i*.2)*14,front=Math.max(0,(f-.72)/.28);const ex=X-len*(.75-.95*front*rnd(i)),ey=Y+len*(.32+.55*rnd(i*4.3)+.15*front)*(1-.25*front);const tone=['#c4c0bd','#77736f','#3a3738','#e0dbd6','#9b9692','#242224'][i%6];strand(l,[[X,Y],[lerp(X,ex,.45)+sk*.2,lerp(Y,ey,.38)-22],[ex+sk,ey+sk*.6]],5+15*rnd(i*5.1),tone);}
  for(let i=0;i<22;i++){const x=700+i*6.4,y=178+i*5.2,s=noise(q*8,i*.5)*18*sh;strand(l,[[x-40,y-18],[x+22,y+34],[x+24+s,y+92+46*rnd(i)],[x-8+s*1.5,y+150+80*rnd(i*3)]],4+7*rnd(i*2),['#cdc8c4','#827c78','#3b3638','#e6e0da'][i%4]);}
  // coat and scarf in front of the neck
  l.setTransform(1,0,0,1,hx*.5,hy*.5+6*v);P(l,[[-60,900],[180,850],[420,900],[640,985],[800,1010],[840,1070],[820,1200],[-60,1200]],'#4f3b10');l.save();path(l,[[-60,900],[180,850],[420,900],[640,985],[800,1010],[840,1070],[820,1200],[-60,1200]]);l.clip();soft(l,10,()=>{for(let i=0;i<9;i++)ink(l,[[-40+i*30,900+i*22],[260+i*24,930+i*30],[620+i*20,1020+i*34],[860,1060+i*36]],22,i%2?'#1c1406':'#77591b');});l.restore();
  l.setTransform(1,0,0,1,0,0);l.globalCompositeOperation='source-atop';l.globalAlpha=.3;const pt=l.createPattern(metal('skin',{rust:-3,base:[120,108,102],seed:41}),'repeat');l.globalCompositeOperation='source-atop';l.fillStyle=pt;l.save();l.globalAlpha=.13;l.fillRect(0,0,W,H);l.restore();
  // light: red from the front, turning; cold and weak from behind
  l.globalAlpha=1;const R=l.createLinearGradient(1080,330,420,620);R.addColorStop(0,`rgb(${lerp(190,255,beam)|0},${lerp(96,120,beam)|0},${lerp(84,88,beam)|0})`);R.addColorStop(.45,`rgb(${lerp(120,205,beam)|0},${lerp(74,70,beam)|0},${lerp(72,58,beam)|0})`);R.addColorStop(1,'#2b3036');const [M,m]=layer('b10m');m.drawImage(Q,0,0);m.globalCompositeOperation='source-in';m.fillStyle=R;m.fillRect(0,0,W,H);l.globalCompositeOperation='multiply';l.drawImage(M,0,0);
  c.drawImage(C,0,0);c.drawImage(Q,0,0);
  // hard rim on every edge that faces the lamp
  const [E,e]=layer('b10e');e.drawImage(Q,0,0);e.globalCompositeOperation='destination-out';e.filter='blur(3px)';e.drawImage(Q,-9,5);e.filter='none';e.globalCompositeOperation='source-in';e.fillStyle='#ff5a36';e.fillRect(0,0,W,H);c.save();c.globalCompositeOperation='screen';c.globalAlpha=.3+.65*beam;c.drawImage(E,0,0);c.restore();
  c.save();xf(c);T.forEach((p,i)=>{tear(c,p,clamp(.35+u*(.75-.12*i)),{w:7-1.2*i,a:.34+.24*beam,t:u*1.6,seed:i+2,light:'#e8a08c'});});c.restore();
  // breath and spit in the light
  c.save();c.globalCompositeOperation='screen';for(let i=0;i<26;i++){const p=(u*1.6+rnd(i))%1,V=loud('l09',20+u-p*.3),x=905+p*(180+330*rnd(i*3)),y=560+(rnd(i*2)-.55)*170*p+p*p*150;c.globalAlpha=V*(1-p)*.7;c.fillStyle='#ffab8c';c.beginPath();c.ellipse(x,y,2.2+2*rnd(i*7),1.4,-.2,0,7);c.fill();}c.restore();
  c.restore();shade(c,0,0,W,0,[[0,'#c4c8ce'],[.5,'#e8e4e2'],[1,'#fff']]);dust(c,{t:u,count:30,color:'#c0563c',alpha:.4});vignette(c,.72);}};
