// Save single full-size frames without film look or subtitles: node tools/frame.js 20.6,43.5 out/raw
import fs from 'fs';import path from 'path';import {ROOT} from './server.js';import {open} from './page.js';
const [,,times,dir='out/raw',w='1440']=process.argv;const {p,close}=await open(null,true);fs.mkdirSync(path.resolve(ROOT,dir),{recursive:true});
for(const t of times.split(',')){const d=await p.evaluate(([t,w])=>{const v=window.renderAt(t,{raw:true,subs:false});if(w==1440)return v.toDataURL('image/png');const q=document.createElement('canvas');q.width=w;q.height=w*0.75;const c=q.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(v,0,0,q.width,q.height);return q.toDataURL('image/png');},[+t,+w]);fs.writeFileSync(path.resolve(ROOT,dir,`f${(+t).toFixed(2)}.png`),Buffer.from(d.split(',')[1],'base64'));}
await close();console.log('done');
