"""Sound effects, gritty and physical, all synthesised (breaths come from tts.py: wav/br_*.wav).
build() returns (before the cut at 9.75, after it)."""
from synth import *
H=os.path.dirname(os.path.abspath(__file__))
PLATE=[1,1.47,2.09,2.56,3.14,3.93,4.61,5.67,6.94,8.35,10.1,12.7,15.9,19.3]
def iron(d,f0,tau=.6,seed=1,strike=1.,bright=1.,tilt=.45,modes=14):
    """struck iron: inharmonic plate modes in beating pairs plus the noise of the blow"""
    r=rng(seed); t=T(d); x=np.zeros((len(t),2))
    for i,q in enumerate(PLATE[:modes]):
        f=f0*q*r.uniform(.97,1.03)
        if f>13000: break
        a=bright**i/(1+i*.16)*r.uniform(.6,1.2); ta=tau/(1+i*tilt)
        for ch in(0,1):
            f2=f*(1+r.uniform(.0015,.007)); p=r.uniform(0,6.28,2); x[:,ch]+=a*(np.sin(2*np.pi*f*t+p[0])+.7*np.sin(2*np.pi*f2*t+p[1]))*np.exp(-t/ta)
    n=np.stack([noise(d,seed+7),noise(d,seed+8)],1)
    b=lp(n,5200)*np.exp(-t/.012)[:,None]*2.2+lp(n,420)*np.exp(-t/.05)[:,None]*5
    y=x*.16+b*strike*.5; y=np.tanh(y*1.5)/1.5*np.minimum(1,t/.0006)[:,None]; k=min(len(y),2400); y[-k:]*=np.linspace(1,0,k)[:,None]; return y
def thud(d,f1,f2,tau,dirt=.4,seed=3):
    x=osc(env(d,[(0,f1),(tau*.6,f2),(d,f2*.92)]))*exp(d,tau,.003); n=lp(noise(d,seed),700)*exp(d,tau*.4,.001)*5*dirt; return np.tanh((x+n)*1.5)*.7
def smooth(d,rate,seed,p=2):
    n=int(d*SR); k=max(4,int(d*rate)); y=np.interp(np.arange(n),np.linspace(0,n,k),rng(seed).uniform(0,1,k)); return y**p
def cloth(d,seed=1,lo=260,hi=3600,rate=14):
    e=smooth(d,rate,seed+1,2.5)*env(d,[(0,0),(d*.25,1),(d*.6,.8),(d,0)]); n=np.stack([bp(noise(d,seed+2),lo,hi,1),bp(noise(d,seed+3),lo,hi,1)],1); return n*e[:,None]*(.6+.4*rng(seed).uniform(0,1,len(e)))[:,None]
def grit(d,seed,dens=900,lo=900,hi=6500):
    n=int(d*SR); r=rng(seed); x=np.zeros(n); k=r.integers(0,n,int(dens*d)); x[k]=r.standard_normal(len(k))*r.uniform(.2,1,len(k)); return bp(x,lo,hi,1)*4
def chain(d,seed,dens=26,env_=None):
    """loose links knocking each other"""
    r=rng(seed); gr=[iron(.16,r.uniform(420,980),.045,seed+i,.35,.95,.25,9) for i in range(7)]; x=np.zeros((int(d*SR)+9000,2)); t=0
    while t<d:
        a=np.interp(t,[p[0] for p in env_],[p[1] for p in env_]) if env_ else 1; g=gr[int(r.integers(0,7))]; i=int(t*SR); x[i:i+len(g)]+=g*a*r.uniform(.15,1)**1.5; t+=r.exponential(1/dens)+.006
    return x
def hinge(d,f,seed=1,res=(170,310,520,890,1480)):
    """rusted iron, stick and slip: low and ugly"""
    fr=env(d,f)*(1+.3*(smooth(d,32,seed,1)-.5)); ph=np.cumsum(fr)/SR; k=np.where(np.diff(np.floor(ph),prepend=0)>0)[0]; p=np.zeros(len(ph)); p[k]=rng(seed).uniform(.4,1,len(k)); p=p+.25*noise(d,seed+2)*np.exp(-((ph%1)*6))*.12
    x=sum(np.stack([bp(p,q*.97*c,q*1.03*c,1) for c in(1,1.012)],1)*g for q,g in zip(res,(1.3,1.2,1,.7,.45))); x=x/np.abs(x).max(); return np.tanh(x*3)/1.6
def step(seed,hard=1.,scuff=.5):
    """a boot on wet concrete: heel, sole, grit"""
    r=rng(seed); d=.34; x=np.zeros(int(d*SR)); h=thud(.14,r.uniform(105,130),r.uniform(58,70),.028,.7,seed)*hard; x[:len(h)]+=h
    k=lp(hp(noise(.05,seed+4),500),2600)*exp(.05,.008)*.9*hard; x[:len(k)]+=k; o=int(r.uniform(.075,.10)*SR); s=thud(.12,95,70,.018,.9,seed+1)*.5; x[o:o+len(s)]+=s
    g=grit(.2,seed+5,1400)*env(.2,[(0,0),(.03,1),(.2,0)])*scuff; x[o-1500:o-1500+len(g)]+=g; return x
def klaxon(d,seed=1,f=(233.,311.)):
    """an old industrial horn: two buzzing reeds through a rusty bell"""
    p=env(d,[(0,.80),(.05,1),(d-.14,1),(d,.82)]); a=env(d,[(0,0),(.025,1),(d-.13,1),(d,0)]); r=rng(seed)
    x=sum(np.sign(np.sin(2*np.pi*np.cumsum(q*p)/SR)+.35)*g for q,g in((f[0],1),(f[0]*1.006,.6),(f[1],.8)))+.35*noise(d,seed)
    x=np.tanh((bp(x,480,900,1)*1.1+bp(x,1050,1500,1)*1.2+bp(x,2100,2900,1)*.7+lp(x,300)*.25)*2.2); return x*a*(1-.22*(np.sin(2*np.pi*47*T(d))>0))
def sparks(d,seed,n=90):
    r=rng(seed); x=np.zeros(int(d*SR)+400)
    for i in range(n): k=int(r.uniform(0,1)**1.7*d*SR*.9); m=int(r.uniform(.001,.006)*SR); x[k:k+m]+=r.standard_normal(m)*np.exp(-np.arange(m)/(m*.3))*r.uniform(.2,1)*(1-.8*k/len(x))
    arc=np.tanh(4*nz(d,seed+1))*(np.sin(2*np.pi*50*np.arange(int(d*SR))/SR)>.2)*env(d,[(0,1),(.12,.5),(.3,.15),(d,0)]); x[:len(arc)]+=.35*arc; return hp(x,1500)
nz=noise
def br(n): return sf.read(f'{H}/wav/br_{n}.wav')[0]*2
def air(d,f1,f2,pk,seed,q=.8):
    t=T(d)/d; e=np.where(t<pk,(t/pk)**2,((1-t)/(1-pk))**1.6); f=f1*(f2/f1)**np.where(t<pk,t/pk,1-(t-pk)/(1-pk)*.7); return np.stack([swlp(noise(d,seed+c),f,q)[1] for c in(0,1)],1)*e[:,None]
def build():
    b=Bus(); late=Bus()
    # ===== 0-3.05 the alarm. hands on the lever, iron, sparks, horn, grunts
    b.add(cloth(.3,1),.05,-8,-.1); b.add(iron(.2,700,.03,2,.5),.20,-20)
    def lever(t,g,seed,pan):
        for i in range(4): b.add(iron(.09,1150+60*i,.018,seed+i,.8,.8,.3,6),t-.085+i*.021,g-8,pan,.15)   # ratchet teeth
        b.add(hp(iron(.9,186,.22,seed+9,1.2,.98),150),t,g+6,pan,.3); b.add(iron(.6,412,.10,seed+10,.5,.95),t+.004,g+1,-pan,.3); b.add(thud(.4,120,46,.09,.6,seed),t,g+1,0,.1); b.add(iron(.5,97,.16,seed+12,.2,.8),t+.03,g-5,pan,.3)
    lever(.30,0,10,0); b.add(thud(.8,95,34,.22,.6,5),.30,-3,0,.2); b.add(sparks(.8,6),.31,-9,.25,.25)
    for i,t in enumerate((1.35,1.85,2.35,2.75)): lever(t,-7,30+i*20,[-.3,.3,-.2,.15][i]); b.add(sparks(.3,60+i,30),t+.01,-15,-.3+.2*i,.2); b.add(br(f'grunt{i}'),t-.10,-13+i*.7,[-.1,.1,-.1,0][i],.2)
    b.add(chain(2.6,90,16,[(0,.4),(.25,1),(.6,.4),(.75,1),(1.1,.4),(1.25,1),(1.65,1),(2.6,.2)]),1.1,-21,.3,.25)
    for i,t in enumerate((.35,1.35,2.35)): b.add(klaxon(.68 if i<2 else .66,100+i),t,-9.5,.05,.5); b.add(klaxon(.68 if i<2 else .66,110+i,(174.6,233)),t+.012,-15,-.6,.6)
    d=2.7; b.add(lp(np.stack([noise(d,120),noise(d,121)],1),180,3)*(1+.5*np.sin(2*np.pi*23*T(d)))[:,None],.33,-10,0,.1)      # machine-room rumble
    # ===== 3.05-9.75 the freeze and the void
    b.add(br('gasp'),3.03,-9,.05,.2)
    for i in range(6):                                                                                                       # the horn is far away now
        t=3.55+i*1.08; b.add(lp(klaxon(.66,130+i),760),t,-18-(1.5 if i in(0,1) else 0),[-.4,.4][i%2],1.0)
    d=6.55; n=np.stack([noise(d,31),noise(d,32)],1); sw=env(d,[(0,0),(1.3,.3),(3.0,.7),(3.05,1.1),(4.5,.75),(5.2,.8),(6.55,1.5)])
    b.add(np.tanh((lp(n,75,3)*7+lp(hp(n,90),230,2)*1.0*smooth(d,5,33,1)[:,None])*1.2)*.6*sw[:,None],3.2,-8,0,.15)
    b.add(osc(30.9,d)*(.7+.3*np.sin(2*np.pi*.6*T(d)))*sw,3.2,-13)
    for t,m,pan,g,s in((4.65,41,-.5,-19,1),(5.75,36,.4,-17,2),(7.15,39,.2,-20,3),(8.2,34,-.2,-16,4)):                       # steel groaning under a weight
        d=1.7; f=mf(m)*env(d,[(0,1),(.7,.92),(1.7,.80)])*(1+.02*smooth(d,18,s,1)); x=np.tanh(3*bp(np.sign(osc(f))*smooth(d,24,s+5,1),120,700,1))*env(d,[(0,0),(.5,1),(1.7,0)]); b.add(x,t,g,pan,1.0)
    d=2.2; b.add(thud(d,88,29,.62,.5,34),6.25,1,0,.2); b.add(lp(np.stack([noise(d,35),noise(d,36)],1),300)*np.exp(-T(d)/.35)[:,None],6.25,0,0,.6); b.add(iron(2.2,61,.8,37,.5,.8),6.25,-10,0,.8)
    b.add(cloth(2.4,38,90,900,5),6.8,-13,.1,.6)                                                                             # a cloak as big as a building
    b.add(air(1.35,110,2600,.985,41,.8),8.4,-2,0,.3); b.add(osc(env(1.35,[(0,38),(1.35,120)]))*env(1.35,[(0,0),(1.35,1)])**2,8.4,-8)
    eb,b=b,late
    # ===== 10.1-16 the narrator, the cage
    b.add(cloth(.75,50),10.12,-11,-.15,.25); b.add(thud(.2,90,60,.04,.6,51),10.22,-16,-.15,.2); b.add(cloth(.4,52),11.3,-19,.2,.2); b.add(br('exhale')[::1],12.35,-22,.2,.25)
    b.add(cloth(.5,53),12.85,-15,.1,.2); b.add(step(54),13.0,-15,.1,.3); b.add(step(55,.8,1),13.35,-17,.2,.3)
    b.add(hinge(.75,[(0,22),(.5,48),(.75,75)],56),13.78,-19,-.3,.4); b.add(air(.32,90,700,.95,57,.8),14.24,-8,-.3,.2)
    def slam(t,g,far=0):
        f=(lambda x:lp(x,1500 if far<2 else 800)) if far else (lambda x:x)
        b.add(f(hp(iron(1.6,97,.17,60,2.2,1.02,.12),70)),t,g+3,-.1,.45); b.add(f(hp(iron(1.2,223,.13,61,1.3,1.0,.14),150)),t+.004,g+4,.3,.5); b.add(f(iron(.8,437,.08,62,.9,.96)),t+.011,g,-.3,.45)
    slam(14.55,1.5); b.add(lp(iron(3.2,97,1.0,59,0,.97,.22),2600),14.56,-15,0,.6); b.add(thud(1.0,105,36,.15,.8,63),14.55,1,0,.2); b.add(hp(iron(.4,290,.08,64,1.5,.95),180),14.68,-2,.15,.4); b.add(thud(.2,140,70,.03,.7,65),14.68,-9,.1,.2)
    slam(14.98,-11,1); slam(15.41,-17,1); slam(15.84,-22,2)                                                                                    # the long echo in the hall
    b.add(chain(1.6,66,24,[(0,1),(.3,.5),(.55,1),(.8,.5),(1.6,.05)]),14.62,-18,.25,.35)
    b.add(iron(.5,205,.10,67,.7,.9),15.12,-17,-.1,.35); b.add(thud(.2,120,70,.03,.6,68),15.12,-17,-.1,.2)                 # hands hit the bars
    for i,t in enumerate((15.16,15.50,15.86)): b.add(br(f'sob{i}'),t,-14-i*1.5,.05,.5)
    # ===== 16-20 boots walk away, the hand, the lock, the gate
    for i,t in enumerate((16.05,16.72,17.38,18.05,18.70,19.36)): b.add(step(70+i),t,-7-i*1.6,-.35,.3+.08*i)
    b.add(air(2.0,55,300,.55,80,.7),16.75,-4,.1,.5); b.add(cloth(1.7,82,90,1100,6),16.95,-11,.2,.5); b.add(osc(34,2.0)*env(2,[(0,0),(1,1),(2,0)]),16.8,-15)
    b.add(iron(.25,310,.05,83,.5,.9),18.42,-12,.1,.35); b.add(grit(.3,84,700,700,4200)*env(.3,[(0,.2),(.25,1),(.3,0)]),18.45,-10,.1,.3)      # rust in the lock
    b.add(hp(iron(.7,211,.14,85,1.4,1.0),180),18.75,7,.1,.4); b.add(thud(.4,125,58,.07,.9,86),18.75,-3,.1,.25); b.add(iron(.3,560,.05,87,.9,.95),18.81,0,.2,.35); b.add(chain(.6,88,30,[(0,1),(.6,.1)]),18.86,-15,.3,.4)
    b.add(hinge(1.0,[(0,17),(.2,42),(.45,28),(.7,66),(1.0,24)],89),19.08,-14,.25,.6); b.add(hinge(.9,[(0,30),(.4,55),(.9,20)],90,(95,140,230,370,610)),19.12,-17,.15,.5); b.add(iron(1.2,83,.4,91,.4,.85),19.97,-15,.3,.6)
    # ===== 20-26 Fear and the giant
    b.add(br('inhale'),19.50,-8,0,.15); b.add(cloth(.5,92),20.0,-14,0,.2); b.add(cloth(.6,93),21.6,-17,0,.2)
    hb=[(20.0,-15),(20.6,-14),(21.2,-13),(21.8,-12),(22.4,-11)]+[(22.72,-7),(23.42,-7),(24.12,-7),(24.84,-8),(25.60,-9.5)]
    for t,g in hb:
        for o,v,f in((0,0,1),(.19,-3.5,1.12)): b.add(np.tanh((osc(env(.34,[(0,74*f),(.05,47*f),(.34,38)]))*exp(.34,.075,.006)+lp(noise(.34,int(t*10)),160)*exp(.34,.03,.004)*2+.9*osc(env(.34,[(0,235*f),(.05,150*f),(.34,110)]))*exp(.34,.035,.004)+bp(noise(.34,int(t*10)+3),180,520)*exp(.34,.018,.003)*1.6)*2.2)*.62,t+o,g+v,0,.08)
    b.add(br('inhale')[int(.45*SR):]*np.minimum(1,np.arange(len(br('inhale'))-int(.45*SR))/2400),22.42,-18,.05,.15)
    b.add(cloth(1.0,94),24.55,-12,.05,.25); b.add(cloth(1.9,95,80,900,5),24.7,-9,-.1,.6); b.add(air(1.7,50,210,.5,96,.7),24.6,-6,0,.5)       # the cloak bends down
    b.add(br('sobs'),25.12,-17,.05,.25)
    # ===== 26-29 the hand
    b.add(air(1.3,50,190,.6,97,.7),26.15,-9,.1,.4); b.add(cloth(1.0,98,120,1400,7),26.45,-17,.15,.4)
    b.add(thud(.6,82,50,.09,.45,99),27.30,-10,.05,.25); b.add(cloth(.5,100,200,2600),27.28,-8,.05,.25); b.add(hinge(.5,[(0,30),(.5,14)],101,(110,190,300,430,600)),27.45,-27,.05,.3)
    b.add(br('exhale'),28.18,-14,0,.4); b.add(br('calm')[::-1][-int(.8*SR):]*np.minimum(1,np.arange(int(.8*SR))/9600),29.0-.42,-21,0,.2)
    b.add(cloth(.5,102),29.05,-20,0,.2)
    # ===== 30.7-36 the galaxies: pressure and depth, no sparkle
    d=2.0; n=np.stack([noise(d,110),noise(d,111)],1); b.add(lp(n,420)*(env(d,[(0,0),(1.95,1),(2.0,.3)])**2)[:,None],30.95,-9,0,.5)
    b.add(thud(1.6,70,31,.5,.2,112),31.2,-12,0,.4)
    b.add(thud(2.6,78,27,.8,.4,113),32.9,-2,0,.3); g=iron(4.2,66,2.2,114,.12,.96,.12); g*=np.minimum(1,T(4.2)/.5)[:,None]; b.add(lp(g,2200),32.75,-15,0,.7)        # a huge gong, felt more than heard
    d=3.4; n=np.stack([noise(d,115),noise(d,116)],1); b.add(bp(n,120,900,1)*(env(d,[(0,0),(.3,1),(1.6,.55),(3.4,0)])*(.6+.4*smooth(d,3,117,1)))[:,None],32.8,-12,0,.6)
    b.add(br('calm')[::-1]*np.minimum(1,np.arange(len(br('calm')))/9600)*.9,34.25,-19,0,.3)
    # ===== 36-42 the push, back to the others, the console
    b.add(air(.9,70,420,.6,120,.7),36.35,-5,-.2,.35); b.add(thud(.4,95,52,.07,.5,121),36.9,-7,0,.2); b.add(cloth(.6,122),36.88,-10,0,.2)
    b.add(step(123,1,1.6),37.05,-10,-.35,.25); b.add(step(124,.8,1.8),37.38,-12,-.28,.25); b.add(br('calm')[:int(.7*SR)]*np.linspace(1,0,int(.7*SR)),37.2,-23,-.2,.2)
    for i,t in enumerate((37.95,38.38,38.79,39.18,39.55,39.95)): b.add(step(125+i,.95),t,-11.5,-.22+i*.08,.3)
    b.add(hinge(.4,[(0,14),(.4,26)],132,(130,220,340,500,760)),38.42,-25,.4,.35); b.add(cloth(.6,133),38.45,-16,.5,.25); b.add(cloth(.6,134),38.8,-17,-.5,.25); b.add(cloth(.5,135),39.7,-16,.05,.25)     # they turn round in their chairs
    d=9.0; t=T(d); hum=(osc(60,d)*.5+osc(120.3,d)*.35+osc(180,d)*.15+osc(239.5,d)*.08)[:,None]+lp(np.stack([noise(d,136),noise(d,137)],1),320)*.9; b.add(hum*env(d,[(0,0),(1.5,1),(5.2,1),(7.0,.25),(9,0)])[:,None],36.0,-27,0,.1)
    for i,(t,p) in enumerate(((40.18,-.5),(40.44,.4),(40.95,-.1),(41.22,.55),(41.48,-.35),(41.86,.1))):                    # heavy switches and relays
        b.add(iron(.18,440+70*(i%3),.022,140+i,1.1,.85,.3,8),t,-14,p,.25); b.add(thud(.15,150,82,.02,.8,150+i),t+.004,-12,p,.2); b.add(iron(.12,900,.012,160+i,.6,.8,.3,6),t+.055,-23,p,.25)
    # ===== 42-45 wind, coat, one breath
    d=3.0; t=T(d); n=[swlp(noise(d,170+c),240+110*np.sin(2*np.pi*.31*t+c)+60*np.sin(2*np.pi*.83*t),1.1)[1] for c in(0,1)]; b.add(np.stack(n,1)*env(d,[(0,0),(.7,1),(1.6,.65),(2.4,1),(3,.6)])[:,None],42.05,-9,0,.25)
    b.add(cloth(1.6,172,200,1800,6),42.4,-20,-.2,.2); b.add(br('calm')[::-1][-int(.75*SR):]*np.minimum(1,np.arange(int(.75*SR))/12000),43.45,-22,0,.15)
    return eb,b
