import http from 'http';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const T={'.js':'text/javascript','.html':'text/html','.png':'image/png','.jpg':'image/jpeg','.ttf':'font/ttf','.json':'application/json','.webp':'image/webp'};
export function serve(){return new Promise(r=>{const s=http.createServer((q,a)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){a.writeHead(404);a.end();}else{a.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});a.end(d);}});}).listen(0,'127.0.0.1',()=>r(s));});}
