// Shared helpers. Every rig and shot imports from here. Canvas is 1440x1080 (4:3), 24 frames a second.
export const W=1440,H=1080,FPS=24;
export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const map=(x,a,b,c,d)=>c+(d-c)*clamp((x-a)/(b-a));
export const ease=t=>{t=clamp(t);return t*t*(3-2*t);};
export const easeOut=t=>{t=clamp(t);return 1-Math.pow(1-t,3);};
export const easeIn=t=>{t=clamp(t);return t*t*t;};
export const backOut=t=>{t=clamp(t);const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);};
export const elastic=t=>{t=clamp(t);return t===0||t===1?t:Math.pow(2,-10*t)*Math.sin((t*10-0.75)*(2*Math.PI)/3)+1;};
export const onN=(t,n=2)=>Math.floor(t*FPS/n+1e-6)*n/FPS;            // hold a drawing for n frames: characters move on 2s or 3s, cameras move every frame
export const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x);};
export const noise=(t,s=0)=>{const i=Math.floor(t),f=ease(t-i);return lerp(rnd(i+s*57.3),rnd(i+1+s*57.3),f)*2-1;};
export const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],clamp(t))).toString(16).padStart(2,'0')).join('');};
// Smooth curve through points [[x,y],...] (Catmull-Rom). Adds to the current path.
export function curve(c,p,closed=false,k=0.5){const n=p.length;const g=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];c.moveTo(...p[0]);for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);c.bezierCurveTo(b[0]+(d[0]-a[0])*k/3,b[1]+(d[1]-a[1])*k/3,d[0]-(e[0]-b[0])*k/3,d[1]-(e[1]-b[1])*k/3,d[0],d[1]);}if(closed)c.closePath();}
// Brush-pen line with thin ends, the look of traced cel lines. pts are sampled into a tapered polygon.
export function ink(c,pts,w=5,col='#1d1230',t0=0.15,t1=0.15,k=0.5){const s=[];const n=pts.length;const g=i=>pts[clamp(i,0,n-1)];for(let i=0;i<n-1;i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);for(let j=0;j<10;j++){const t=j/10,u=1-t;const p1=[b[0]+(d[0]-a[0])*k/3,b[1]+(d[1]-a[1])*k/3],p2=[d[0]-(e[0]-b[0])*k/3,d[1]-(e[1]-b[1])*k/3];s.push([0,1].map(q=>u*u*u*b[q]+3*u*u*t*p1[q]+3*u*t*t*p2[q]+t*t*t*d[q]));}}s.push(pts[n-1]);const L=[],R=[];const m=s.length;for(let i=0;i<m;i++){const a=s[Math.max(0,i-1)],b=s[Math.min(m-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const q=i/(m-1);const h=w/2*Math.min(1,q<t0?0.25+0.75*q/t0:1,q>1-t1?0.25+0.75*(1-q)/t1:1);L.push([s[i][0]-dy*h,s[i][1]+dx*h]);R.push([s[i][0]+dy*h,s[i][1]-dx*h]);}c.beginPath();c.moveTo(...L[0]);L.forEach(p=>c.lineTo(...p));R.reverse().forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=col;c.fill();}
// Cel fill: path() draws the shape; base colour, then hard-edged shadow shapes clipped inside, then an even outline.
export function cel(c,path,base,{shade=null,shadeCol='#0004',light=null,lightCol='#fff6',line='#1d1230',lw=5}={}){c.save();c.beginPath();path(c);c.fillStyle=base;c.fill();c.save();c.clip();if(shade){c.beginPath();shade(c);c.fillStyle=shadeCol;c.fill();}if(light){c.beginPath();light(c);c.fillStyle=lightCol;c.fill();}c.restore();if(lw){c.beginPath();path(c);c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.strokeStyle=line;c.stroke();}c.restore();}
const _im={};export const img=n=>_im[n];
export async function loadImages(list){await Promise.all(list.map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{_im[n]=i;r();};i.onerror=()=>r();i.src='/assets/'+n;})));}
// Draw an image to cover a box; zoom>1 pushes in; ox,oy (-1..1) move the crop.
export function cover(c,im,x=0,y=0,w=W,h=H,zoom=1,ox=0,oy=0){if(!im)return;const s=Math.max(w/im.width,h/im.height)*zoom;const iw=w/s,ih=h/s;c.drawImage(im,(im.width-iw)/2*(1+ox),(im.height-ih)/2*(1+oy),iw,ih,x,y,w,h);}
const _cv={};export function layer(name,w=W,h=H){let q=_cv[name];if(!q){q=_cv[name]=document.createElement('canvas');}if(q.width!==w||q.height!==h){q.width=w;q.height=h;}const c=q.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';c.clearRect(0,0,w,h);return [q,c];}
