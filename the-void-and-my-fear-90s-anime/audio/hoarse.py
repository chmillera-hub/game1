"""Turns a clean TTS take into a raw, hoarse adult voice: breath layer, sub-harmonic roughness, tremor, crack, close mic."""
import numpy as np
from scipy.signal import stft, istft, butter, sosfilt, sosfiltfilt
from scipy.ndimage import uniform_filter1d
SR=48000
def f_(x,k,f,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
def whisper(a,seed=1,width=420,stretch=1.):
    """noise vocoder: keeps the mouth shapes, throws the vocal cords away = human breath"""
    n=1536; h=384; _,_,Z=stft(np.pad(a,(0,n)),SR,nperseg=n,noverlap=n-h); M=uniform_filter1d(np.abs(Z),max(3,int(width/(SR/n))),axis=0)
    if stretch!=1:
        q=int(M.shape[1]*stretch); u=np.linspace(0,M.shape[1]-1.001,q); i=u.astype(int); M=M[:,i]*(1-(u-i))+M[:,i+1]*(u-i); a=np.interp(np.linspace(0,len(a)-1,int(len(a)*stretch)),np.arange(len(a)),a)
    w=np.random.default_rng(seed).standard_normal(len(a)+n); _,_,W=stft(w,SR,nperseg=n,noverlap=n-h); k=min(W.shape[1],M.shape[1])
    _,y=istft(W[:,:k]*M[:,:k],SR,nperseg=n,noverlap=n-h); y=np.pad(y,(0,max(0,len(a)-len(y))))[:len(a)]
    return y*np.sqrt((a**2).mean()/((y**2).mean()+1e-12))
def f0(a,lo=65,hi=330,hop=480):
    x=f_(a,'low',900); n=1920; out=[]
    for i in range(0,len(x),hop):
        s=x[i:i+n]; s=np.pad(s,(0,n-len(s)))*np.hanning(n); F=np.fft.rfft(s,4096); r=np.fft.irfft(np.abs(F)**2)
        a0,b0=int(SR/hi),int(SR/lo); j=a0+int(np.argmax(r[a0:b0])); out.append(SR/j if r[0]>1e-4 and r[j]>.33*r[0] else 0)
    return np.array(out)
def warp(a,curve):
    """pitch curve (multiplier per sample) by varispeed"""
    pos=np.cumsum(curve); pos=pos[pos<len(a)-1]; return np.interp(pos,np.arange(len(a)),a)
def rough(a,breath=.5,growl=.35,tremor=.12,drive=1.6,seed=1,wob=.012):
    n=len(a); r=np.random.default_rng(seed); t=np.arange(n)/SR
    slow=np.interp(np.arange(n),np.linspace(0,n,max(4,int(n/SR*13))),r.standard_normal(max(4,int(n/SR*13))))
    a=warp(a,1+wob*slow); n=len(a); t=np.arange(n)/SR; slow=slow[:n]
    p=f0(a); good=p>0; p=np.interp(np.arange(len(p)),np.where(good)[0],p[good]) if good.any() else np.full(len(p),110.)
    fi=np.interp(np.arange(n),np.arange(len(p))*480,p); ph=2*np.pi*np.cumsum(fi/2)/SR+.8*slow
    a=a/np.sqrt((a**2).mean()); g=np.clip(growl*(1+.6*slow),0,.8); v=a*(1-g*(.5+.5*np.sin(ph)))
    v=np.tanh(v*drive*.7)/.7/drive**.6
    w=whisper(a,seed); w=f_(w,'high',700); x=v+breath*w*1.25
    x=x*(1+tremor*np.sin(2*np.pi*6.3*t+1.5*slow)+tremor*.6*slow)
    x=x+.35*f_(x,'low',240)+.18*f_(x,'high',3500)       # close to the microphone
    return x/np.sqrt((x**2).mean()),np.median(p[good]) if good.any() else 0
