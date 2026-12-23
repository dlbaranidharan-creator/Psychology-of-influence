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
# MUSIC
swing(0,6.5,150,[F,D,Gm,C_],[(72,.66),(74,.34),(77,1),(81,.66),(77,.34),(74,1),(72,.66),(70,.34),(69,1),(0,1),(67,1)])
comic(6.7,8.6,126,[Dm,A7],None,.8)
for i,(n,l) in enumerate(((69,.4),(68,.4),(67,.4),(65,.9))):add(M,clar(n-5,l),8.45+i*.32,.5)
comic(9.7,13.0,120,[G,C_,D,G],None,.7,True)
for n in(55,59,62,67,71):add(M,strg(n,1.4),13.2,.6,(n%5-2)*.2)
for i,n in enumerate((79,83,86,91)):add(M,mbox(n,2),13.25+i*.1,.55)
warm(15.3,26.7,[F,Dm,Bb,C_],2.85,.5)
comic(27.3,31.0,138,[F,F,C_,F],[(77,.5),(81,.5),(84,1),(81,.5),(77,.5),(79,1),(77,.5),(74,.5),(72,1)],.95)
warm(31.2,37.2,[Bb,F,Gm,C_],1.55,.5)
for i,(n,l) in enumerate(((65,.7),(69,.7),(72,1.2),(70,.7),(69,.7),(67,1.4))):add(M,clar(n,l),32.0+i*.82,.33)
warm(37.7,46.4,[F,C_,Dm,Bb,F],1.75,.5)
lab(46.8,50.9,[C_,G,F,G],1.05)
for i,n in enumerate((60,64,67,72,76,79,84,88)):add(M,mbox(n+12,1.6),47.5+i*.42,.35+.03*i,.3*(-1)**i)
Z=29.0
warm(22.3+Z,28.7+Z,[F,Dm,Bb,C_],1.6,.45)
for n in(53,60,65,69,77):add(M,mbox(n+12,2.2),27.95+Z,.6)
for i,n in enumerate((72,77,81)):add(M,clar(n,.24),22.35+Z+i*.28,.4)
# SFX
S=bus()
for f in(14.9,26.9,37.3,46.5,22+Z):
    add(S,flutter(.75,1900),f,1.3);add(S,whoosh(.7),f+.05,.55);add(S,slap(),f+.75,.35)
# networking crowd
add(S,crowd(6.6,.9),0,1.0,-.3);add(S,crowd(6.6,.8),.0,.9,.3)
for i,f in enumerate((190,300,240,420,210)):add(S,jabber(1.6,f),.2+i*1.15,.24,(-1)**i*.5)
for k in range(7):add(S,slap(),.1+k*.31,.16,-.4+.06*k)
for i in range(11):add(S,popp(300+(i*67)%260),.5+i*.55,.35,(-1)**i*.5)
add(S,whoosh(.4),2.25,.45)
# showing off
add(S,popp(260),6.78,.7,-.3);add(S,ding(96),7.15,.9,.2);add(S,jabber(1.9,200),6.75,.4,-.2);add(S,popp(300),7.82,.7,-.3);add(S,ding(98),8.05,.8,.2);add(S,popp(330),8.72,.6,-.3)
for t0 in(7.6,8.3,8.9):add(S,flutter(.3,2100),t0,.9,.3)
for i in range(6):add(S,blip(1500+(i%2)*300,.035),7.0+i*.33,.25,.5)
add(S,whoosh(.35),9.5,.5);add(S,slap(),9.75,.7)
X1=cp['interesting,']+.15;X2=cp['genuinely interested.']+.1
t=tt(.3);add(S,bp(rg.normal(size=len(t)),900,4200)*np.sin(np.pi*t/.3)*.5,X1,.9)
add(S,popp(420),X2,.9);add(S,ding(88),X2+.02,.9);add(S,ding(95),X2+.12,.8)
# library
for k in range(6):add(S,popp(130+k*20),15.4+k*.09,.45,(k%3-1)*.4)
for k in range(16):
    t=tt(.13);add(S,bp(rg.normal(size=len(t)),2600,6500)*np.sin(np.pi*t/.13)**2*.16,16.1+k*.165+(k%4==3)*.05,.6,.15)
for k in range(11):
    t=tt(.03);add(S,bp(rg.normal(size=len(t)),1500,3500)*np.exp(-t*180),15.8+k,.12,-.5)
add(S,flutter(.4,1800),18.75,1.0);add(S,slap(),19.0,.4)
M2=cp['in 2 months'];Y2=cp['than in 2 years']
add(S,slap(),M2,.4);add(S,slap(),Y2,.4)
for i in range(20):add(S,popp(330+i*22),M2+.5+i*.14,.32,-.3)
for i in range(2):add(S,popp(170-i*30),Y2+.7+i*.8,.5,.3)
# megaphone
for k in range(4):add(S,popp(150+k*24),27.45+k*.06,.5,(k%3-1)*.4)
add(S,bp(jabber(3.2,240,.5),600,2200),27.85,.55)
t=tt(.5);add(S,np.sin(2*np.pi*(1500*t+500*t*t))*np.sin(np.pi*t/.5)*.05,27.85,.7)
add(S,flutter(1.0,1500),cp['or listing everything']-.1,.7,-.2)
for t0 in(28.9,29.25,29.6,29.95):add(S,flutter(.25,2200),t0,.6,.3)
# the table
for k in range(5):add(S,slap(),31.2+k*.31,.16,-.6+.1*k)
add(S,knock(),32.75,.25,-.2)
add(S,jabber(4.0,215,.2),33.2,.3,.25)
for i in range(4):add(S,popp(280+i*30),33.0+i*1.05,.45,.25)
for i in range(8):add(S,ding(84+[0,4,7,12,16,12,7,4][i]),34.3+i*.36,.16,(-1)**i*.3)
# circle
for i in range(8):
    add(S,flutter(.25,2000),40.6+i*.42,.45,(-1)**i*.5)
    for k in range(4):add(S,slap(),40.7+i*.42+k*.3,.08,(-1)**i*.5)
for i in range(3):add(S,popp(360+i*50),cp['and ask real questions.']+.1+i*.3,.55,(-1)**i*.3)
add(S,crowd(3.2,.6),43.2,.55)
for i in range(6):add(S,ding(84+i*2),44.7+i*.2,.2,(-1)**i*.4)
# lab
for i in range(3):add(S,popp(260),47.35+i*1.15,.6,-.35);add(S,popp(380+i*40),47.9+i*1.05,.6,.35)
for i,t0 in enumerate((47.4,48.55,49.7)):add(S,jabber(.5,170),t0,.4,-.3)
add(S,jabber(3.0,330)*np.linspace(.4,1.2,int(3.0*SR)),47.95,.4,.3)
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
