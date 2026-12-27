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
cp={}
for c in T['caps']:cp.setdefault(c[2],c[0])
Ln=T['lines'];FI=cp["isn't fighting harder,"];TL_=cp['or talking louder.'];RI=Ln['n8']['t'];DT=cp['dinner table,']-.08;GC=cp['and group chat,']-.06;LT=cp['the loudest talkers']-.08;NB=cp['why nobody'];P1=Ln['p1']['t'];F1=Ln['f1']['t'];WB=F1+1.35;K2=Ln['k2']['t'];LK=cp['Like, and tag'];BR=cp['the friend who'];SB=cp['And subscribe'];CL=cp['to my channel']+.45
def swp(f0,f1,d):
    t=tt(d);return np.sin(2*np.pi*(f0*t+(f1-f0)*t*t/(2*d)))*np.sin(np.pi*t/d)**2
def paper(d,g=.5,lo=900,hi=4200):
    t=tt(d);return bp(rg.normal(size=len(t)),lo,hi)*np.sin(np.pi*t/d)*g
def sub(d,f=46,g=.6):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*2*f*t))*np.exp(-t*2.2)*g

def taiko(f=62,g=.9):
    t=tt(.55);return (np.sin(2*np.pi*(f*t+9*(1-np.exp(-t*18))/18*3))*np.exp(-t*8)+.25*bp(rg.normal(size=len(t)),120,900)*np.exp(-t*30))*g
def tick(g=.3):
    t=tt(.07);return bp(rg.normal(size=len(t)),2500,8000)*np.exp(-t*70)*g
def tense(a0,b0,st=.36,g=.5):
    q=a0;n=0
    while q<b0-.05:
        k=n%8
        if k in(0,3,6):add(M,taiko(58 if k else 50),q,g)
        add(M,tick(),q,g*.55,(-1)**n*.3)
        if n%16==0:add(M,strg(38,min(st*16,b0-q)),q,g*.7);add(M,strg(39,min(st*16,b0-q)),q,g*.32)
        q+=st;n+=1
# MUSIC: hopeful, one step up per pillar, then the noise, then the rise
warm(.1,3.85,[F,Dm],1.85,.42)
T5=[3.85,5.92,8.27,10.77,12.94,15.5]
for k in range(5):
    warm(T5[k],T5[k+1],[[F,Bb,C_,Dm,F][k]],T5[k+1]-T5[k],.38+.03*k)
    for q,n in enumerate((60+[5,5,4,5,9][k],72+[0,2,0,2,0][k],77+[0,1,2,3,4][k])):add(M,mbox(n,1.8),T5[k]+.05+q*.13,.34,(q-1)*.3)
tense(15.7,RI-.15,.36,.24)
for n in(38,45):add(M,strg(n,5.5),15.6,.22)
for k in range(12):add(M,mbox(65+[0,2,4,7,9,12,14,16,19,21,24,28][k],2.0),RI-.05+k*.13,.3,(-1)**k*.3)
for n in(41,53,60,65,69):add(M,strg(n,2.6),RI+.1,.36,(n%5-2)*.2)
warm(RI+.4,24.4,[F],2.2,.42)
CH=[(53,60,69),(55,62,70),(48,60,67),(53,60,69)];q=24.5;n=0
while q<P1-.3:
    c=CH[(n//4)%4];add(M,pizz(c[0]-12 if n%2==0 else c[1+(n//2)%2],.6),q,.42,(-1)**n*.25);q+=.29;n+=1
for k,n in enumerate((65,64,62,58)):add(M,clar(n,.42),NB+.55+k*.4,.16)
warm(F1-.1,WB,[Bb],1.5,.3)
for k,n in enumerate((69,72,77,81)):add(M,mbox(n,1.8),WB+k*.12,.4,(k-1.5)*.2)
warm(WB,37.9,[C_],1.0,.45)
# finale
warm(37.95,50.0,[F,C_,Dm,Bb,F,C_],2.0,.5)
for k,c in enumerate(((41,53,57,60),(36,52,55,60),(38,53,57,62),(34,50,53,58),(41,53,57,65),(36,52,60,64))):
    for n in c:add(M,strg(n,2.4),37.95+k*2.0,.24+.03*k,(n%5-2)*.2)
for k,(n,l) in enumerate(((72,1.0),(69,1.0),(76,1.0),(72,1.0),(77,1.9),(74,1.0),(77,1.0),(81,1.9),(79,1.9))):add(M,clar(n,l),38.0+[0,1,2,3,4,6,7,8,10][k],.2)
for n in(29,41,53,57,60,65,69,72,77):add(M,strg(n,2.3),50.0,.42,(n%5-2)*.22)
for k,n in enumerate((77,81,84,89)):add(M,mbox(n,2.2),50.0+k*.09,.5,(k-1.5)*.3)
# SFX
S=bus()
add(S,slap(),.05,.5);add(S,whoosh(.35),.0,.3)
def yap(q,d,g=.2,p=-.4):
    while d>0:
        add(S,blip(420+float(rg.uniform(0,380)),.075),q,g,p);q+=.12;d-=.12
yap(.5,1.4,.22);add(S,ding(103),1.75,.12,.4);add(S,popp(330),2.0,.28,.4)
for k in range(5):add(S,whoosh(.25),T5[k]-.12,.25);add(S,slap(),T5[k]+.12,.38)
add(S,popp(300),5.0,.2,.3);add(S,popp(320),6.05,.25,-.2)
for k in range(3):add(S,ding((84,88,91)[k]),6.75+k*.15,.16,.4)
add(S,popp(300),8.4,.25,-.3);add(S,popp(340),9.27,.25,-.3);add(S,popp(380),9.8,.28,.4)
add(S,taiko(80),13.1,.35,.4);add(S,taiko(74),13.5,.3,.4)
for k in range(5):add(S,paper(.5,.5,150,900),15.7+k*.12,.3,(k-2)*.3)
for k in range(5):add(S,whoosh(.12),FI-.1+k*.2,.22,-.5)
yap(TL_,1.2,.22,.5)
for q in(FI+.75,TL_+.75):add(S,taiko(70),q,.4);add(S,slap(),q,.3)
t=tt(1.8);nz_=bp(rg.normal(size=len(t)),250,1400)*(.5+.5*np.sin(2*np.pi*5*t))*np.linspace(1,0,len(t))*.14;add(S,nz_,RI-.2,.8)
add(S,paper(1.6,.7,120,700),RI-.1,.45);add(S,swp(240,900,1.5)*.12,RI,.5)
add(S,whoosh(.2),24.38,.3);yap(24.7,1.6,.16,0)
def room(a0,b0,g):
    t=tt(b0-a0);x=bp(rg.normal(size=len(t)),250,900)*(.6+.4*np.sin(2*np.pi*.27*t))*.05;f=min(SR//4,len(t)//3);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);add(S,x,a0,g)
room(DT,GC,.7);room(LT,37.9,.6)
for k in range(4):add(S,popp(420+k*25),GC+.02+k*.17,.26,(-1)**k*.2)
yap(LT+.1,NB-LT-.65,.1,.1)
for q,p in((29.2,-.5),(31.4,.6),(35.3,-.6),(37.2,.5)):add(S,ding(103),q,.08,p);add(S,ding(108),q+.05,.05,p)
t=tt(.7);add(S,np.sin(2*np.pi*(430*t-150*t*t))*np.sin(np.pi*t/.7)*.14,NB+.3,.45)
add(S,popp(330),WB+.12,.32,.3);add(S,popp(390),WB+.6,.22,-.3)
t=tt(12.0);wd=bp(rg.normal(size=len(t)),180,700)*(.6+.4*np.sin(2*np.pi*.13*t))*.05;wd[:SR]*=np.linspace(0,1,SR);wd[-SR:]*=np.linspace(1,0,SR);add(S,wd,37.95,.6)
add(S,popp(320),LK,.32,-.2);add(S,popp(360),LK+.5,.32,.2);add(S,swp(300,800,.3)*.3,BR+.1,.5,.4);add(S,popp(300),BR+.5,.25,.4)
add(S,whoosh(.3),SB,.3);add(S,slap(),CL,.35)
for k in range(3):add(S,ding((84,88,91)[k]),CL+.08+k*.1,.22,(k-1)*.3)
Z=0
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
