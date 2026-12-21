"""Helpers: buses, FM instruments, noise tools, reverb, fluidsynth stems."""
import numpy as np, subprocess, os, tempfile, mido, soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
SR=48000; N=SR*45; EXTRA=SR*3
SF2='/usr/share/sounds/sf2/FluidR3_GM.sf2'
db=lambda x:10**(x/20)
mf=lambda m:440*2**((m-69)/12)
def T(d): return np.arange(int(d*SR))/SR
def rng(s): return np.random.default_rng(s)
def noise(d,s=1): return rng(s).standard_normal(int(d*SR))
def filt(x,kind,f,o=2):
    return sosfilt(butter(o,f,kind,fs=SR,output='sos'),x,axis=0)
def lp(x,f,o=2): return filt(x,'low',f,o)
def hp(x,f,o=2): return filt(x,'high',f,o)
def bp(x,a,b,o=2): return filt(x,'band',[a,b],o)
def swlp(x,f,q=.9):
    """time-varying state variable low/band pass; f = array of Hz. returns (low,band)"""
    g=np.tan(np.pi*np.clip(f,20,15000)/SR); k=1/q; lo=np.empty_like(x); ba=np.empty_like(x); a=b=0.
    a1=1/(1+g*(g+k)); a2=g*a1; a3=g*a2
    for i,(v,p,r,s) in enumerate(zip(x.tolist(),a1.tolist(),a2.tolist(),a3.tolist())):
        v3=v-b; v1=p*a+r*v3; v2=b+r*a+s*v3; a=2*v1-a; b=2*v2-b; lo[i]=v2; ba[i]=v1
    return lo,ba
def env(d,pts):
    t=T(d); return np.interp(t,[p[0] for p in pts],[p[1] for p in pts])
def exp(d,tau,a=.002):
    t=T(d); e=np.exp(-t/tau)*np.minimum(1,t/a); r=min(len(e),int(.02*SR)); e[-r:]*=np.linspace(1,0,r); return e
def osc(f,d=None):
    f=np.full(int(d*SR),float(f)) if np.isscalar(f) else f
    return np.sin(2*np.pi*np.cumsum(f)/SR)
class Bus:
    def __init__(s): s.d=np.zeros((N+EXTRA,2)); s.w=np.zeros((N+EXTRA,2))
    def add(s,x,t,g=0,pan=0,wet=.2):
        i=int(round(t*SR)); x=np.asarray(x)*db(g)
        if x.ndim==1:
            a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a),x*np.sin(a)],1)*1.2
        n=min(len(x),N+EXTRA-i)
        s.d[i:i+n]+=x[:n]; s.w[i:i+n]+=x[:n]*wet
    def out(s,ir): 
        w=np.stack([fftconvolve(s.w[:,c],ir[:,c])[:N+EXTRA] for c in(0,1)],1)
        return s.d+w
def ir(sec,seed=5,bright=6000,pre=.018):
    n=int(sec*1.3*SR); r=rng(seed).standard_normal((n,2)); t=np.arange(n)/SR
    hi=r*np.exp(-t*6.9/(sec*.55))[:,None]; lo=lp(r,1500)*np.exp(-t*6.9/sec)[:,None]*1.6
    x=hp(lp(hi*.6+lo,bright),160); x[:int(.03*SR)]*=np.linspace(.2,1,int(.03*SR))[:,None]
    x=np.vstack([np.zeros((int(pre*SR),2)),x]); return x/np.sqrt((x**2).sum(0))*1.0
def stem(tracks):
    """tracks: list of dict(prog, notes=[(t,dur,midi,vel)], cc=[(t,ctrl,val)], pan, drum). one wav each -> dict name->stereo"""
    out={}
    procs=[]; td=tempfile.mkdtemp()
    for nm,tr in tracks.items():
        m=mido.MidiFile(ticks_per_beat=500); k=mido.MidiTrack(); m.tracks.append(k); ch=9 if tr.get('drum') else 0
        ev=[(0,0,mido.Message('program_change',channel=ch,program=tr.get('prog',0))),(0,0,mido.Message('control_change',channel=ch,control=7,value=110))]
        for t,c,v in tr.get('cc',[]): ev.append((t,1,mido.Message('control_change',channel=ch,control=c,value=int(np.clip(v,0,127)))))
        for t,d,p,v in tr['notes']:
            ev.append((t,3,mido.Message('note_on',channel=ch,note=int(p),velocity=int(np.clip(v,1,127))))); ev.append((t+d,2,mido.Message('note_off',channel=ch,note=int(p))))
        ev.append((46,9,mido.Message('control_change',channel=ch,control=7,value=110)))
        ev.sort(key=lambda e:(round(e[0]*1000),e[1])); last=0
        for t,_,msg in ev:
            q=int(round(t*1000)); msg.time=q-last; last=q; k.append(msg)
        f=f'{td}/{nm}.mid'; m.save(f)
        procs.append((nm,subprocess.Popen(['fluidsynth','-ni','-q','-g','0.6','-R','0','-C','1' if tr.get('chorus') else '0','-r',str(SR),'-O','float','-F',f[:-3]+'wav',SF2,f],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)))
        if len(procs)%3==0: procs[-1][1].wait()
    for nm,p in procs:
        p.wait(); a,_=sf.read(f'{td}/{nm}.wav'); a=a[:N+EXTRA]; b=np.zeros((N+EXTRA,2)); b[:len(a)]=a; out[nm]=b
    return out
# --- FM instruments
def ep(m,d,v=.8):
    """DX style electric piano"""
    d2=d+.5; t=T(d2); f=mf(m); r=np.where(t<d,1,np.exp(-(t-d)/.09))
    tine=np.sin(2*np.pi*f*14*t)*np.exp(-t/.09)*.45*v
    body=np.sin(2*np.pi*f*t+(1.4*v*np.exp(-t/.7)+.15)*np.sin(2*np.pi*f*1.001*t)); b2=np.sin(2*np.pi*f*1.004*t+tine)
    x=(body*.55+b2*.5)*np.exp(-t/(2.4*(60/m)))*np.minimum(1,t/.002)*r*v
    trem=.18*np.sin(2*np.pi*4.6*t); return np.stack([x*(1+trem),x*(1-trem)],1)*.5
def bell(m,d=3,v=.8,ratio=3.5,idx=2.2):
    t=T(d); f=mf(m); mo=np.sin(2*np.pi*f*ratio*t)*idx*np.exp(-t/(d*.16))
    x=np.sin(2*np.pi*f*t+mo)*np.exp(-t/(d*.24))+.4*np.sin(2*np.pi*f*2.003*t+mo*.4)*np.exp(-t/(d*.13))
    y=np.sin(2*np.pi*f*1.003*t+mo)*np.exp(-t/(d*.24))+.4*np.sin(2*np.pi*f*1.997*t+mo*.4)*np.exp(-t/(d*.13))
    e=np.minimum(1,t/.002); e[-2400:]*=np.linspace(1,0,2400); return np.stack([x,y],1)*e[:,None]*v*.4
def saw(f,t,h=14):
    p=np.cumsum(np.broadcast_to(f,t.shape))/SR; return sum(np.sin(2*np.pi*p*k)/k for k in range(1,h) if np.max(f)*k<18000)
def synbrass(m,d,v=.8):
    t=T(d+.12); f=mf(m)*(1-.03*np.exp(-t/.03)); L=saw(f*1.004,t)+saw(f*.999,t); R=saw(f*.996,t)+saw(f*1.001,t)
    a=np.minimum(1,t/.02)*np.where(t<d,1,np.exp(-(t-d)/.04))
    x=np.stack([L,R],1); o=lp(x,3800)*.6+lp(x,1100)*.6; return o*a[:,None]*v*.22
