"""All spoken lines (Kokoro TTS). Writes wav/lNN.wav, wav/br_*.wav (breaths), voice_dry.wav and lines.json. SR 48000.
python tts.py        everything
python tts.py fear   only Fear's lines and breaths again, the narrator takes in wav/ are reused"""
import sys
import json, subprocess, os, numpy as np, soundfile as sf
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__)); SR=48000
M=os.environ.get('KOKORO_DIR',H+'/models').rstrip('/')+'/'   # folder with kokoro.onnx and voices.bin
L=[(0.45,'N',"My fear kept pulling the fire alarm.",.98,0),
(3.15,'N',"Because in the back of my mind stood the void.",.93,0),
(6.25,'N',"Huge.",.86,0),(7.45,'N',"Unmoving.",.88,0),(8.75,'N',"Pure darkness.",.88,0),
(10.40,'N',"Fear, we need to put you in a time-out.",.96,-2.5),
(13.06,"N","So I put my fear into a cage.",1.16,0.5),
(16.35,'N',"Then, when I wasn't looking, the void unlocked it.",.94,0),
(20.35,'F',"Why are you doing this?!",1.05,1),(21.75,'N',"my fear cried.",.98,-.5),
(22.90,'F',"You're supposed to hurt me.",.80,-2),
(26.30,'N',"Then it felt a hand on its shoulder.",.90,-1),
(29.30,'N',"It looked up.",.88,-.5),
(30.90,'N',"And instead of pure darkness, it saw galaxies.",.84,0),
(36.30,'N',"Then a gentle push, back to my other emotions.",.92,0),
(40.50,'N',"After that, I may have shed a tear or two myself.",.86,-.5)]
from hoarse import rough,whisper,warp,f_
ONLY='fear' in sys.argv
from kokoro_onnx import Kokoro
k=Kokoro(M+'kokoro.onnx',M+'voices.bin'); gs=k.get_voice_style
sty={'N':gs('af_heart')*.5+gs('am_michael')*.5,'F':gs('am_adam')*.6+gs('af_nicole')*.4}
def trim(a,thr=.018):
    i=np.where(np.abs(a)>thr*np.abs(a).max())[0]; return a[max(0,i[0]-240):i[-1]+1400]
def say(sp,tx,spd,ph=False):
    s,_=k.create(tx,voice=sty[sp],speed=spd,lang='en-us',is_phonemes=ph); return trim(resample_poly(np.asarray(s,float).ravel(),2,1))
def bump(n,pts): return np.interp(np.arange(int(n*1.05))/n,[p[0] for p in pts],[p[1] for p in pts])
def fear_why():
    a=say('F',"Why are you doing this?!",1.08); n=len(a)
    a=warp(a,bump(n,[(0,.95),(.50,.98),(.52,1.0),(.535,1.30),(.585,1.24),(.60,.97),(1,.92)]))   # the voice cracks on "doing"
    y,p=rough(a,.55,.45,.10,2.6,3); print('why f0 %.0f'%p); return y
def fear_hurt():
    a=say('F',"You're supposed to... hurt me.",.84); n=len(a); a=warp(a,np.full(int(n/.95),.95)); n=len(a)
    e=np.convolve(np.abs(a),np.ones(960)/960,'same'); i=int(.5*n)+int(np.argmin(e[int(.5*n):int(.78*n)])); g=int(.24*SR)
    a1,a2=a[:i].copy(),a[i:].copy(); a1[-500:]*=np.linspace(1,0,500); a2[:300]*=np.linspace(0,1,300)
    y1,p=rough(a1,.75,.4,.14,1.5,5); y2,_=rough(a2,1.05,.5,.22,1.4,8,.02); print('hurt f0 %.0f split %.2f'%(p,i/n))
    return np.concatenate([y1,np.zeros(g),y2*.74])
def breaths():
    """adult breaths, sobs and grunts from the same throat"""
    ah=say('F','hˈɑː',.62,True); uh=say('F','hˈʌ',.8,True); ug=say('F','Ugh!',.95); hh=say('F','hˈə hə hə',.9,True)
    nz=lambda x:x/np.abs(x).max()*.5
    fd=lambda x,i,o:x*np.minimum(1,np.minimum(np.arange(len(x))/(i*SR),np.arange(len(x))[::-1]/(o*SR)))
    r={}
    w=lambda x,s,q=1.:f_(f_(whisper(x,s,420,q),'high',420),'low',7500)
    trem=lambda x,f,d,s:x*(1-d*(.5+.5*np.sin(2*np.pi*f*np.arange(len(x))/SR+2*np.interp(np.arange(len(x)),np.linspace(0,len(x),9),np.random.default_rng(s).standard_normal(9)))))
    r['gasp']=fd(w(ah,1)[::-1],.05,.012)[-int(.34*SR):]; r['gasp']=fd(r['gasp'],.12,.015)
    r['inhale']=trem(fd(w(ah,2,1.0)[::-1],.2,.04),11,.55,1)
    r['exhale']=trem(fd(w(ah,3,1.5),.05,.45),8,.6,2)
    r['calm']=fd(w(ah,4,1.6),.12,.6)
    for i,(src,pt) in enumerate([(ug,.93),(uh,.9),(ug,.88),(uh,1.0)]):
        y,_=rough(warp(src,np.full(len(src),pt)),.7,.6,.05,3,20+i); r[f'grunt{i}']=fd(y,.004,.08)
    for i,pt in enumerate((.95,.9,.86)):
        y,_=rough(warp(uh,np.full(len(uh),pt)),1.3,.55,.2,1.5,30+i,.03); r[f'sob{i}']=fd(y,.01,.12)
    y,_=rough(warp(hh,np.full(len(hh),.88)),1.5,.6,.2,1.4,40,.03); r['sobs']=fd(y,.01,.15)
    for n_,x in r.items(): sf.write(f'{H}/wav/br_{n_}.wav',nz(x),SR); print('breath',n_,'%.2f s'%(len(x)/SR),end=' | ')
    print()
breaths()
out=np.zeros(SR*45); meta=[]
for n,(st,sp,tx,spd,g) in enumerate(L):
    end=(L[n+1][0] if n+1<len(L) else 44.6)-.05; f=f'{H}/wav/l{n+1:02d}.wav'; reuse=ONLY and sp!='F' and os.path.exists(f)
    if sp=='F': a=fear_why() if 'Why' in tx else fear_hurt()
    elif reuse: a=sf.read(f)[0]
    else:
        for _ in range(5):
            a=say(sp,tx if tx[0].isupper() else tx[0].upper()+tx[1:],spd)
            if st+len(a)/SR<=end: break
            spd=min(1.5,spd*(len(a)/SR)/(end-st)*1.02)
    if not reuse:
        a[:120]*=np.linspace(0,1,120); a[-1200:]*=np.linspace(1,0,1200)
        v=np.abs(a); r=np.sqrt(np.mean(a[v>.1*v.max()]**2)); a=a*10**((-19+g)/20)/r
        sf.write(f,a,SR)
    assert st+len(a)/SR<=end+.05,(tx,st+len(a)/SR,end)
    i=int(st*SR); out[i:i+len(a)]+=a
    N=int(np.ceil(len(a)/2000)); e=np.array([np.sqrt(np.mean(a[j*2000:(j+1)*2000]**2)) for j in range(N)]); e=np.clip(e/np.percentile(e,95),0,1)**.8
    meta.append(dict(id=f'l{n+1:02d}',speaker='FEAR' if sp=='F' else 'NARRATOR',text=tx,start=st,end=round(st+len(a)/SR,3),fps=24,loudness=[round(float(x),3) for x in e]))
    if sp=='F': print(n+1,st,round(st+len(a)/SR,2),'limit',round(end,2),tx)
sf.write(H+'/voice_dry.wav',out,SR); json.dump(meta,open(H+'/lines.tmp','w'),indent=1,ensure_ascii=False); os.replace(H+'/lines.tmp',H+'/lines.json')
