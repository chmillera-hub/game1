// Yellow subtitles with a black outline, as on a 1990s subtitled tape. Times come from audio/lines.json.
import {W,clamp} from './lib.js';
let L=[];
export async function loadSubs(){try{L=await (await fetch('/audio/lines.json')).json();if(!Array.isArray(L))L=L.lines||[];}catch(e){L=[];}
 const own=await fetch('/src/subs.json').then(r=>r.ok?r.json():null).catch(()=>null);
 if(own)L=own.map(s=>{const a=L.find(q=>q.id===s.from),b=L.find(q=>q.id===(s.to||s.from));return {text:s.text,start:a?a.start+(s.shift||0):s.start,end:b?b.end:s.end,who:s.who};});
 L=L.map((q,i)=>({text:q.text,who:q.who||q.speaker,start:q.start-0.04,end:Math.min(Math.max(q.end+0.45,q.start+1.0),(L[i+1]?.start??99)-0.09)}));const CUT=[1.10,3.00,4.50,7.00,8.40,10.10,12.90,16.00,20.00,22.70,26.00,29.00,30.70,34.20,36.00,38.10,40.10,42.20];for(const q of L)for(const x of CUT)if(q.end>x-0.02&&q.end-x<0.30&&q.start<x-0.5)q.end=x-0.02; // never hang over a cut for a few frames
 return L;}
function wrap(c,s,max){if(s.includes('\n'))return s.split('\n');if(c.measureText(s).width<=max)return [s];const w=s.split(' ');let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),m=Math.max(c.measureText(a).width,c.measureText(b).width);if(!best||m<best[0])best=[m,a,b];}return best.slice(1);}
export function drawSubs(c,t){const q=L.find(s=>t>=s.start&&t<s.end);if(!q||!q.text)return;c.save();c.setTransform(1,0,0,1,0,0);c.font='bold 58px "Liberation Sans", Arial, Helvetica, sans-serif';c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';const R=wrap(c,q.text,1180),base=1016-(R.length-1)*66;R.forEach((s,i)=>{const y=base+i*66;c.lineWidth=13;c.strokeStyle='rgba(5,2,12,0.55)';c.strokeText(s,W/2+3,y+4);c.lineWidth=10;c.strokeStyle='#0a0612';c.strokeText(s,W/2,y);c.fillStyle=q.who==='FEAR'?'#fff6e6':'#ffe24a';c.fillText(s,W/2,y);});c.restore();}
