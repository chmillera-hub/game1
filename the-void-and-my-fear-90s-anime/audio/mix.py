"""python mix.py          renders score + effects + voice and writes mix.wav (45.000 s, 48 kHz stereo), music.wav, sfx.wav, voice.wav
python mix.py fast     reuses the last rendered score and effects (cache folder below), only mixes again ('fast sfx': effects anew)
Every file is written to a temporary name first and then renamed, so mix.wav is always complete."""
import sys,json; from synth import *
import pyloudnorm as pl
from scipy.ndimage import maximum_filter1d,uniform_filter1d
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__)); C=os.environ.get('AUDIO_CACHE',tempfile.gettempdir()+'/void_audio_cache'); os.makedirs(C,exist_ok=True)
TARGET=-15.; CEIL=-2.0; L=N; t=np.arange(N)/SR
def cached(name,fn):
    f=f'{C}/{name}.npz'
    if 'fast' in sys.argv and os.path.exists(f): z=np.load(f); return [z[k].astype(float) for k in z.files]
    r=fn(); np.savez(f,**{f'b{i}':x.astype('f4') for i,x in enumerate(r)}); return r
def do_score():
    import score; a,b,m,_=score.build(); return [a.out(ir(1.3,9,5200)*db(-5))[:L],b.out(ir(3.4,5,3800)*db(-4))[:L],m.out(ir(3.0,6,4200)*db(-3))[:L]]
def do_sfx():
    import sfx; a,b=sfx.build(); return [a.out(ir(1.7,11,5000)*db(-9))[:L],b.out(ir(3.0,12,4200)*db(-10))[:L]]
A,B,M=cached('score',do_score)
if 'sfx' in sys.argv and os.path.exists(C+'/sfx.npz'): os.remove(C+'/sfx.npz')
E,S=cached('sfx',do_sfx)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-7)
G=lambda pts:db(np.interp(t,[p[0] for p in pts],[p[1] for p in pts]))[:,None]
def comp(x,thr,ratio,att=.004,rel=.12):
    """bus compressor with look-ahead, tames the slam and the horn"""
    e=maximum_filter1d(np.abs(x).max(1),int(2*att*SR)+1); e=uniform_filter1d(maximum_filter1d(e,int(rel*SR),origin=int(rel*SR)//2-1),int(att*SR*2)+1)
    g=np.minimum(0,(thr-20*np.log10(np.maximum(e,1e-6)))*(1-1/ratio)); return x*db(g)[:,None]
# the alarm music dies like a tape machine losing power at 3.05
i0=int(3.05*SR); n=int(.42*SR); pos=i0+np.cumsum(np.linspace(1,0,n)**1.3); tail=np.stack([np.interp(pos,np.arange(L),A[:,c]) for c in(0,1)],1)*np.linspace(1,0,n)[:,None]**.6
A[i0:]=0; A[i0:i0+n]=tail
cut=np.interp(t,[0,9.745,9.755,45],[1,1,0,0])[:,None]
MUS=[(0,0),(10,1),(12,-2),(14.4,-2),(15,-4),(16,-2.5),(18.7,-2.5),(19.9,-1),(20,1),(22.6,1),(23.2,1),(25.0,-2),(25.9,-4),(26.3,-1.5),(27.2,0),(28.2,-2),(29.2,-1),(31.0,1.5),(32.7,1),(32.9,-1.5),(35.8,-1.5),(36.6,-1),(38,-1.5),(42,-1.5),(43.4,-1),(45,-2)]
music=comp((A*db(-2.5)+B*db(-1))*cut+M*G(MUS),-14,3)
fx=comp((E*db(-1)*cut+S*G([(0,1),(14.4,1),(14.5,1),(15,1),(24.8,2),(25.2,0),(26,1),(27.2,4),(28,4),(32.5,2),(32.9,-1),(35,2),(36,4),(41.9,4),(42.3,-1),(45,-2)])),-8,3.5,.002,.05)
hiss=lp(hp(rng(77).standard_normal((N,2)),900,1),7500,1); hiss*=db(-55)/hiss.std(); hiss*=np.interp(t,[0,9.745,9.755,10.08,10.2,45],[1,1,0,0,1,1])[:,None]
music=music+hiss
# voice: a little compression, presence, small dark room
v,_=sf.read(H+'/voice_dry.wav'); v=hp(v[:L],80); v=v+.20*bp(v,2500,6000,1)
e=np.sqrt(np.maximum(uniform_filter1d(v**2,int(.03*SR)),0)); v=v*np.clip(e/db(-22)+.05,.05,3)**-.28
vb=Bus(); vb.add(v,0,0,0,.07); vb.w[:L]*=np.interp(t,[0,3,3.1,9.7,10.2,10.4,20,20.3,25.5,26,45],[1,1,2,2,2,.8,.8,1.6,1.6,.8,.8])[:,None]
V=vb.out(ir(1.0,9,5000))[:L]/1.2*np.sqrt(2)
lines=json.load(open(H+'/lines.json'))
# rider: under every line the bed is pushed down until the words are clearly on top (measured where speech lives, 250-5000 Hz)
band=lambda x:bp(x.mean(1) if x.ndim>1 else x,250,5000)
bv,bm,bf=band(V),band(music),band(fx); need=np.zeros(N); WANT={'l03':8,'l05':9,'l11':11}
rep=[]
for l in lines:
    q=slice(int(l['start']*SR),int((14.48 if l['id']=='l07' else l['end'])*SR)); bed=rms(bm[q]+bf[q]); d=rms(bv[q])-bed; w=WANT.get(l['id'],10.5); duck=np.clip(w-d,2.5,20); need[max(0,q.start-int(.05*SR)+(int(.16*SR) if l['id']=='l01' else 0)):q.stop+int(.10*SR)]=duck; rep.append((l['id'],round(d,1),round(float(duck),1)))
need[int(14.50*SR):int(14.95*SR)]=2.5
low=lambda x:sosfiltfilt(butter(2,4,'low',fs=SR,output='sos'),x)
duck=np.maximum(low(need),0)
def under(x):
    hi=hp(x,170,1); return (x-hi)*db(-duck*.55)[:,None]+hi*db(-duck)[:,None]            # deep rumble is ducked less than the speech range
gate=G([(0,0),(9.745,0),(9.755,-90),(10.08,-90),(10.12,0),(45,0)])
mus=under(music)*gate; fxd=under(fx)*gate*G([(0,0),(6.7,0),(7.0,-2),(9.3,-1),(14.52,0),(14.545,5),(14.63,5),(14.74,0),(45,0)]); VG=db(2.0)
mix=mus+fxd+V*VG
mid=mix.mean(1); side=hp((mix[:,0]-mix[:,1])/2,150)*1.12; mix=np.stack([mid+side,mid-side],1)
mix=hp(mix,26); mix=mix+lp(mix,200)*.05-hp(mix,9000)*.25
fo=np.interp(t,[0,.004,44.7,44.997,45],[0,1,1,0,0])[:,None]
m=pl.Meter(SR)
def tpk(x): return np.abs(resample_poly(x,4,1,axis=0)).max(1)[:len(x)*4].reshape(-1,4).max(1)
def limit(x,c=db(CEIL)):
    w=int(.004*SR); g=np.minimum(1,c/np.maximum(tpk(x),1e-9)); g=-maximum_filter1d(-g,2*w+1); g=-maximum_filter1d(-g,int(.05*SR),origin=-(int(.05*SR)//2-1))if False else g
    return x*np.minimum(uniform_filter1d(g,w),1)[:,None]
g=1.
for _ in range(6):
    y=np.tanh(mix*g*.75)/.75; y=limit(y)*fo; l=m.integrated_loudness(y); g*=db(TARGET-l)
y=limit(y); assert y.shape==(SR*45,2) and np.isfinite(y).all()
def save(nm,x,st='PCM_24'): sf.write(f'{H}/.{nm}.tmp.wav',x,SR,subtype=st); os.replace(f'{H}/.{nm}.tmp.wav',f'{H}/{nm}.wav')
save('mix',y)
for nm,x in(('music',mus),('sfx',fxd),('voice',V*VG)): save(nm,np.clip(x*fo*g*.75,-1,1),'PCM_16')
st=np.array([m2 for m2 in [rms(y[int(a*SR):int((a+3)*SR)]) for a in np.arange(0,42,.5)]]); 
print('LUFS %.2f  true peak %.2f dBTP  gain %.1f dB  3s-level range (10-95%%) %.1f dB'%(m.integrated_loudness(y),20*np.log10(tpk(y).max()),20*np.log10(g),np.percentile(st,95)-np.percentile(st,10)))
print('sec   mix   mus   sfx   voi')
for s in range(45): q=slice(s*SR,(s+1)*SR); print('%2d'%s,*['%6.1f'%rms(z[q]) for z in(y,mus*g,fxd*g,V*VG*g)],end='   ' if s%3<2 else '\n')
bv,bb=band(V*VG),band(mus+fxd)
print('speech over bed, 250-5000 Hz:',*['%s %.1f'%(l['id'],rms(bv[int(l['start']*SR):int(l['end']*SR)])-rms(bb[int(l['start']*SR):int(l['end']*SR)])) for l in lines])

hi=hp(y.mean(1),220); vh=hp(V.mean(1)*VG*g,220)
print('cue: full level / above 220 Hz (phone speaker)')
for n_,a,b in (('lever',.30,.45),('horn',.65,1.0),('horn3',2.45,2.7),('yank2',1.85,2.0),('yank4',2.75,2.9),('gasp',3.1,3.35),('huge',6.25,6.6),('precut',9.5,9.74),('silence',9.86,10.06),('slam',14.55,14.75),('echo',14.93,15.08),('sob',15.2,15.45),('boots',16.05,16.2),('hand',17.5,18),('lock',18.75,18.9),('hinge',19.3,19.9),('shout',20.4,21.3),('heart',22.72,22.85),('hurt',23,24),('breath',25.2,25.8),('touch',27.3,27.5),('exhale',28.4,29),('star',31.2,31.6),('bloom',32.9,33.4),('swell',34.2,35.8),('push',36.9,37.2),('steps',37.95,38.1),('switch',40.18,40.3),('wind',43.5,44),('end',44.3,44.7),('last',44.985,45)):
    q=slice(int(a*SR),int(b*SR)); print('%s %.0f/%.0f'%(n_,rms(y[q]),rms(hi[q])),end=' | ')
print()
