// Helper of s15: one adult eye, very close, painted pixel by pixel (skin relief, lids, wet eyeball), lit by the sky it is looking at.
import {W,H,clamp,lerp,ease,rnd,noise,layer,onN} from '../lib.js';
import {fbm,vn,hash,pix,mk,sm,sky} from './void_parts.js';
const X0=215,X1=1235,arc=(x,p,q)=>{const t=clamp((x-X0)/(X1-X0));return Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(t,p))),q);};
const mid=x=>lerp(640,560,clamp((x-X0)/(X1-X0),-.25,1.25));
export const up=x=>mid(x)-262*arc(x,.86,.8),lo=x=>mid(x)+168*arc(x,1.18,.95);
const IX=715,IY=520,IR=242;
const avg=(f,x,r)=>{let a=0;for(let i=-8;i<=8;i++)a+=f(x+i*r/8);return a/17;};
const skin=()=>mk('eyeskin',720,540,(c,w,h)=>{const F=new Float32Array(w*h),AS=[],US=[],LS=[],BS=[];for(let i=0;i<w;i++){AS.push(avg(x=>arc(x,.86,.8),i*2,95));BS.push(avg(x=>arc(x,1.1,.7),i*2,95));US.push(avg(up,i*2,120));LS.push(avg(lo,i*2,120));}for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=i*2,Y=j*2,A=AS[i],u0=up(X)-Y,l0=Y-lo(X),u=lerp(u0,US[i]-Y,sm(8,110,u0)),l=lerp(l0,Y-LS[i],sm(8,110,l0)),wv=(fbm(X/160,Y/90,5,4)-.5);let z=0;const ot=Math.max(0,X0-X,X-X1),out=ot*ot/(ot+160);
  if(Y<mid(X)){const cr=34+62*A,d=u+out*.5;z=58*Math.sin(clamp(d/cr)*Math.PI*.55)-32*Math.exp(-Math.pow((d-cr-wv*16)/14,2))+14*Math.exp(-Math.pow((d-5)/9,2))+d*.16+22*Math.exp(-Math.pow((d-cr-46)/30,2))-5*Math.exp(-Math.pow((d-cr*.55-wv*20)/6,2));}
  else{const d=l+out*.5,B=60+80*BS[i];z=17*Math.exp(-Math.pow((d-7)/10,2))+30*Math.sin(clamp(d/B)*Math.PI)-11*Math.exp(-Math.pow((d-B-wv*30)/20,2))+30*sm(B,B+130,d)-3.5*Math.exp(-Math.pow((d-B*.42-wv*26)/5,2))-3*Math.exp(-Math.pow((d-B*.68+wv*30)/5,2));}
  const rr=1-Math.abs(2*vn((Y+wv*70)/21+X*.012,X/170,33)-1);z+=-1.1*Math.pow(rr,8)*sm(.35,.6,fbm(X/120,Y/120,37,3))+(fbm(X/6,Y/6,21,2)-.5)*2.6+(fbm(X/90,Y/80,22,2)-.5)*14;F[j*w+i]=z;}
 pix(c,w,h,(i,j,o)=>{const X=i*2,Y=j*2,q=(a,b)=>F[clamp(b,0,h-1)*w+clamp(a,0,w-1)],nx=(q(i-1,j)-q(i+1,j))/4,ny=(q(i,j-1)-q(i,j+1))/4,n=1/Math.hypot(nx,ny,1),a=up(X)-Y,b=Y-lo(X),inside=a<0&&b<0;
  const L=Math.max(0,(-.35*nx-.55*ny+.62)*n),R=Math.max(0,(.9*nx-.1*ny+.12)*n),sp=Math.pow(Math.max(0,(-.2*nx-.35*ny+.9)*n),26);const near=Math.min(Math.abs(a),Math.abs(b)),dk=sm(260,30,b>0?b:260)*.42+sm(70,0,a>0?a:70)*.35,red=Math.exp(-near/12)*(X>X0-20&&X<X1+20?1:0),dirt=.78+.44*fbm(X/60,Y/60,71,4);
  let k=(.10+1.12*L)*(1-dk)*dirt*lerp(1,.45,sm(500,950,Math.hypot(X-700,(Y-520)*1.2)));o[0]=k*158+R*26+red*24+sp*44;o[1]=k*146+R*14+sp*50;o[2]=k*150+R*11+red*4+sp*60;o[3]=inside?0:255*1;});});
const lashes=()=>mk('lashes',W,H,(c)=>{c.lineCap='round';const one=(x,y,dx,dy,w,col)=>{for(let k=0;k<8;k++){const t=k/8,t2=(k+1)/8,p=q=>[x+dx*q,y+dy*q*(1.35-q*.35)+18*q*q*(dy<0?-1:.3)];c.strokeStyle=col;c.lineWidth=w*(1-t*.88);c.beginPath();c.moveTo(...p(t));c.lineTo(...p(t2));c.stroke();}};
  c.filter='blur(.7px)';for(let i=0;i<120;i++){const x=lerp(X0+60,X1-10,(i+rnd(i))/120),s=(x-690)/520,l=lerp(60,150,rnd(i*3))*(.55+.45*arc(x,.8,.6));one(x,up(x)+5,s*l*.85+(rnd(i*5)-.5)*34,-l*(.42+.3*rnd(i*7)),lerp(3,6.5,rnd(i*2)),'rgba(9,8,10,.95)');}
  for(let i=0;i<64;i++){const x=lerp(X0+190,X1-40,(i+rnd(i+50))/64),s=(x-690)/520,l=lerp(22,58,rnd(i*3+1));one(x,lo(x)+13,s*l*.7+(rnd(i*5)-.5)*20,l*.8,lerp(1.6,3.2,rnd(i*2)),'rgba(14,12,14,.8)');}
  c.filter='blur(1.6px)';for(let i=0;i<190;i++){const t=rnd(i*3+7),x=lerp(60,1390,t),y=150-90*Math.sin(t*2.6)+rnd(i*4)*120,l=60+rnd(i)*90;c.strokeStyle=rnd(i*6)>.5?`rgba(150,150,152,${.16+.3*rnd(i*8)})`:'rgba(12,12,14,.5)';c.lineWidth=1.5+rnd(i*5)*3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.5,y-26,x+l,y-8+(t-.4)*40);c.stroke();}});
const ball=()=>mk('ball',720,540,(c,w,h)=>pix(c,w,h,(i,j,o)=>{const X=i*2,Y=j*2,dx=(X-IX)/IR,dy=(Y-IY)/IR,r=Math.hypot(dx,dy),th=Math.atan2(dy,dx),sh=1-.78*sm(130,0,Y-up(X)),ed=lerp(1,.35,sm(.9,2.2,Math.abs(X-IX)/IR));
  const vein=Math.pow(1-Math.abs(2*fbm(X/64,Y/38,81,5)-1),9)*sm(1.1,1.9,r);let R=128-20*vein,G=124-62*vein,B=126-60*vein;if(r<1.03){const f=vn(th*24+20+fbm(dx*5+9,dy*5+9,95,3)*7,r*2.6,91),g=vn(th*58+90+fbm(dx*9+9,dy*9+9,96,3)*9,r*5,92),v=(.2+.55*f*f+.28*g)*(1.05-.6*sm(.72,1,r))*lerp(.55,1.1,sm(.32,.62,r)),e=sm(.965,1.03,r);R=lerp(74*v,R*.8,e);G=lerp(80*v,G*.8,e);B=lerp(88*v,B*.8,e);}
  o[0]=R*sh*ed;o[1]=G*sh*ed;o[2]=B*sh*ed;o[3]=255;}));
const almond=(c,g=0)=>{c.beginPath();for(let x=X0;x<=X1;x+=12)c[x===X0?'moveTo':'lineTo'](x,up(x)-g);for(let x=X1;x>=X0;x-=12)c.lineTo(x,lo(x)+g);c.closePath();};
// light 0..1.3 = how strongly the sky lights the face; tear 0..1 = gathering, 1..2 = running
export function eyeMacro(c,t,{light=1,tear=0,zoom=1,neb=1}={}){const s2=onN(t,2),tr=3*noise(s2*13,3),jx=3.2*noise(s2*6,1)+1.2*noise(t*21,5),jy=2*noise(s2*7,2)+noise(t*19,6);c.save();c.translate(W/2,H/2);c.rotate(-.05+.006*noise(t*1.3,8));c.scale(zoom,zoom);c.translate(-W/2,-H/2);
  const [q,g]=layer('eyel');g.save();g.translate(jx,jy);g.drawImage(ball(),0,0,W,H);
  const pr=82*(1.1-.07*light+.035*noise(s2*8,4));g.filter='blur(3px)';g.fillStyle='#020203';g.beginPath();g.arc(IX,IY,pr,0,7);g.fill();g.filter='none';
  const [q3,g3]=layer('irisky');sky(g3,IX-8,IY-6,IR*3,IR*3,{t:t+1.5,stars:.75,neb,gal:1,spin:.16});g3.globalCompositeOperation='destination-in';const m=g3.createRadialGradient(IX,IY,IR*.2,IX,IY,IR*.99);m.addColorStop(0,'#000');m.addColorStop(.75,'rgba(0,0,0,.85)');m.addColorStop(1,'rgba(0,0,0,0)');g3.fillStyle=m;g3.fillRect(0,0,W,H);g.globalCompositeOperation='screen';g.globalAlpha=.95*clamp(light);g.drawImage(q3,0,0);g.restore();
  // shadow of the upper lid and the wet meniscus on the lower lid
  g.save();g.lineCap='round';g.strokeStyle='rgba(4,4,6,.85)';g.filter='blur(16px)';g.lineWidth=44;g.beginPath();for(let x=X0;x<=X1;x+=14)g.lineTo(x,up(x)+4);g.stroke();g.filter='blur(2px)';const po=10+20*clamp(tear);g.strokeStyle='rgba(58,64,76,.5)';g.lineWidth=po;g.beginPath();for(let x=X0+60;x<=X1-30;x+=12)g.lineTo(x,lo(x)-po*.3);g.stroke();g.filter='none';for(let x=X0+80;x<X1-60;x+=12){const a=Math.pow(Math.max(0,noise(x*.017+t*1.4,9)*.6+.45),1.6)*light;g.strokeStyle=`rgba(214,226,242,${clamp(a)})`;g.lineWidth=2.4+2.4*clamp(tear)*rnd(x);g.beginPath();g.moveTo(x,lo(x)-po*.75);g.lineTo(x+13,lo(x+13)-po*.75);g.stroke();}g.restore();
  almond(g,3);g.globalCompositeOperation='destination-in';g.fill();c.drawImage(q,0,0);
  c.save();c.translate(0,tr);const [k,kg]=layer('eyesk');kg.drawImage(skin(),0,0,W,H);kg.globalCompositeOperation='source-atop';kg.fillStyle=`rgba(0,0,0,${clamp(1-.42-light*.5)})`;kg.fillRect(0,0,W,H);c.drawImage(k,0,0);
  // the fold of wet red skin at the lid edge
  c.strokeStyle='rgba(96,58,58,.55)';c.lineWidth=7;c.filter='blur(2.5px)';c.beginPath();for(let x=X0+20;x<=X1-10;x+=12)c.lineTo(x,lo(x)+5);c.stroke();c.filter='none';
  c.drawImage(lashes(),0,0);c.restore();
  if(tear>0)tearRun(c,t,clamp(tear),clamp(tear-1),light);c.restore();}
function tearRun(c,t,g,run,light){const x0=560,y0=lo(x0)-4,path=q=>[x0-34*q+9*Math.sin(q*6)+3*Math.sin(q*17),y0+q*430],end=run>0?1.02*Math.pow(run,1.5):0;c.save();c.lineCap='round';c.lineJoin='round';
  const line=(dx,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<=50;i++){const [x,y]=path(i/50*end);c.lineTo(x+dx,y);}c.stroke();};
  if(end>0){line(2,34,'rgba(10,11,15,.09)');line(1,24,'rgba(10,12,16,.12)');line(1,14,'rgba(14,16,22,.14)');line(7,5,`rgba(130,148,174,${.16*light})`);c.lineCap='butt';for(let i=0;i<60;i++){const a=i/60*end,[x,y]=path(a),[xx,yy]=path(a+end/60),v=Math.pow(clamp(.5+.6*noise(i*.31+t*2,12)),1.3);c.strokeStyle=`rgba(216,228,244,${v*.75*light})`;c.lineWidth=2+4.5*v;c.beginPath();c.moveTo(x-6,y);c.lineTo(xx-6,yy+1);c.stroke();}}
  const [x,y]=path(end),w=run>0?11:lerp(10,30,g),h=run>0?24:lerp(4,22,g);c.save();c.beginPath();if(run>0){c.moveTo(x-6,y-h);c.bezierCurveTo(x-w*1.3,y,x-w,y+h*.75,x,y+h*.75);c.bezierCurveTo(x+w,y+h*.75,x+w*1.3,y,x+6,y-h);}else{c.moveTo(x-w*2,lo(x-w*2)-5);c.bezierCurveTo(x-w,y+2,x-w*.8,y+h,x,y+h);c.bezierCurveTo(x+w*.8,y+h,x+w,y+2,x+w*2,lo(x+w*2)-5);}c.closePath();
  const G=c.createLinearGradient(0,y-h*.6,0,y+h);G.addColorStop(0,'rgba(20,22,28,.35)');G.addColorStop(.55,'rgba(34,38,48,.5)');G.addColorStop(1,`rgba(170,186,210,${.75*light})`);c.fillStyle=G;c.fill();c.restore();
  c.fillStyle=`rgba(232,240,250,${.85*light})`;c.beginPath();c.ellipse(x-w*.42,y+h*.05,2.4,h*.24,.2,0,7);c.fill();c.restore();}
