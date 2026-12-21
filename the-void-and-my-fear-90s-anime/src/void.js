// THE VOID. Hand: at rot 0 the wrist is at the origin and the fingers point to +x, thumb below; flip mirrors x (fingers point to -x).
// Extra options: drawVoidHand sleeve=length of the sleeve behind the wrist (default 900, 0 = none). drawVoidHead shoulders=true.
import {clamp,lerp,ease,easeOut,rnd,noise,curve,ink} from './lib.js';
const BODY='#07060F',FOLD='#15112B',LIT='#231c45',FACE='#000004',TAU=Math.PI*2;
const P=(pts,closed=true,k=.55)=>{const p=new Path2D();curve(p,pts,closed,k);return p;};
const RIM={color:'#b9c4ff',side:1,amount:1};
const rimOf=r=>({...RIM,...(r||{})});
// Hard strip of light on one edge of a shape: the shape minus itself moved by dx,dy.
function rimStrip(c,p,dx,dy,col,a){if(a<=0.01)return;c.save();c.clip(p);c.globalAlpha*=clamp(a);const q=new Path2D(p);q.addPath(p,new DOMMatrix([1,0,0,1,dx,dy]));c.fillStyle=col;c.fill(q,'evenodd');c.restore();}
const fill=(c,p,col,a=1)=>{c.save();c.globalAlpha*=a;c.fillStyle=col;c.fill(p);c.restore();};

/* ---------- galaxies (rendered once, then only composited) ---------- */
const cache={};
const mk=(n,f)=>cache[n]||(cache[n]=(()=>{const q=document.createElement('canvas');f(q);return q;})());
function puff(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.45,`rgba(${col},${a*.42})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
const nebula=s=>mk('neb'+s,q=>{q.width=q.height=900;const c=q.getContext('2d');c.globalCompositeOperation='lighter';
  const cols=['210,50,170','60,170,235','110,60,230','240,110,170','50,90,220'];
  for(let b=0;b<5;b++){let x=rnd(s+b*9)*700+100,y=rnd(s+b*9+1)*700+100,a=rnd(s+b*9+2)*TAU;for(let i=0;i<46;i++){a+=(rnd(s+b*77+i)-.5)*1.1;x+=Math.cos(a)*24;y+=Math.sin(a)*24;const r=34+rnd(s+i*3+b)*120;puff(c,x,y,r,cols[(b+(rnd(i+b*5+s)>.75?1:0))%5],.10);}}
  c.globalCompositeOperation='destination-out';for(let b=0;b<4;b++){let x=rnd(s+b*31+4)*900,y=rnd(s+b*31+5)*900,a=rnd(s+b)*TAU;for(let i=0;i<30;i++){a+=(rnd(s+b*17+i*2)-.5)*1.2;x+=Math.cos(a)*18;y+=Math.sin(a)*18;puff(c,x,y,16+rnd(i+s)*38,'0,0,0',.34);}}
  c.globalCompositeOperation='lighter';for(let i=0;i<900;i++){c.fillStyle=`rgba(225,225,255,${.15+rnd(i+s*3)*.5})`;const z=.6+rnd(i*1.7+s)*1.3;c.fillRect(rnd(i*2.3+s)*900,rnd(i*3.1+s)*900,z,z);}});
const spiral=v=>mk('gal'+v,q=>{q.width=q.height=640;const c=q.getContext('2d');c.translate(320,320);c.globalCompositeOperation='lighter';
  const [A,B]=[['255,120,200','110,190,255'],['120,220,255','170,110,255'],['255,190,130','230,90,190']][v];const arms=v===1?3:2;
  puff(c,0,0,300,B,.20);
  for(let m=0;m<arms;m++)for(let i=0;i<150;i++){const f=i/150,a=m/arms*TAU+f*(5.2+v*.5),r=26+f*262,j=(rnd(i+m*200+v)-.5)*(12+f*44);puff(c,Math.cos(a)*(r+j),Math.sin(a)*(r+j),14+rnd(i*1.3)*26*(1-f*.3),f<.35?A:B,.20*(1-f*.72));}
  for(let m=0;m<arms;m++)for(let i=0;i<620;i++){const f=Math.pow(rnd(i+m*900+v),.75),a=m/arms*TAU+f*(5.2+v*.5)+(rnd(i*2+m)-.5)*.42,r=20+f*280,z=.8+rnd(i*5)*1.9;c.fillStyle=`rgba(255,${215+rnd(i)*40|0},255,${.35+.6*rnd(i*3+m)})`;c.fillRect(Math.cos(a)*r,Math.sin(a)*r,z,z);}
  c.globalCompositeOperation='destination-out';for(let m=0;m<arms;m++)for(let i=0;i<90;i++){const f=i/90,a=m/arms*TAU+f*5.2+.42,r=44+f*205;puff(c,Math.cos(a)*r,Math.sin(a)*r,9+f*9,'0,0,0',.26);}
  c.globalCompositeOperation='lighter';puff(c,0,0,120,A,.55);puff(c,0,0,62,'255,236,214',1);puff(c,0,0,30,'255,255,255',1);});
function glint(c,x,y,r,col,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.075:(i%4===0?r:r*.72);c[i?'lineTo':'moveTo'](Math.sin(a)*q,-Math.cos(a)*q);}c.closePath();c.fill();c.restore();}
// amount: 0.. .02 one star, .. .45 hundreds of stars, .3.. nebula, .5..1 galaxies bloom
export function drawGalaxyField(c,x,y,w,h,{t=0,amount=1,seed=1}={}){
  if(amount<=0)return;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='#050314';c.globalAlpha*=clamp(amount*3);c.fillRect(x,y,w,h);c.restore();
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x+w/2,y+h/2);const S=Math.max(w,h),A0=c.globalAlpha;c.globalCompositeOperation='lighter';
  const nb=ease((amount-.25)/.55);if(nb>0){for(let i=0;i<2;i++){c.save();c.globalAlpha=A0*nb*(i?.45:.85);c.rotate((i?-1:1)*(t*.018)+i*2+seed);const z=S*(1.55+i*.35);c.drawImage(nebula(seed+i*13),-z/2,-z/2,z,z);c.restore();}}
  const G=[[.06,-.05,.62,0,.55,.35],[-.23,.27,.36,1,.42,-.7],[.23,.29,.27,2,.7,.9],[-.20,-.31,.25,2,.5,.2],[.25,-.27,.20,1,.8,-.3]];
  G.forEach(([gx,gy,gs,v,sq,ro],i)=>{const g=clamp((amount-.45-i*.05)/.32);if(g<=0)return;const b=easeOut(g);c.save();c.globalAlpha=A0*Math.min(1,g*1.6);c.translate(gx*w,gy*h);c.rotate(ro+seed*.7);c.scale(1,sq);c.rotate(t*(.13+i*.03)*(i%2?-1:1)-(1-b)*2.2);const z=S*gs*(.25+.75*b)*1.15;c.drawImage(spiral(v),-z/2,-z/2,z,z);c.restore();});
  const N=Math.floor(1+460*Math.pow(clamp(amount/.5),1.5)),cs=['#ffffff','#cfe6ff','#ffd6f4','#bff4ff'];
  for(let i=0;i<N;i++){const px=(i?rnd(i*3.7+seed)-.5:.04)*w,py=(i?rnd(i*5.3+seed)-.5:-.12)*h,tw=.55+.45*Math.sin(t*(2+rnd(i)*5)+i*2.4),z=S*(i?.0014+Math.pow(rnd(i*7.1+seed),4)*.0046:.0045);
    c.globalAlpha=A0*(i?tw:.8+.2*tw);c.fillStyle=cs[i%4];if(z>S*.002){c.beginPath();c.arc(px,py,z,0,TAU);c.fill();}else c.fillRect(px-z,py-z,z*2,z*2);
    if(i===0||(i%23===0)){const r=S*(i?.022+rnd(i)*.03:.05)*(.6+.5*tw);glint(c,px,py,r,cs[i%4]);}}
  c.restore();}
function galaxyIn(c,p,x,y,w,h,o){if(o.amount<=0)return;c.save();c.clip(p);drawGalaxyField(c,x,y,w,h,o);c.restore();}

/* ---------- head: hood half width 250, origin = centre of the face ---------- */
function headCore(c,{headTilt=0,headTurn=0,galaxy=0,rim,t=0,shoulders=true,flare=0}){
  const R=rimOf(rim),s=R.side,ti=headTilt,tu=headTurn*60,sw=Math.sin(t*.7)*5,drop=ti*70;
  if(shoulders){
    const sh=P([[-150,150],[-235,292],[-420,372],[-640,470],[-800,660],[-860,1000],[-880,1500],[880,1500],[860,1000],[800,660],[640,470],[420,372],[235,292],[150,150]]);
    fill(c,sh,BODY);c.save();c.clip(sh);
    // long folds running from the neck over the shoulders
    [[[-250,310],[-380,520],[-450,900],[-470,1500],[-330,1500],[-350,900],[-300,560]],[[-520,420],[-640,640],[-700,1000],[-720,1500],[-610,1500],[-620,980],[-575,650]],[[215,330],[330,560],[370,900],[380,1500],[520,1500],[480,920],[400,560]],[[500,415],[590,640],[640,1000],[650,1500],[760,1500],[740,1000],[665,620]]].forEach(f=>fill(c,P(f),FOLD));
    [[[340,430],[425,640],[470,940],[490,1500]],[[-340,430],[-425,640],[-470,940],[-490,1500]],[[-120,520],[-170,800],[-180,1500]],[[120,520],[175,820],[190,1500]]].forEach((f,i)=>ink(c,f,7,LIT,.3,.3));
    c.restore();rimStrip(c,sh,-s*13,9,R.color,R.amount);rimStrip(c,sh,s*5,4,'#4a3f86',.75);
    // cowl: heavy rolls of cloth at the neck
    const co=P([[-270,230],[-348,340],[-300,440],[-140,520],[0+sw,542],[145,520],[305,438],[350,340],[270,230],[0,300]]);
    fill(c,co,'#0b0918');c.save();c.clip(co);fill(c,P([[-350,340],[-210,440],[0,480],[210,440],[350,340],[312,440],[120,528],[0,552],[-120,528],[-312,440]]),FOLD);ink(c,[[-320,320],[-200,424],[0,462],[210,420],[324,316]],8,LIT,.3,.3);c.restore();rimStrip(c,co,-s*8,-9,R.color,R.amount*.75);
  }
  c.save();c.translate(tu*.3,drop);
  const hd=P([[0,-392+ti*40],[96,-368+ti*30],[190,-288],[243,-160],[262,-10],[268,130],[286,250],[262,345],[150,404],[0,424],[-150,404],[-262,345],[-286,250],[-268,130],[-262,-10],[-243,-160],[-190,-288],[-96,-368+ti*30]]);
  fill(c,hd,'#0b0918');c.save();c.clip(hd);
  fill(c,P([[-s*30,-400],[-s*190,-300],[-s*262,-100],[-s*300,240],[-s*250,420],[-s*150,420],[-s*206,170],[-s*206,-90],[-s*140,-270]]),BODY);
  fill(c,P([[s*12,-400],[s*120,-330],[s*204,-190],[s*226,0],[s*224,170],[s*110,430],[s*300,330],[s*290,0],[s*230,-250],[s*110,-390]]),FOLD);
  ink(c,[[s*2,-385],[s*22,-330],[s*18,-262]],7,LIT,.4,.4);ink(c,[[-s*150,-330],[-s*214,-190],[-s*230,-20],[-s*214,150]],6,FOLD,.3,.3);ink(c,[[s*84,-345],[s*172,-226],[s*208,-60],[s*206,90]],6,LIT,.3,.3);
  ink(c,[[-215,150],[-176,268],[-80,350],[30,378]],7,LIT,.3,.3);ink(c,[[232,160],[206,280],[130,360],[60,392]],7,LIT,.3,.3);
  c.restore();rimStrip(c,hd,-s*11,8,R.color,R.amount);rimStrip(c,hd,s*4,3,'#4a3f86',.8);
  // opening: rolled hem, then the pure black
  const oy=ti*58,q=1-ti*.10,op=(w,h1,h2)=>P([[0,-h1],[w*.6,-h1*.84],[w*.96,-h1*.34],[w,h2*.16],[w*.82,h2*.62],[w*.42,h2*.93],[0,h2],[-w*.42,h2*.93],[-w*.82,h2*.62],[-w,h2*.16],[-w*.96,-h1*.34],[-w*.6,-h1*.84]]);
  c.translate(tu,oy);c.scale(1-Math.abs(headTurn)*.12,q);
  const hem=op(196,262,276),fc=op(174,238,252);
  fill(c,hem,LIT);rimStrip(c,hem,s*7,-7,'#4c4285',1);rimStrip(c,hem,-s*4,4,R.color,R.amount*.55);
  if(flare>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=flare*.7;c.lineWidth=20;c.strokeStyle='#8a6bff';c.stroke(hem);c.restore();}
  fill(c,fc,FACE);galaxyIn(c,fc,-180,-245,360,505,{t,amount:galaxy,seed:1});
  c.save();c.clip(fc);c.beginPath();c.lineWidth=16;c.strokeStyle='#02010a';c.globalAlpha=.7;c.stroke(fc);c.restore();
  if(galaxy>.3){c.save();c.globalAlpha=clamp((galaxy-.3)*1.6);c.lineWidth=5;c.strokeStyle='#d9c6ff';c.stroke(fc);c.restore();}
  c.restore();}
export function drawVoidHead(c,p){c.save();c.translate(p.x||0,p.y||0);const s=(p.scale??1)*.62*(1);c.scale(s,s*(1+(p.breathe||0)*.004*Math.sin((p.t||0)*1.4)));
  headCore(c,p);c.restore();}

/* ---------- whole body ---------- */
export function drawVoid(c,p={}){const {x=0,y=0,scale=1,headTilt=0,headTurn=0,armPose='still',galaxy=0,breathe=1,t=0}=p;const R=rimOf(p.rim),s=R.side;
  c.save();c.translate(x,y);c.scale(scale,scale);const b=Math.sin(t*1.3)*3*breathe,dr=headTilt*26,hw=k=>Math.sin(t*.9+k)*4*breathe;
  const hd2=dr*.45-b;const bd=P([[-60,-770+hd2],[-120,-722+hd2],[-190,-694+hd2],[-234,-640+hd2],[-246,-545],[-240,-400],[-252,-240],[-292,-100],[-372+hw(0),-12],[-262,8],[-170,-6],[-70,10],[30,-4],[130,10],[240,-4],[378+hw(1),-10],[296,-100],[254,-240],[242,-400],[246,-545],[234,-640+hd2],[190,-694+hd2],[120,-722+hd2],[60,-770+hd2]]);
  fill(c,bd,BODY);if(galaxy>0){c.save();c.globalAlpha*=.8;galaxyIn(c,bd,-370,-740,740,750,{t,amount:galaxy*.95,seed:5});c.restore();}
  c.save();c.clip(bd);c.globalAlpha*=1-galaxy*.55;
  const F=(f,col)=>{fill(c,P(f),col);fill(c,P(f.map(([a,d])=>[-a*.97+6,d+8])),col);};
  F([[-96,-700],[-150,-560],[-172,-340],[-196,-130],[-236,20],[-168,20],[-150,-150],[-136,-360],[-122,-560]],FOLD);
  F([[-196,-670],[-236,-520],[-238,-330],[-262,-120],[-318,20],[-270,20],[-226,-140],[-210,-340],[-206,-520]],FOLD);
  F([[-26,-640],[-58,-430],[-66,-200],[-100,20],[-34,20],[-30,-210],[-34,-430]],'#100d22');
  [[[-120,-690],[-166,-520],[-180,-300],[-214,0]],[[-14,-650],[-22,-420],[-14,-200],[-4,0]],[[78,-660],[104,-470],[108,-230],[132,0]],[[204,-660],[236,-480],[240,-260],[280,0]]].forEach(f=>ink(c,f,3.4,LIT,.3,.3));
  c.restore();rimStrip(c,bd,-s*6,4,R.color,R.amount);rimStrip(c,bd,s*2.4,2,'#4a3f86',.9);
  // short heavy cape over the shoulders
  const cp=P([[-64,-766+hd2],[-122,-721+hd2],[-192,-693+hd2],[-238,-638+hd2],[-256,-560],[-262,-470],[-250,-372],[-196,-366],[-120,-392],[-62,-440],[-26,-530],[-5,-655],[5,-655],[28,-530],[66,-440],[122,-392],[196,-364],[250,-368],[262,-470],[256,-560],[238,-638+hd2],[192,-693+hd2],[122,-721+hd2],[64,-766+hd2]]);
  fill(c,cp,'#0a0817');if(galaxy>0){c.save();c.globalAlpha*=.8;galaxyIn(c,cp,-370,-770,740,770,{t,amount:galaxy*.95,seed:5});c.restore();}
  c.save();c.clip(cp);c.globalAlpha*=1-galaxy*.5;[-1,1].forEach(q=>{fill(c,P([[q*90,-740],[q*168,-640],[q*206,-340],[q*250,-340],[q*228,-600],[q*150,-715]]),FOLD);fill(c,P([[q*50,-700],[q*78,-600],[q*96,-400],[q*150,-370],[q*120,-600],[q*76,-720]]),FOLD);ink(c,[[q*86,-735],[q*150,-640],[q*186,-380]],3.4,LIT,.3,.3);ink(c,[[q*20,-680],[q*36,-590],[q*46,-490]],3.4,LIT,.3,.3);});c.restore();
  rimStrip(c,cp,0,-3.5,'#3d3470',1-galaxy*.4);c.save();c.beginPath();c.rect(s>0?56:-500,-900,444,900);c.clip();rimStrip(c,cp,-s*6,5,R.color,R.amount);c.restore();rimStrip(c,cp,s*2.4,2,'#4a3f86',.8);
  if(armPose==='reach'){const a=P([[s*150,-700],[s*216,-664],[s*262,-580],[s*306,-470],[s*352,-392],[s*372,-318],[s*346,-262],[s*300,-196],[s*236,-128],[s*222,-250],[s*196,-400],[s*160,-540]]);
    drawVoidHand(c,{x:s*330,y:-330,scale:.42,rot:s*1.0,flip:s<0,pose:'reach',rim:p.rim,galaxy,t,sleeve:0});fill(c,a,BODY);galaxyIn(c,a,s>0?130:-390,-710,260,590,{t,amount:galaxy*.8,seed:7});c.save();c.clip(a);c.globalAlpha*=1-galaxy*.5;fill(c,P([[s*170,-660],[s*240,-500],[s*290,-380],[s*290,-190],[s*236,-110],[s*244,-330],[s*200,-500]]),FOLD);[[[s*200,-640],[s*258,-500],[s*330,-370],[s*338,-280]],[[s*180,-600],[s*226,-440],[s*262,-300],[s*254,-170]]].forEach(f=>ink(c,f,3.4,LIT,.3,.3));c.restore();rimStrip(c,a,-s*6,5,R.color,R.amount);rimStrip(c,a,s*2.4,0,'#3d3470',.8);}
  c.translate(0,-808+dr-b);const k=.275;c.scale(k,k);
  headCore(c,{...p,shoulders:false});
  c.restore();}

/* ---------- hand ---------- */
// each finger: base x,y, three lengths, base width, three added angles (radians, + bends down)
const POSES={
  reach:{pal:'side',f:[[196,34,[104,74,58],45,[.16,.26,.20]],[210,2,[118,86,62],46,[.02,.22,.20]],[200,-28,[110,80,60],43,[-.10,.20,.22]],[178,-52,[84,60,50],38,[-.24,.14,.20]]],th:[[70,58],[[150,96],[214,112],[272,106]]]},
  rest:{pal:'side',f:[[196,34,[100,76,58],46,[.62,.46,.26]],[212,2,[114,88,64],47,[.46,.50,.28]],[204,-28,[108,82,60],44,[.32,.52,.30]],[182,-52,[84,62,50],39,[.18,.54,.32]]],th:[[66,56],[[120,116],[164,164],[196,214]]]},
  push:{pal:'side',f:[[198,36,[106,78,58],46,[.02,.05,-.03]],[212,4,[122,88,64],46,[-.04,.05,-.03]],[204,-26,[112,82,60],43,[-.10,.06,-.02]],[182,-50,[86,62,50],38,[-.18,.08,0]]],th:[[70,58],[[142,100],[206,116],[260,100]]]},
  point:{pal:'side',f:[[196,30,[116,84,64],45,[.05,.05,.03]],[204,6,[92,72,48],46,[.55,1.25,.75]],[192,-20,[88,68,46],44,[.60,1.25,.75]],[172,-42,[72,54,40],39,[.62,1.25,.70]]],th:[[70,58],[[140,104],[196,124],[246,116]]]},
  open:{pal:'flat',f:[[198,58,[112,80,60],46,[.24,.03,.02]],[214,16,[128,90,64],47,[.05,.02,0]],[204,-28,[118,82,60],45,[-.12,-.02,0]],[178,-66,[90,62,50],40,[-.34,-.05,-.02]]],th:[[52,64],[[104,128],[156,176],[214,206]]]}};
function tube(joints,w){ // outline of a finger through its joints, with small swellings at the joints and a slim tip
  const S=[],n=joints.length;const g=i=>joints[clamp(i,0,n-1)];
  for(let i=0;i<n-1;i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2),k=.62/3;for(let j=0;j<7;j++){const u=j/7,v=1-u;S.push([[0,1].map(q=>v*v*v*b[q]+3*v*v*u*(b[q]+(d[q]-a[q])*k)+3*v*u*u*(d[q]-(e[q]-b[q])*k)+u*u*u*d[q]),i+u]);}}S.push([joints[n-1],n-1]);
  const L=[],Q=[];S.forEach(([pt,u],i)=>{const a=S[Math.max(0,i-1)][0],b=S[Math.min(S.length-1,i+1)][0];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const f=u/(n-1),bump=Math.exp(-Math.pow((u-1)/.16,2))*.10+(n>3?Math.exp(-Math.pow((u-2)/.15,2))*.08:0);const h=w/2*((1-.42*f)*(.96+bump));const e=1;L.push([pt[0]-dy*-h*e,pt[1]+dx*-h*e]);Q.push([pt[0]+dy*-h*e,pt[1]-dx*-h*e]);});
  const e=S[S.length-1][0],pr=S[S.length-3][0],l=Math.hypot(e[0]-pr[0],e[1]-pr[1])||1,ux=(e[0]-pr[0])/l,uy=(e[1]-pr[1])/l,hr=w*.28;const tip=[-.9,-.5,0,.5,.9].map(q=>{const a=q*1.45;return [e[0]+ux*Math.cos(a)*hr*1.35-uy*Math.sin(a)*hr,e[1]+uy*Math.cos(a)*hr*1.35+ux*Math.sin(a)*hr];});
  return {pts:[...L,...tip,...[...Q].reverse()],L:[...L,...tip.slice(0,3)],Q:[...Q,...tip.slice(2).reverse()],S};}
export function drawVoidHand(c,p={}){const {x=0,y=0,scale=1,rot=0,flip=false,pose='reach',curl=0,galaxy=0,t=0,sleeve=900}=p;const R=rimOf(p.rim),D=POSES[pose]||POSES.reach;
  c.save();c.translate(x,y);c.rotate(rot);c.scale(flip?-scale:scale,scale);
  // light comes from above and from the rim side in the picture; turn it into hand space
  const wx=-R.side*.55,wy=.84,co=Math.cos(-rot),si=Math.sin(-rot);let lx=wx*co-wy*si,ly=wx*si+wy*co;if(flip)lx=-lx;const rs=(q,w,a=1)=>rimStrip(c,q,lx*w,ly*w,R.color,R.amount*a);
  const shapes=[];const part=(q,col=BODY)=>{fill(c,q,col);shapes.push(q);if(galaxy>0){c.save();c.globalAlpha*=.95;galaxyIn(c,q,-60,-260,640,560,{t,amount:galaxy,seed:9});c.restore();}};
  const edge=q=>{c.save();c.lineWidth=5;c.lineJoin='round';c.strokeStyle=galaxy>.2?'#0a0620':'#2b2350';c.stroke(q);c.restore();};
  // light on a finger: a tapered hard line on whichever edge faces the light
  const lit=(T,q,w,from,a=1)=>{if(R.amount<=.01)return;c.save();c.clip(q);c.globalAlpha*=R.amount*a;[[T.L,1],[T.Q,-1]].forEach(([E,sg])=>{let run=[];const out=()=>{if(run.length>3)ink(c,run.filter((_,i)=>i%2===0||i===run.length-1),w,R.color,.3,.25);run=[];};E.forEach((v,i)=>{const b=E[Math.min(E.length-1,i+1)],a=E[Math.max(0,i-1)];const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;const dot=(dy*sg/l)*-lx+(-dx*sg/l)*-ly;const u=T.S[Math.min(i,T.S.length-1)][1];if(u>=from&&dot>.12)run.push(v);else out();});out();});c.restore();};
  const br=i=>noise(t*.9,i+3)*.025;
  const finger=(f,i,phase)=>{const [bx,by,ls,w,an]=f;let a=0,X=bx,Y=by;const J=[[bx-34,by-2],[bx,by]];ls.forEach((l,j)=>{a+=an[j]+curl*[.30,.42,.30][j]+br(i+j);X+=Math.cos(a)*l;Y+=Math.sin(a)*l;J.push([X,Y]);});
    const T=tube(J,w),q=new Path2D();T.pts.forEach((v,k)=>q[k?'lineTo':'moveTo'](...v));q.closePath();if(phase==='edge'){edge(q);return;}if(!phase)edge(q);part(q,i>1?'#05040b':BODY);
    c.save();c.clip(q);c.globalAlpha*=1-galaxy*.5; // underside plane + knuckle folds
    const low=new Path2D();T.S.forEach((v,k)=>low[k?'lineTo':'moveTo'](v[0][0]+3,v[0][1]-w*.02));[...T.S].reverse().forEach(v=>low.lineTo(v[0][0]-4,v[0][1]-w*(.02+.28*Math.min(1,Math.max(0,v[1]-.6)*1.3))));low.closePath();c.fillStyle=FOLD;c.fill(low);
    for(const j of [2,3]){const [jx,jy]=J[j],an2=Math.atan2(J[j+1]?J[j+1][1]-J[j-1][1]:0,J[j+1]?J[j+1][0]-J[j-1][0]:1);const o=(dx,dy)=>[jx+Math.cos(an2)*dx-Math.sin(an2)*dy,jy+Math.sin(an2)*dx+Math.cos(an2)*dy];[-5,3].forEach(k=>ink(c,[o(k-3,-w*.46),o(k+2,-w*.26),o(k-1,-w*.04)],3,'#5d519c',.4,.5));}
    const m=J.length-1,a3=Math.atan2(J[m][1]-J[m-1][1],J[m][0]-J[m-1][0]);const n=(dx,dy)=>[J[m][0]+Math.cos(a3)*dx-Math.sin(a3)*dy,J[m][1]+Math.sin(a3)*dx+Math.cos(a3)*dy];fill(c,P([n(-20,-w*.24),n(-8,-w*.33),n(9,-w*.20),n(8,-w*.06),n(-16,-w*.08)]),'#3b3270');
    c.restore();lit(T,q,w*.30,i===0&&D.pal==='side'?1.05:.9,i>1?.85:1);};
  if(sleeve>0){const m=P([[-40,-122],[-12,-70],[-2,0],[-12,74],[-40,130],[-72,80],[-84,0],[-72,-74]]);edge(m);fill(c,m,'#020107');rimStrip(c,m,-5,0,'#4a3f86',1);}
  D.f.map((f,i)=>[f,i]).reverse().filter(([f,i])=>i>0||D.pal==='flat').forEach(([f,i])=>finger(f,i));
  // palm and back of the hand
  const cu=curl*8,flat=D.pal==='flat';
  const pal=flat?P([[-150,-40],[-40,-42],[20,-48],[90,-74],[160,-90],[190,-78],[216,-34],[226,14],[212,66],[180,84],[110,84],[50,66],[0,46],[-40,40],[-150,46]]):P([[-150,-40],[-44,-38],[14,-42],[80,-62],[146,-76],[186,-70],[214,-34],[226,0],[222,34],[206,56],[160,64],[96,70],[30,50],[-44,38],[-150,44]]);
  const [tb,tj]=D.th,T=tube([[tb[0]-46,tb[1]-34],tb,...tj.map(([a,b],i)=>[a-cu*i,b+cu*i*.6])],54),q=new Path2D();T.pts.forEach((v,k)=>q[k?'lineTo':'moveTo'](...v));q.closePath();
  edge(pal);edge(q);if(!flat)finger(D.f[0],0,'edge');part(pal);c.save();c.clip(pal);c.globalAlpha*=1-galaxy*.5;fill(c,P([[-60,8],[40,14],[120,22],[204,10],[240,40],[200,90],[60,100],[-60,60]]),'#05040b');fill(c,P([[-40,-34],[60,-44],[150,-62],[196,-46],[150,-40],[60,-24],[-40,-14]]),FOLD);
  D.f.forEach(([bx,by],i)=>{ink(c,[[bx-14,by-14],[bx-90,by*.72-12],[bx-150,by*.45-10]],3.2,LIT,.3,.7);ink(c,[[bx-14,by-20],[bx+4,by-10],[bx+4,by+6]],4,'#5d519c',.4,.4);});c.restore();rs(pal,6);
  if(!flat)finger(D.f[0],0,'body');
  // thumb: wide fleshy base, two joints
  part(q);
  c.save();c.clip(q);c.globalAlpha*=1-galaxy*.5;const low=new Path2D();T.S.forEach((v,k)=>low[k?'lineTo':'moveTo'](v[0][0],v[0][1]-2));[...T.S].reverse().forEach(v=>low.lineTo(v[0][0]-3,v[0][1]-16));low.closePath();c.fillStyle=FOLD;c.fill(low);const [jx,jy]=tj[1];ink(c,[[jx-8,jy-20],[jx-3,jy-10],[jx-6,jy]],3,'#5d519c');ink(c,[[jx,jy-20],[jx+5,jy-9],[jx+2,jy]],3,'#5d519c');c.restore();lit(T,q,14,.8);
  if(sleeve>0){const L=sleeve,sl=P([[-38,-126],[-62,-78],[-74,0],[-62,82],[-38,134],[-110,196],[-L*.4,270],[-L,380],[-L,-270],[-L*.45,-196],[-120,-146]]);edge(sl);fill(c,sl,BODY);if(galaxy>0)galaxyIn(c,sl,-L,-300,L,700,{t,amount:galaxy*.9,seed:11});
    c.save();c.clip(sl);c.globalAlpha*=1-galaxy*.5;fill(c,P([[-60,70],[-160,64],[-L*.5,60],[-L,110],[-L,250],[-L*.4,176],[-100,124]]),FOLD);fill(c,P([[-60,-96],[-170,-110],[-L*.5,-140],[-L,-190],[-L,-130],[-L*.5,-96],[-150,-72]]),FOLD);[[[-70,-50],[-180,-62],[-L*.6,-70],[-L,-90]],[[-74,20],[-190,16],[-L*.55,0],[-L,20]],[[-80,140],[-200,190],[-L*.5,220]]].forEach(f=>ink(c,f,6,LIT,.3,.3));c.restore();rimStrip(c,sl,-6,0,'#4a3f86',.9);rs(sl,9);}
  c.restore();}

/* ---------- stand-in hall, used behind the void when the painted background is missing ---------- */
export function hallStandIn(c,{x=0,y=0,w=1440,h=1080,top='#0a0a26',low='#3a1a4c',floor=.84,light='#7a5ad0'}={}){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);c.scale(w/1440,h/1080);
  let g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,top);g.addColorStop(1,low);c.fillStyle=g;c.fillRect(0,0,1440,1080);const fy=1080*floor;
  c.save();c.globalAlpha=.30;g=c.createRadialGradient(720,560,40,720,560,640);g.addColorStop(0,light);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,1440,1080);c.restore();
  for(let i=0;i<4;i++){const d=i/3,xx=[90,250,378,470][i],ww=[120,84,58,40][i];for(const s of [-1,1]){const X=720+s*(720-xx);c.fillStyle=['#060516','#0c0a24','#141033','#1c1644'][i];c.fillRect(X-ww/2,0,ww,fy-(i*26)+30);c.fillStyle=['#1a1440','#241b54','#2c2262','#33286e'][i];c.fillRect(X-s*ww/2-(s>0?0:7),0,7,fy-(i*26)+30);}
    c.beginPath();c.lineWidth=ww*.5;c.strokeStyle=['#060516','#0c0a24','#141033','#1c1644'][i];c.ellipse(720,430-i*30,720-xx,430-i*50,0,Math.PI,0);c.stroke();}
  g=c.createLinearGradient(0,fy-60,0,1080);g.addColorStop(0,'#241a4c');g.addColorStop(1,'#07061a');c.fillStyle=g;c.fillRect(0,fy-60,1440,1080);c.globalAlpha=.16;c.fillStyle='#a58cff';for(let i=0;i<9;i++){const yy=fy-54+i*i*3.4;c.fillRect(0,yy,1440,1.6+i*.3);}c.restore();}
