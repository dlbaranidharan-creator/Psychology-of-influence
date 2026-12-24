import numpy as np,json,wave,re
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=48000;T=json.load(open('timeline.json'));N=int(T['dur']*SR);rg=np.random.default_rng(5)
import os;A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def bp(x,lo,hi,o=2):
    return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def bus(): return np.zeros((N,2))
def add(b,x,t,g=1,pan=0):
    i=int(t*SR)
    if i>=N or i<0:return
    x=x[:N-i];a=(pan+1)*np.pi/4;b[i:i+len(x),0]+=x*g*np.cos(a)*1.2;b[i:i+len(x),1]+=x*g*np.sin(a)*1.2
tt=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
from functools import lru_cache
@lru_cache(None)
def pizz(m,d=.9):
    f=hz(m);t=tt(d);x=sum(np.sin(2*np.pi*f*k*t*(1+.0003*k*k))*np.exp(-t*(5+3.2*k))/k**1.1 for k in range(1,9));return (x+lp(rg.normal(size=len(t)),2500)*np.exp(-t*90)*.5)*.3
@lru_cache(None)
def mbox(m,d=2.2):
    f=hz(m);t=tt(d);return (np.sin(2*np.pi*f*t)*np.exp(-t*2.6)+.35*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*7)+.18*np.sin(2*np.pi*f*6.2*t)*np.exp(-t*14))*.22
@lru_cache(None)
def clar(m,d):
    f=hz(m);t=tt(d+.12);v=1+.004*np.sin(2*np.pi*5.1*t)*np.clip(t*3,0,1);p=2*np.pi*np.cumsum(f*v)/SR
    x=sum(a*np.sin(p*k) for k,a in((1,1),(2,.06),(3,.42),(5,.2),(7,.09)));e=np.clip(t/.05,0,1)*np.clip((d+.12-t)/.12,0,1);return (x+.03*bp(rg.normal(size=len(t)),800,4000))*e*.16
@lru_cache(None)
def strg(m,d):
    t=tt(d+.6);x=0
    for c in(-6,-2,3,7):
        p=(hz(m)*2**(c/1200)*t+rg.random());x=x+2*(p%1)-1
    x=lp(x,min(1900,hz(m)*6))*np.clip(t/.35,0,1)*np.clip((d+.6-t)/.6,0,1);return x*.043
M=bus()
# (start,end,bpm,style,chords) roots with triads, midi
C=lambda r,q='M':[r,r+(4 if q=='M' else 3),r+7]
def comic(a,b,bpm,ch,mel=None,vol=1,boxy=False):
    q=60/bpm;t=a;i=0
    while t<b-.1:
        c=ch[(i//4)%len(ch)];k=i%4
        if k in(0,2):add(M,pizz((c[0] if k==0 else c[0]-5)-12+0),t,.95*vol,-.15)
        else:
            for n in c:add(M,pizz(n+12,.5),t,.38*vol,.2)
        if boxy:
            add(M,mbox(c[(i)%3]+24),t,.5*vol,.35);add(M,mbox(c[(i+2)%3]+24),t+q/2,.33*vol,-.3)
        t+=q;i+=1
    if mel:
        t=a
        while t<b-.4:
            for n,l in mel:
                if t+l*q>b:return
                if n:add(M,clar(n,l*q*.9),t,.5*vol,.1)
                t+=l*q
Dm,Gm,A7,F,Bb,C_,=C(50,'m'),C(55,'m'),[57,61,67],C(53),C(58),C(48)
G=C(55);D=C(50);Em=C(52,'m')
def dark(a,b,ch,bar,vol=1,tick=True):
    t=a;i=0
    while t<b-.2:
        c=ch[i%len(ch)];d=min(bar,b-t)
        for n in(c[0]-12,c[0],c[1],c[2]):add(M,strg(n,d),t,.8*vol,(n%5-2)*.18)
        if tick:
            for k in range(int(d/.5)):add(M,pizz(c[0]-12 if k%4 else c[0]-24+12,.5),t+k*.5,.33*vol,-.2)
        t+=bar;i+=1
def warm(a,b,ch,bar):
    t=a;i=0
    while t<b-.1:
        c=ch[i%len(ch)];d=min(bar,b-t)
        for n in(c[0]-12,c[0],c[1],c[2],c[1]+12):add(M,strg(n,d),t,.62,(n%5-2)*.2)
        for k in range(8):
            if t+k*bar/8<b:add(M,mbox([c[0],c[1],c[2],c[0]+12,c[2],c[1]+12,c[0]+12,c[2]][k]+24),t+k*bar/8,.42,.3*(-1)**k)
        t+=bar;i+=1

def swing(a,b,bpm,ch,mel):
    q=60/bpm;t=a;i=0
    while t<b-.1:
        c=ch[(i//4)%len(ch)];add(M,pizz([c[0],c[1],c[2],c[1]+2][i%4]-12),t,.95,-.15)
        x=tt(.06);h=sosfilt(butter(2,6500,'high',fs=SR,output='sos'),rg.normal(size=len(x)))*np.exp(-x*60)
        add(M,h,t,.07,.3)
        if i%2:
            add(M,h,t+q*.66,.05,.3)
            for n in c:add(M,pizz(n+12,.3),t,.42,.25)
        t+=q;i+=1
    t=a
    for n,l in mel:
        if t>b-.2:break
        if n:add(M,clar(n,l*q*.85),t,.62,.1)
        t+=l*q
def warm(a,b,ch,bar,v=.62):
    t=a;i=0
    while t<b-.1:
        c=ch[i%len(ch)];d=min(bar,b-t)
        for n in(c[0]-12,c[0],c[1],c[2],c[1]+12):add(M,strg(n,d),t,v,(n%5-2)*.2)
        for k in range(8):
            if t+k*bar/8<b:add(M,mbox([c[0],c[1],c[2],c[0]+12,c[2],c[1]+12,c[0]+12,c[2]][k]+24),t+k*bar/8,.42,.3*(-1)**k)
        t+=bar;i+=1
def lab(a,b,ch,bar):
    t=a;i=0
    while t<b-.1:
        c=ch[i%len(ch)];d=min(bar,b-t)
        for n in(c[0]-12,c[0],c[1],c[2]):add(M,strg(n,d),t,.4,(n%5-2)*.2)
        for k in range(8):
            if t+k*bar/8<b:add(M,mbox([c[0],c[2],c[1]+12,c[2],c[0]+12,c[2],c[1]+12,c[2]+12][k]+24),t+k*bar/8,.4,.35*(-1)**k)
        for k in range(4):
            if t+k*bar/4<b:add(M,pizz(c[0]-12,.4),t+k*bar/4,.5)
        t+=bar;i+=1
def nz(d):return rg.normal(size=int(d*SR))
def flutter(d=.35,f=2600):t=tt(d);return bp(nz(d),f*.4,min(f*2,15000))*np.sin(np.pi*t/d)**1.5*(.6+.4*np.sin(2*np.pi*34*t))*.5
def popp(f=190):t=tt(.16);return np.sin(2*np.pi*(f*t+f*.5*np.exp(-t*40)/-40))*np.exp(-t*32)*.5+bp(nz(.16),900,5000)*np.exp(-t*70)*.35
def slap():t=tt(.3);return np.sin(2*np.pi*(95*t-2.2*np.exp(-t*30)))*np.exp(-t*17)*.8+bp(nz(.3),500,6000)*np.exp(-t*38)*.8
def whoosh(d=.5):
    t=tt(d);x=nz(d);o=np.zeros_like(x);k=5
    for j in range(k):
        w=np.exp(-((t/d-(j+.5)/k)/.16)**2);o+=bp(x,300+j*320,900+j*900)*w
    return o*.45
def ding(m):t=tt(1.2);return (np.sin(2*np.pi*hz(m)*t)+.4*np.sin(2*np.pi*hz(m)*2.76*t)*np.exp(-t*6))*np.exp(-t*5)*.2
def knock():t=tt(.7);return (np.sin(2*np.pi*210*t)*np.exp(-t*22)+.7*np.sin(2*np.pi*455*t)*np.exp(-t*35)+.6*np.sin(2*np.pi*88*t)*np.exp(-t*12)+bp(nz(.7),700,5000)*np.exp(-t*80))*1.1
def crowd(d,g):
    x=np.zeros(int(d*SR));t=tt(d)
    for k in range(9):
        f=rg.uniform(130,320);am=np.clip(np.sin(2*np.pi*rg.uniform(2.2,4.5)*t+rg.random()*6),0,1)*np.clip(np.sin(2*np.pi*rg.uniform(.3,.7)*t+rg.random()*6)+.4,0,1)
        x+=bp(2*((f*t*(1+.02*np.sin(5*t)))%1)-1,350,1700)*am
    return x/9*g*np.clip(t*3,0,1)*np.clip((d-t)*3,0,1)
def honk(f):t=tt(.32);return bp(sum(np.sign(np.sin(2*np.pi*f*r*t)) for r in(1,1.26)),300,2200)*np.clip(t*40,0,1)*np.clip((.32-t)*20,0,1)*.16
def scratch():t=tt(.4);return bp(rg.normal(size=len(t)),700,4500)*np.interp(t,[0,.06,.14,.22,.4],[0,1,.25,.9,0])*(1+.7*np.sin(2*np.pi*(30*t+140*t*t)))*.6
def blip(f,d=.07):t=tt(d);return np.sin(2*np.pi*f*t)*np.sin(np.pi*t/d)*.16
def zap(d=.5):t=tt(d);return (np.sin(2*np.pi*np.cumsum(300+2400*(t/d)**2)/SR)*.12+bp(rg.normal(size=len(t)),2500,8000)*.1*(np.sin(2*np.pi*37*t)>.2))*np.sin(np.pi*t/d)
def jabber(d,f0,g=.3):
    t=tt(d);w=np.random.default_rng(int(f0));o=np.zeros(len(t));x=0
    while x<d-.12:
        L=.07+w.random()*.07;u=tt(L);f=f0*(1+w.random()*.7);z=bp(2*((f*u*(1+.4*u/L))%1)-1,450+w.random()*900,2600)*np.sin(np.pi*u/L);i=int(x*SR);o[i:i+len(z)]+=z[:len(o)-i];x+=L*(1.05+w.random()*.5)
    return o*g
def reg():
    t=tt(.5);return (np.sin(2*np.pi*2637*t)+.6*np.sin(2*np.pi*3520*t))*np.exp(-t*9)*.2
cp={c[2]:c[0] for c in T['caps']}
WK=cp['as weak questions.']+.35;CLR=cp['Make a clear,'];INV=cp['and invites'];OPW=cp['the opening word.'];LEAD=cp['Lead with \u201cplease,\u201d'];TASK=cp['and state the task clearly.'];REM=cp['while removing'];WHAT=cp['about what actually'];DONE=cp['needs to get done.'];ML=cp['a \u201cmaybe later.\u201d']
# MUSIC
comic(.2,4.3,112,[Dm,Gm,A7],None,.65,True)
comic(4.6,8.0,120,[G,C_,D],None,.65,True)
for n in(55,59,62,67,71):add(M,strg(n,1.5),CLR+.2,.5,(n%5-2)*.2)
for i,n in enumerate((79,83,86,91)):add(M,mbox(n,2),CLR+.4+i*.1,.5)
comic(10.9,22.4,116,[Dm,Gm,Dm,A7],None,.62,True)
for i,t0 in enumerate((15.0,17.0,19.0,21.9)):add(M,clar(62-i,.35),t0,.32)
dark(22.7,24.8,[Dm],1.7)
for i,(n,l) in enumerate(((64,.45),(63,.45),(62,.45),(60,1.1))):add(M,clar(n,l),INV+.4+i*.45,.45)
swing(27.9,32.2,126,[F,Bb,C_,F],[(77,.66),(81,.34),(84,1),(81,.66),(77,.34),(74,1),(77,1),(79,1),(81,1)])
swing(32.4,39.5,138,[F,D,Gm,C_],[(81,.66),(84,.34),(86,1),(84,.66),(81,.34),(77,1),(79,.66),(81,.34),(77,1),(0,1),(74,1)])
for i,n in enumerate((72,77,81,84,89)):add(M,mbox(n,1.8),40.55+i*.08,.5)
for n in(53,60,65,69):add(M,strg(n,1.6),40.5,.5,(n%5-2)*.2)
warm(41.9,49.0,[Dm,Bb,F,C_],1.75,.5)
for i in range(10):add(M,mbox((60,64,67,72,76,79,84,88,91,96)[i],1.6),REM+.3+i*.24,.28+.02*i,.3*(-1)**i)
for n in(53,60,65,69,72):add(M,strg(n,2.6),WHAT,.5,(n%5-2)*.2)
Z=27.3
warm(22.3+Z,28.7+Z,[F,Dm,Bb,C_],1.6,.45)
for n in(53,60,65,69,77):add(M,mbox(n+12,2.2),27.95+Z,.6)
for i,n in enumerate((72,77,81)):add(M,clar(n,.24),22.35+Z+i*.28,.4)
for a_,b_,g_ in((22.6,24.9,.55),(27.3,32.35,.68),(32.4,37.3,.75),(42.0,48.9,.68)):
    i_,j_=int(a_*SR),int(b_*SR);r_=int(.25*SR);e_=np.ones(j_-i_)*g_;e_[:r_]=np.linspace(1,g_,r_);e_[-r_:]=np.linspace(g_,1,r_);M[i_:j_]*=e_[:,None]
# SFX
S=bus()
add(S,whoosh(.3),22.38,.25)
def swp(f0,f1,d):
    t=tt(d);return np.sin(2*np.pi*(f0*t+(f1-f0)*t*t/(2*d)))*np.sin(np.pi*t/d)**2
def paper(d,g=.5,lo=900,hi=4200):
    t=tt(d);return bp(rg.normal(size=len(t)),lo,hi)*np.sin(np.pi*t/d)*g
for f in(27.2,41.6,22+Z):
    add(S,flutter(.75,1900),f,1.3);add(S,whoosh(.7),f+.05,.55);add(S,slap(),f+.75,.35)
for f in(10.8,13.4,15.5,17.45,19.55,32.3,34.85,37.25,39.55):add(S,whoosh(.35),f-.12,.42)
# nervous rabbit
for t0 in(.1,.35,.6,.85,1.7,1.9,2.4,2.6,2.85):add(S,slap(),t0,.18,-.5)
for i in range(16):add(S,slap(),.3+i*.26,.05+.03*(i%2),.4)
add(S,popp(260),2.2,.5,-.3);add(S,jabber(.7,330,.4),2.25,.22,-.3);add(S,popp(200),cp['Asking for favors.'],.6);add(S,swp(420,180,.3)*.35,3.5,.6)
for i in range(8):
    t=tt(.05);add(S,np.sin(2*np.pi*95*t)*np.exp(-t*50),1.0+i*.42,.5);add(S,np.sin(2*np.pi*80*t)*np.exp(-t*50),1.14+i*.42,.4)
add(S,whoosh(.35),4.45,.45);add(S,slap(),4.7,.6);add(S,paper(.3),WK,.9);add(S,flutter(.45,1900),CLR,.9);add(S,ding(88),CLR+.4,.7);add(S,ding(95),CLR+.5,.6)
# weak questions
for i in range(4):add(S,popp(230+i*40),10.95+i*.38,.5,(-1)**i*.4);add(S,jabber(.45,(190,230,340,280)[i],.4),11.0+i*.38,.2,(-1)**i*.4)
for i,t0 in enumerate((13.55,15.65,17.6,19.7)):
    add(S,popp(190),t0,.5,-.3);add(S,swp(500,330,.35)*.3,t0+.35,.5,.2);add(S,popp(240),t0+.85,.45,.35);add(S,swp(300,420,.25)*.25,t0+.95,.5,.35)
for i in range(3):add(S,blip(220-i*20,.05),14.9+i*.12,.25,.5)
for i in range(6):add(S,blip(1500+(i%2)*250,.03),20.0+i*.09,.2,.4)
add(S,popp(300),cp['or talk to them for me?'],.5,.2)
# maybe later
add(S,popp(180),23.0,.15,-.2);add(S,paper(.7,.16,3500,9000),INV-.35,.8,-.2)
add(S,swp(330,150,.9)*.3,INV+.25,.6,.35)
for i in range(5):add(S,slap(),ML+.12+i*.22,.8 if i==0 else .5,(-1)**i*.3)
# please
for k in range(4):add(S,slap(),27.95+k*.28,.2,-.6+.1*k)
add(S,flutter(.5,1900),OPW,.9);add(S,ding(84),OPW+.4,.4)
for i,n in enumerate((84,88,91,96)):add(S,ding(n),LEAD+.42+i*.07,.28,(i-1.5)*.2)
add(S,whoosh(.35),TASK-.05,.45);add(S,slap(),TASK+.32,.5)
for i,t0 in enumerate((32.5,35.0,37.4)):
    add(S,popp(330),t0,.7,-.2);add(S,popp(420),t0+.35,.55)
    for k in range(2):add(S,ding((86,88,91)[i]+k*5),t0+1.15+k*.1,.55,.3)
for i in range(7):add(S,blip(1700+(i%3)*150,.02),33.9+i*.09,.22,.4)
add(S,whoosh(.3),36.4,.4,.4);add(S,jabber(.8,250),38.6,.25,.4)
add(S,popp(300),40.6,.7,.2);add(S,jabber(.6,150),40.65,.35,.2)
for i,n in enumerate((84,89,93)):add(S,ding(n),40.7+i*.08,.45,.2)
# fog, then the beam
add(S,paper(3.6,.12,400,1800),42.4,.8);add(S,whoosh(1.3),REM+.1,.7)
add(S,swp(260,1040,1.9)*.16,REM+.3,.8);add(S,paper(3.8,.07,4000,9000),44.8,.7)
add(S,popp(120),WHAT-.05,.8)
for i,n in enumerate((79,84,88,91)):add(S,ding(n),WHAT+i*.05,.45,(i-1.5)*.2)
for i in range(3):add(S,popp(380+i*60),DONE+i*.28,.6,(i-1)*.3);add(S,ding(88+i*4),DONE+.03+i*.28,.55,(i-1)*.3)
def E(x,t,g=1,p=0):add(S,x,t+Z,g,p)
E(popp(150),22.8,.5,-.3);E(popp(180),22.9,.5,.3);E(slap(),22.95,.45);E(popp(320),24.8,.9);E(whoosh(.4),25.25,.45,.4);E(knock(),25.75,.55);E(popp(420),25.75,1.0)
for i,n in enumerate((84,88,91,96)):E(ding(n),25.8+i*.07,.7)
for i in range(7):E(ding(100 if i%2 else 97),26.1+i*.16,.6*.82**i,.4)
# reverb
def rev(x,d,w):
    n=int(d*SR);t=np.arange(n)/SR;o=np.zeros_like(x)
    for c in(0,1):
        ir=lp(rg.normal(size=n),5000)*np.exp(-t*6.9/d);ir/=np.sqrt((ir**2).sum());o[:,c]=fftconvolve(x[:,c],ir)[:N]
    return x+o*w
M=rev(M,1.5,.35);S=rev(S,.6,.22)
L=T['lines'];V=np.zeros(N)
for k,l in L.items():
    w=wave.open(A+f'voices/{k}.wav');x=np.frombuffer(w.readframes(-1),'<i2').astype(float)/32768;x=resample_poly(x,2,1)
    act=np.abs(x)>.02;x*=.115/np.sqrt((x[act]**2).mean());x=sosfilt(butter(2,85,'high',fs=SR,output='sos'),x);i=int(l['t']*SR);V[i:i+len(x)]+=x
V=np.tanh(V*1.5)/1.5
V2=rev(np.stack([V,V],1),.35,.06)
e=lp((np.abs(V)>.01).astype(float),3);duck=1-.8*np.clip(e*1.3,0,1)
m=M/np.sqrt((M**2).mean())*.062;s=S/np.abs(S).max()*.55
mix=V2*1.0+m*duck[:,None]+s*(1-.6*np.clip(e*1.3,0,1))[:,None]
mix+=lp(rg.normal(size=(N)),500)[:,None]*.0015
f=int(.35*SR);mix[-f:]*=np.linspace(1,0,f)[:,None]
mix=np.tanh(mix/np.abs(mix).max()*1.3)*.85
w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
b=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
for k in L:
    i=int(L[k]['t']*SR);j=i+int(L[k]['d']*SR);print(k,'voice-minus-bed dB',round(b(V2[i:j])-b((m*duck[:,None]+s*.7)[i:j]),1))
