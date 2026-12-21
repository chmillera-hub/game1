// Puts the shots on the timeline. window.renderAt(seconds) draws one finished frame.
import {W,H,layer,loadImages} from './lib.js';import {film} from './post.js';import {loadSubs,drawSubs} from './subs.js';
export const CUTS=[0,1.10,3.00,4.50,7.00,8.40,10.10,12.90,16.00,20.00,22.70,26.00,29.00,30.70,34.20,36.00,38.10,40.10,42.20,45.00];
export const ID=i=>'s'+String(i+1).padStart(2,'0');
const S=[];const cv=document.getElementById('c');cv.width=W;cv.height=H;const out=cv.getContext('2d');
window.boot=async(only)=>{const pick=window.SHOTDIR?{}:await fetch('/src/pick.json').then(r=>r.ok?r.json():{}).catch(()=>({}));await loadImages(window.ASSETS||[]);await document.fonts.load('40px Mincho');await document.fonts.load('40px Dela');await document.fonts.ready;await loadSubs();for(let i=0;i<19;i++){if(only&&!only.includes(ID(i)))continue;try{S[i]=(await import(`${window.SHOTDIR||'/src/shots/'+(pick[ID(i)]?pick[ID(i)]+'/':'')}${ID(i)}.js`)).default;}catch(e){console.log(ID(i),'not loaded:',e.message);}}return S.map((s,i)=>s?ID(i):null).filter(Boolean);};
window.renderAt=(t,{raw=false,subs=true}={})=>{let i=CUTS.findIndex((a,j)=>t>=a-1e-6&&t<CUTS[j+1]-1e-6);if(i<0)i=18;const u=Math.max(0,t-CUTS[i]),d=CUTS[i+1]-CUTS[i];const [q,c]=layer('frame');c.fillStyle='#0b0616';c.fillRect(0,0,W,H);
 if(S[i]){c.save();try{S[i].draw(c,u,u/d,d);}catch(e){console.log(ID(i),'at',u.toFixed(2),e.stack);}while(c.__n)c.restore();c.restore();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';}else{c.fillStyle='#888';c.font='60px sans-serif';c.fillText(ID(i)+' '+u.toFixed(2),600,540);}
 if(raw)out.drawImage(q,0,0);else film(out,q,t,S[i]?.film||{});if(subs)drawSubs(out,t);return cv;};
window.READY=true;
