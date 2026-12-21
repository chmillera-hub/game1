// The film look: back-lit bloom, soft scan, plum blacks, grain, gate weave, specks and vignette.
import {W,H,clamp,rnd,noise,layer} from './lib.js';
const N=6;let tiles=null,vig=null;
function grain(){tiles=[];for(let k=0;k<N;k++){const q=document.createElement('canvas');q.width=q.height=512;const g=q.getContext('2d'),d=g.createImageData(512,512);let s=12345+k*7919;const r=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;};for(let i=0;i<d.data.length;i+=4){const v=128+(r()+r()+r()-1.5)*92;d.data[i]=v+(r()-0.5)*16;d.data[i+1]=v;d.data[i+2]=v+(r()-0.5)*22;d.data[i+3]=255;}g.putImageData(d,0,0);tiles.push(q);}}
export function film(c,src,t,{bloom=0.26,grainA=0.2,weave=1,lift=0.5}={}){if(!tiles)grain();
 const f=Math.floor(t*24+1e-6),wx=weave*(1.3*noise(t*2.1,3)+0.5*(rnd(f)-0.5)),wy=weave*(1.5*noise(t*1.7,8)+0.7*(rnd(f+50)-0.5));
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';c.fillStyle='#05020c';c.fillRect(0,0,W,H);
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.drawImage(src,wx-4,wy-3,W+8,H+6);
 c.globalAlpha=0.34;c.drawImage(src,wx-4+1.4,wy-3+0.6,W+8,H+6);c.globalAlpha=1;      // tiny double image: optical softness of a 16 mm print
 c.globalCompositeOperation='screen';c.globalAlpha=lift;c.drawImage(c.canvas,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';      // printed up a little so dark scenes read on a phone
 const [bq,b]=layer('bloom',W/6,H/6);b.filter='brightness(0.78) contrast(2.6) saturate(1.2)';b.drawImage(src,0,0,W/6,H/6);b.filter='none';
 const [b2q,b2]=layer('bloom2',W/6,H/6);b2.filter='blur(5px)';b2.drawImage(bq,0,0);b2.filter='blur(15px)';b2.globalAlpha=0.55;b2.globalCompositeOperation='lighter';b2.drawImage(bq,0,0);b2.filter='none';
 c.globalCompositeOperation='screen';c.globalAlpha=bloom;c.drawImage(b2q,0,0,W,H);
 c.globalCompositeOperation='lighten';c.globalAlpha=1;c.fillStyle='#0c0716';c.fillRect(0,0,W,H);           // blacks never go fully black on a print
 c.globalCompositeOperation='saturation';c.globalAlpha=0.16;c.fillStyle='#807a78';c.fillRect(0,0,W,H);          // slightly faded dyes
 c.globalCompositeOperation='soft-light';c.globalAlpha=0.2;c.fillStyle='#ffc98f';c.fillRect(0,0,W,H);
 if(!vig){vig=document.createElement('canvas');vig.width=W/4;vig.height=H/4;const g=vig.getContext('2d'),r=g.createRadialGradient(W/8,H/8,H/4*0.5,W/8,H/8,H/4*0.95);r.addColorStop(0,'rgba(6,2,14,0)');r.addColorStop(1,'rgba(6,2,14,0.62)');g.fillStyle=r;g.fillRect(0,0,W/4,H/4);}
 c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(vig,0,0,W,H);
 c.globalCompositeOperation='overlay';c.globalAlpha=grainA;const q=tiles[f%N],ox=-Math.floor(rnd(f*1.3)*500),oy=-Math.floor(rnd(f*2.7)*500);for(let y=oy;y<H;y+=768)for(let x=ox;x<W;x+=768)c.drawImage(q,x,y,768,768);
 c.globalCompositeOperation='source-over';for(let i=0;i<3;i++)if(rnd(f*7.7+i*13)>0.86){c.globalAlpha=0.55;c.fillStyle=rnd(f+i)>0.4?'#f4ead8':'#120a1c';c.beginPath();c.ellipse(rnd(f*3+i)*W,rnd(f*5+i)*H,1.5+2.5*rnd(f+i*3),1+1.5*rnd(f+i*4),rnd(f)*3,0,7);c.fill();}
 c.restore();}
