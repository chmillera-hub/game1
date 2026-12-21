// Look at moments of one shot (or of the whole film) with the finished film look.
//   node tools/still.js s04 0.2,1.1,2.3 out/x.jpg [cols] [cellW]      seconds inside that shot
//   node tools/still.js all 0.5,3.2,18.8 out/x.jpg [cols] [cellW]     seconds of the film
import fs from 'fs';import path from 'path';import {ROOT} from './server.js';import {open} from './page.js';
const [,,shot='all',times='0',out='out/still.jpg',cols='3',cw='640']=process.argv;const CUTS=[0,1.10,3.00,4.50,7.00,8.40,10.10,12.90,16.00,20.00,22.70,26.00,29.00,30.70,34.20,36.00,38.10,40.10,42.20,45.00];
const base=shot==='all'?0:CUTS[+shot.slice(1)-1];const T=times.split(',').map(x=>base+ +x);const need=shot==='all'?null:[shot];
const {p,close}=await open(need);
const d=await p.evaluate(({T,cols,cw,base})=>{const ch=cw*0.75,q=document.createElement('canvas');q.width=Math.min(cols,T.length)*cw;q.height=Math.ceil(T.length/cols)*ch;const c=q.getContext('2d');c.imageSmoothingQuality='high';T.forEach((t,i)=>{const s=performance.now();const v=window.renderAt(t);const x=(i%cols)*cw,y=Math.floor(i/cols)*ch;c.drawImage(v,x,y,cw,ch);c.fillStyle='#fff';c.font='16px sans-serif';c.fillText((t-base).toFixed(2),x+8,y+20);console.log('t',(t-base).toFixed(2),Math.round(performance.now()-s)+' ms');});return q.toDataURL('image/jpeg',0.9);},{T,cols:+cols,cw:+cw,base});
fs.mkdirSync(path.dirname(path.resolve(ROOT,out)),{recursive:true});fs.writeFileSync(path.resolve(ROOT,out),Buffer.from(d.split(',')[1],'base64'));await close();console.log('wrote',out);
