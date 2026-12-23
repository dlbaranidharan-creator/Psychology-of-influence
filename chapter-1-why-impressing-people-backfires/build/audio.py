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

# MUSIC — swagger, stop dead, lonely, 1930s swing, warm finish
comic(0,4.7,132,[G,C_,D,G],[(67,.5),(71,.5),(74,1),(79,1),(0,.5),(78,.5),(79,.5),(76,.5),(74,1),(0,1)],1.05)
for i,k in enumerate((55,62,67,71)):add(M,clar(k+12,.25),4.75+i*.0,.4)
for n in(55,59,62):add(M,strg(n,1.0),4.95,.5)
for n,l,t0 in((74,.5,6.9),(73,.5,7.4),(72,.5,7.9),(71,1.3,8.4)):add(M,clar(n-12,l),t0,.5)
for i,n in enumerate((50,57,49,56)):add(M,pizz(n,.8),8.6+i*.6,.55)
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
swing(11.4,15.8,168,[F,D,Gm,C_],[(0,.66),(72,.34),(77,.66),(81,.34),(84,1),(81,.66),(77,.34),(78,1),(74,.66),(77,.34),(79,1.66),(82,.34),(81,.66),(79,.34),(76,1),(77,2)])
def warm(a,b,ch,bar,v=.62):
    t=a;i=0
    while t<b-.1:
        c=ch[i%len(ch)];d=min(bar,b-t)
        for n in(c[0]-12,c[0],c[1],c[2],c[1]+12):add(M,strg(n,d),t,v,(n%5-2)*.2)
        for k in range(8):
            if t+k*bar/8<b:add(M,mbox([c[0],c[1],c[2],c[0]+12,c[2],c[1]+12,c[0]+12,c[2]][k]+24),t+k*bar/8,.42,.3*(-1)**k)
        t+=bar;i+=1
warm(16.3,21.9,[F,Bb,C_,F],1.42)
warm(22.3,28.7,[F,Dm,Bb,C_],1.6,.45)
for n in(53,60,65,69,77):add(M,mbox(n+12,2.2),27.95,.6)
for i,n in enumerate((72,77,81)):add(M,clar(n,.24),22.35+i*.28,.4)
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
add(S,crowd(5.9,.9),0,1);add(S,crowd(2.0,.7),6.9,1,-.2)
for i in range(6):add(S,slap(),.12+i*.285,.26,(-1)**i*.15)
rr=np.random.default_rng(3)
for i in range(110):
    t0=.05+rr.random()*1.9;t=tt(.05);add(S,bp(rr.normal(size=len(t)),900+rr.random()*600,3500)*np.exp(-t*90),t0,.25,rr.random()*1.6-.8)
add(S,ding(91),1.0,.7);add(S,popp(140),2.42,.7,.3);add(S,ding(96),2.75,1,.3);add(S,whoosh(.25),3.62,.4);add(S,ding(98),4.05,1.2);add(S,ding(93),5.1,.7)
add(S,scratch(),5.9,1.0)
for i in range(8):add(S,flutter(.3,1900+i*160),5.95+i*.055,.9,(-1)**i*.6)
for i in range(4):add(S,popp(260+i*35),7.0+i*.2,.6,(-1)**(i+1)*.5)
for k in range(3):
    for j in range(3):
        t=tt(.035);add(S,np.sin(2*np.pi*4300*t)*np.sin(np.pi*t/.035)*.1,8.75+k*.62+j*.055,1,.5)
add(S,ding(88),10.4,.8,.3)
for k in range(5):
    t=tt(.02);add(S,bp(rg.normal(size=len(t)),2500,7000)*np.exp(-t*260),10.05+k*.2,.7,.2)
for f in(11.0,15.9):
    add(S,flutter(.75,1900),f,1.3);add(S,whoosh(.7),f+.05,.55);add(S,slap(),f+.75,.4)
for k in range(13):add(S,popp(120+k*14),11.55+k*.035,.45,(k%5-2)*.3)
t=tt(4.2);eng=bp(rg.normal(size=len(t)),70,260)*(.6+.4*np.sin(2*np.pi*23*t))*np.clip(t*1.5,0,1)*np.clip((4.2-t)*2,0,1);add(S,eng,11.8,.55)
prop=lp(2*((88*t)%1)-1,700)*(.5+.5*np.sin(2*np.pi*19*t))*np.interp(t,[0,1.6,4.2],[.1,1,.05]);add(S,prop,11.7,.16)
add(S,honk(392),12.2,.9,-.5);add(S,honk(330),13.05,.7,.5);add(S,honk(330),14.55,.6,.4);add(S,popp(170),12.95,.7,-.3)
for k in range(5):add(S,popp(150+k*22),16.5+k*.08,.5,(k%3-1)*.4)
for k in range(17):
    a=16.8+k*.31;u=tt(.12);add(S,(np.sin(2*np.pi*72*u)*np.exp(-u*40)+bp(rg.normal(size=len(u)),1200,4000)*np.exp(-u*75)*.5),a,.3 if a<18 else .17,-.4)
add(S,flutter(.25,2600),16.8,.5);add(S,whoosh(.45),17.88,.5);add(S,knock(),18.35,1.0);add(S,slap(),18.35,.8)
r=np.random.default_rng(6)
for k,n in enumerate((15,15,9,9,5)):
    for i in range(n):add(S,popp(120+i*9),19.6+i*.085+k*.06+.18,.3,(-.7,.7,-.35,.35,0)[k])
add(S,whoosh(.4),19.9,.5);add(S,slap(),20.15,.55);add(S,ding(86),20.2,.8);add(S,ding(93),20.32,.7)
add(S,flutter(.75,1900),22.0,1.3);add(S,whoosh(.7),22.05,.55);add(S,slap(),22.75,.35)
add(S,popp(150),22.8,.5,-.3);add(S,popp(180),22.9,.5,.3);add(S,slap(),22.95,.45)
add(S,popp(320),24.8,.9);add(S,whoosh(.4),25.25,.45,.4);add(S,knock(),25.75,.55);add(S,popp(420),25.75,1.0)
for i,n in enumerate((84,88,91,96)):add(S,ding(n),25.8+i*.07,.7)
for i in range(7):add(S,ding(100 if i%2 else 97),26.1+i*.16,.6*.82**i,.4)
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
