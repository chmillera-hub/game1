// Turns a painted picture into a moving shot: depth parallax, puppet zones (trembling, breathing, wind), and real light on the relief.
import {W,H,img,mix} from './lib.js';
const VS=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D I,D;uniform vec4 cam,cam2,za[14],zb[14],la[4],lb[4],cut,tint,mk;uniform vec3 amb;uniform vec4 gr;uniform float asp,relief;
float dep(vec2 s){return texture(D,clamp(s,0.,1.)).r;}
void main(){vec2 q=v-.5;q.x*=asp;float cr=cos(cam.w),sr=sin(cam.w);q=mat2(cr,-sr,sr,cr)*q;q.x/=asp;q/=cam.z;vec2 p=q+.5+cam.xy;
 vec2 s=p;for(int i=0;i<7;i++){float d=dep(s)-cam2.w;s=p-cam2.xy*d-q*cam2.z*d;}
 for(int i=0;i<14;i++){if(za[i].z<=0.)continue;vec2 r=(s-za[i].xy)/za[i].zw;float w=1.-smoothstep(0.,1.,length(r));if(w<=0.)continue;w=w*w*(3.-2.*w);vec2 k=s-za[i].xy;k.x*=asp;float an=-zb[i].w*w,ca=cos(an),sa=sin(an);k=mat2(ca,-sa,sa,ca)*k;k/=mix(1.,zb[i].z,w);k.x/=asp;s=za[i].xy+k-zb[i].xy*w;}
 vec3 c=texture(I,clamp(s,.001,.999)).rgb;float d=dep(s);
 vec2 e=vec2(.006,0.);vec3 n=normalize(vec3((dep(s-e.xy)-dep(s+e.xy))*relief,(dep(s-e.yx)-dep(s+e.yx))*relief,1.));
 vec3 L=amb;for(int i=0;i<4;i++){if(lb[i].a==0.)continue;vec3 l=vec3(la[i].xy-v,la[i].z-d*.35);l.x*=asp;float at=1./(1.+dot(l,l)/(la[i].w*la[i].w));float f=max(dot(n,normalize(l)),0.);L+=lb[i].rgb*lb[i].a*at*(f*.85+pow(f,6.)*.9);}
 c*=L;float y=dot(c,vec3(.3,.59,.11));c=mix(vec3(y),c,gr.x);c=(c-.42)*gr.y+.42+gr.z;c=mix(c,y*tint.rgb*1.7,tint.a);
 float al=cut.w>0.?smoothstep(cut.x,cut.y,d):1.;if(cut.w>1.5)al=1.-al;if(mk.z>0.)al*=1.-smoothstep(.62,1.,length((s-mk.xy)/mk.zw));o=vec4(clamp(c,0.,1.)*al,al);}`;
let G=null;const TX={};
function init(){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('webgl2',{premultipliedAlpha:true,alpha:true,preserveDrawingBuffer:true,antialias:false});if(!g)throw new Error('no WebGL');const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(x));return x;};const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);const u=n=>g.getUniformLocation(p,n);g.uniform1i(u('I'),0);g.uniform1i(u('D'),1);G={cv,g,p,u:Object.fromEntries(['cam','cam2','za','zb','la','lb','cut','tint','mk','amb','gr','asp','relief'].map(n=>[n,u(n)]))};}
function tex(n,unit){const {g}=G,i=img(n);if(!i)return false;g.activeTexture(g.TEXTURE0+unit);if(!TX[n]){TX[n]=g.createTexture();g.bindTexture(g.TEXTURE_2D,TX[n]);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);}else g.bindTexture(g.TEXTURE_2D,TX[n]);return true;}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
// plate(c,'s10a',{...}) draws assets/p_s10a.jpg with its depth map assets/d_s10a.jpg over the whole frame.
//  zoom (1.06+ hides edges), x,y pan (fractions of the picture), rot (radians)
//  px,py parallax shift, dolly push into depth, focus = depth that stays still (0 far .. 1 near)
//  zones [{x,y,rx,ry, dx,dy, s:1, r:0}]: ellipse in picture fractions that moves by dx,dy, scales by s, turns by r, fading to its edge
//  lights [{x,y,z:.35,r:.5,color:'#ff3322',i:1}]: x,y in frame fractions; amb = base light (number or [r,g,b]); relief = how strong the depth modelling is
//  sat, con, lift; tint:'#rrggbb', tintAmt 0..1; cut:[lo,hi] keeps only what is nearer than that depth (cutBack:true keeps the far part)
//  mask {x,y,rx,ry}: draw only this soft ellipse of the picture, to swap in another drawing of the eyes or mouth on top of the first
export function plate(c,name,o={}){if(!G)init();const {g,u,cv}=G;if(!tex('p_'+name+'.jpg',0)){c.save();c.fillStyle='#141018';c.fillRect(0,0,W,H);c.fillStyle='#666';c.font='40px sans-serif';c.fillText('waiting for p_'+name+'.jpg',420,540);c.restore();return false;}if(!tex('d_'+name+'.jpg',1))tex('p_'+name+'.jpg',1);const im=img('p_'+name+'.jpg');
 const z=o.zoom??1.06;g.viewport(0,0,W,H);g.uniform1f(u.asp,W/H);const ia=im.width/im.height,tall=(W/H)/ia;     // tall pictures (ia<4/3): one frame shows 1/tall of the height
 g.uniform4f(u.cam,o.x||0,o.y||0,z,o.rot||0);g.uniform4f(u.cam2,o.px||0,o.py||0,o.dolly||0,o.focus??0.5);const A=new Float32Array(56),B=new Float32Array(56);(o.zones||[]).slice(0,14).forEach((q,i)=>{A.set([q.x,q.y,q.rx||.1,q.ry||q.rx||.1],i*4);B.set([q.dx||0,q.dy||0,q.s??1,q.r||0],i*4);});g.uniform4fv(u.za,A);g.uniform4fv(u.zb,B);const P=new Float32Array(16),C=new Float32Array(16);(o.lights||[]).slice(0,4).forEach((q,i)=>{P.set([q.x,q.y,q.z??.35,q.r??.5],i*4);C.set([...rgb(q.color||'#ffffff'),q.i??1],i*4);});g.uniform4fv(u.la,P);g.uniform4fv(u.lb,C);const a=o.amb??1;g.uniform3fv(u.amb,Array.isArray(a)?a:[a,a,a]);g.uniform4f(u.gr,o.sat??1,o.con??1,o.lift??0,0);g.uniform4f(u.tint,...(o.tint?rgb(o.tint):[0,0,0]),o.tint?(o.tintAmt??.5):0);g.uniform4f(u.cut,o.cut?o.cut[0]:0,o.cut?o.cut[1]:1,0,o.cut?(o.cutBack?2:1):0);g.uniform1f(u.relief,o.relief??5);const m=o.mask;g.uniform4f(u.mk,...(m?[m.x,m.y,m.rx,m.ry||m.rx]:[0,0,0,0]));
 g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3);c.save();if(o.alpha!=null)c.globalAlpha*=o.alpha;if(o.blend)c.globalCompositeOperation=o.blend;if(o.blur)c.filter=`blur(${o.blur}px)`;c.drawImage(cv,0,0);c.restore();return true;}
