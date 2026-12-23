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

# MUSIC: curious lab, bouncy boast, rising reward, shop counter, chaos, ending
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
lab(0,6.9,[C_,G,F,C_],1.72)
lab(7.0,12.2,[Dm,Bb,Gm,A7],1.3)
comic(12.7,17.4,138,[F,F,C_,F],[(65,.5),(69,.5),(72,1),(77,.5),(76,.5),(77,.5),(79,.5),(81,1),(0,1)],1.0)
for i,(t0,r) in enumerate(((18.0,48),(19.3,50),(20.6,53),(21.8,55),(22.9,60))):
    for n in(r,r+4,r+7,r+12):add(M,strg(n,1.25),t0,.6,(n%5-2)*.2)
    for k in range(6):add(M,mbox(r+24+[0,4,7,12,7,4][k]),t0+k*.21,.4,.3*(-1)**k)
swing(23.75,26.5,168,[F,D,Gm,C_],[(77,.66),(81,.34),(84,1),(81,.66),(77,.34),(78,1),(77,1),(72,1)])
q=0;t0=27.0
while t0<33.4:
    bp_=150+q*2.2;c=[Dm,Dm,Gm,A7][(q//4)%4];add(M,pizz(c[0]-12 if q%2==0 else c[2]-12),t0,.9,-.15)
    if t0>28.6:
        for n in c:add(M,pizz(n+12,.4),t0+30/bp_,.4,.25)
    if q%4==0 and t0>29.8:
        for n in(c[0]-12,c[0],c[1],c[2]):add(M,strg(n,1.5),t0,.4+.05*q/2,(n%5-2)*.2)
    t0+=60/bp_;q+=1
Z=12.2
warm(22.3+Z,28.7+Z,[F,Dm,Bb,C_],1.6,.45)
for n in(53,60,65,69,77):add(M,mbox(n+12,2.2),27.95+Z,.6)
for i,n in enumerate((72,77,81)):add(M,clar(n,.24),22.35+Z+i*.28,.4)
# SFX
S=bus()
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
# lab
hum=lp(rg.normal(size=int(12.3*SR)),220)*.5;add(S,hum*np.clip((12.3-tt(12.3))*3,0,1),0,.25)
for k in range(6):add(S,blip(1250,.06),.5+k*1.02,.3,.5)
for k in range(30):add(S,popp(300+k*14),1.35+4.9*k/30,.26,(k%5-2)*.25)
for k in range(5):add(S,ding(72+[0,4,7,12,16][k]),2.2+k*.95,.32,.4)
add(S,whoosh(.4),6.8,.5)
for k in range(9):
    t=tt(.16);add(S,(np.sign(np.sin(2*np.pi*92*t))*.12+np.sin(2*np.pi*184*t)*.1)*np.sin(np.pi*t/.16),7.1+k*.27,.4,.4)
add(S,zap(1.0),8.6,.7,-.1);add(S,whoosh(.35),9.4,.5)
for k in range(3):add(S,blip(880,.12),10.85+k*.24,.8)
# flips
for f in(12.4,17.5,26.65,22+Z):
    add(S,flutter(.75,1900),f,1.3);add(S,whoosh(.7),f+.05,.55);add(S,slap(),f+.75,.35)
# rabbit
for k in range(6):add(S,popp(150+k*24),13.0+k*.05,.5,(k%3-1)*.4)
add(S,slap(),13.75,.5);add(S,ding(88),13.8,.6)
for i in range(10):add(S,popp(380+i*22),13.1+i*.26,.38,(-1)**i*.5)
add(S,jabber(4.3,330),13.1,.42);add(S,zap(.7),15.55,1.0);add(S,ding(96),15.7,.5)
# split screen
for i in range(3):add(S,popp(170+i*40),18.05+i*.22,.6);
caps={c[2]:c[0] for c in T['caps']}
for i,t0 in enumerate((18.7,caps['as food']+.25,caps['or money.']+.2)):add(S,zap(.45),t0,.9);add(S,ding(84+i*4),t0+.05,.9);add(S,ding(91+i*4),t0+.14,.6)
add(S,jabber(2.6,330),18.6,.25,-.3)
def reg():
    t=tt(.5);return (np.sin(2*np.pi*2637*t)+.6*np.sin(2*np.pi*3520*t))*np.exp(-t*9)*.2
add(S,reg(),caps['or money.']+.35,.8,.3)
# booth
add(S,ding(79),23.8,.7,.4);add(S,ding(79),23.98,.6,.4);add(S,jabber(2.6,330),23.95,.3,-.4)
for i in range(11):add(S,flutter(.14,2400),24.1+i*.2,.7,-.2);add(S,popp(520),24.58+i*.2,.28,.4)
add(S,reg(),25.9,.6,.4)
# ballroom: noise swells
x=crowd(7.0,1.0);y=np.clip(np.linspace(.35,1.5,len(x)),0,1.5);add(S,x*y,27.2,1.0,-.3);x=crowd(6.5,1.0);add(S,x*np.linspace(.2,1.4,len(x)),27.7,1.0,.3)
for i,f in enumerate((180,260,400,210,310,480)):add(S,jabber(6.6-i*.5,f),27.4+i*.5,.12+.02*i,(-1)**i*(.3+.1*i))
add(S,popp(140),27.45,.9,-.4);add(S,popp(240),28.1,1.0,.4);add(S,whoosh(.25),28.1,.4,-.4);add(S,popp(120),28.95,1.1,-.3);add(S,whoosh(.25),28.95,.4,.4)
t=tt(2.4);add(S,np.sin(2*np.pi*np.cumsum(160+240*(t/2.4))/SR)*.1*np.clip(t*2,0,1)*np.clip((2.4-t)*3,0,1)+bp(rg.normal(size=len(t)),1500,5000)*.03,31.2,.7);add(S,ding(84),33.6,.7);add(S,ding(91),33.7,.5)
# ending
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
