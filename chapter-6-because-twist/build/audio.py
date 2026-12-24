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
q=lambda s:s.replace('<','\u201c').replace('>','\u201d')
VR=cp['Viral posts claim'];SAY=cp[q('saying <please do this>')];MK=cp['makes 74% of people'];UN=cp['unable to say no.'];NT=cp['Not true.'];MU=cp['Completely made up.'];Y4=cp['in 2004 and 2021'];TS=cp[q('tested the word <please> alone')];ZR=cp['and found zero'];R60=cp['got 60% compliance.']+.2;R93=cp['to 93 and 94%.']+.1;BEC=cp[q('<because>')];LV=cp["That's the real lever."]
def swp(f0,f1,d):
    t=tt(d);return np.sin(2*np.pi*(f0*t+(f1-f0)*t*t/(2*d)))*np.sin(np.pi*t/d)**2
def paper(d,g=.5,lo=900,hi=4200):
    t=tt(d);return bp(rg.normal(size=len(t)),lo,hi)*np.sin(np.pi*t/d)*g
def sub(d,f=46,g=.6):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*2*f*t))*np.exp(-t*2.2)*g
def rise(d,g=.3):
    t=tt(d);n=bp(rg.normal(size=len(t)),500,5000);return n*(t/d)**2.5*g
def pulse(a,b,n,st=.42,v=.5):
    k=0;t=a
    while t<b:
        add(M,pizz(n[(k//8)%len(n)]+(0,0,12,0,7,0,12,3)[k%8],.35),t,v*(1 if k%4==0 else .62),(-1)**k*.2);t+=st/2;k+=1
# MUSIC: investigative
dark(0,6.9,[Dm,Bb,Gm],2.3);pulse(4.5,10.6,(38,38,34),.44,.5)
for i in range(6):add(M,mbox(74+(0,1,0,-2,0,1)[i],1.6),.8+i*.62,.22,(-1)**i*.4)
dark(11.1,13.0,[A7],1.9)
pulse(13.8,24.9,(38,34,31,33),.40,.5)
for i,ch in enumerate((Dm,Bb,Gm,A7,Dm,Bb)):
    for n in ch[:3]:add(M,strg(n,1.9),13.9+i*1.85,.3,(n%5-2)*.2)
dark(25.05,26.7,[A7],1.65)
swing(27.3,31.7,118,[Dm,Gm,A7,Dm],[(74,.66),(77,.34),(81,1),(80,.66),(77,.34),(74,1),(72,.66),(70,.34),(69,1)])
comic(32.0,35.8,112,[Dm,A7],None,.6,True)
swing(36.1,43.0,128,[F,Bb,C_,F],[(77,.66),(81,.34),(84,1),(81,.66),(77,.34),(74,1),(77,1),(79,1),(81,1)])
warm(43.3,46.2,[Bb,C_],1.45,.45)
for n in(41,53,57,60,65,69):add(M,strg(n,2.2),LV+.55,.5,(n%5-2)*.2)
for i,n in enumerate((77,81,84,89,93,96)):add(M,mbox(n,1.8),LV+.55+i*.07,.45)
for a_,b_,g_ in((36.1,43.1,.72),(16.1,25,.85),(27.2,31.8,.8)):
    i_,j_=int(a_*SR),int(b_*SR);r_=int(.25*SR);e_=np.ones(j_-i_)*g_;e_[:r_]=np.linspace(1,g_,r_);e_[-r_:]=np.linspace(g_,1,r_);M[i_:j_]*=e_[:,None]
Z=26.7
warm(22.3+Z,28.7+Z,[F,Dm,Bb,C_],1.6,.45)
for n in(53,60,65,69,77):add(M,mbox(n+12,2.2),27.95+Z,.6)
for i,n in enumerate((72,77,81)):add(M,clar(n,.24),22.35+Z+i*.28,.4)
# SFX
S=bus()
for f in(13.1,26.75,22+Z):
    add(S,flutter(.75,1900),f,1.2);add(S,whoosh(.7),f+.05,.5);add(S,slap(),f+.75,.35)
for f in(31.8,36.0,43.2):add(S,whoosh(.35),f-.12,.4)
add(S,sub(1.6),0.05,.8)
for i in range(9):add(S,paper(.09,.3,2500,7000),.7+i*.4,.35,.2)
for i in range(12):add(S,popp(420+(i*53)%240),.9+i*.29,.2,(-1)**i*.6)
add(S,whoosh(.5),4.3,.5);add(S,slap(),4.8,.4)
for i in range(6):add(S,paper(.08,.35,2500,7000),VR+.05+i*.13,.45)
add(S,popp(300),SAY,.5);add(S,rise(1.0),MK-.9,.6);add(S,sub(1.8,43),MK+.15,1.0);add(S,ding(76),MK+.18,.5)
for i in range(16):add(S,popp(500+(i*71)%300),MK+.5+i*.19,.17,(-1)**i*.6)
add(S,slap(),UN,.45)
# suspicion zoom
add(S,sub(1.2,50),11.12,.7);add(S,whoosh(.5),11.7,.7);add(S,sub(1.4,38),12.18,.9)
for i in range(4):add(S,knock(),11.3+i*.45,.18)
# debunk
add(S,paper(.2),NT+.25,1.0,-.2);add(S,paper(.2),NT+.45,1.0,.2);add(S,slap(),MU+.31,1.0);add(S,sub(.9,60),MU+.31,1.0)
add(S,whoosh(.4),15.9,.35)
for i in range(2):add(S,flutter(.35,1900),Y4-.05+i*.55,.8,(-1)**(i+1)*.4);add(S,slap(),Y4+.28+i*.55,.45,(-1)**(i+1)*.4)
add(S,whoosh(.45),TS-.1,.5);add(S,slap(),TS+.35,.4)
for i in range(7):add(S,blip(900+(i%3)*180,.03),TS+.5+i*.2,.16,.3)
add(S,swp(300,820,.5)*.2,TS+.4,.5);add(S,swp(420,250,.7)*.3,ZR+.4,.6);add(S,popp(180),ZR+.55,.7)
add(S,np.sin(2*np.pi*660*tt(1.0))*np.sin(np.pi*tt(1.0))*.04,ZR+.9,.7)
# clue
add(S,sub(1.3,48),25.05,.7)
for i in range(3):add(S,popp(240+i*70),25.35+i*.2,.5,(i-1)*.4)
# 1978 copier
def cpy(t0,n,g=.35):
    for i in range(n):
        t=tt(1.0);h=(np.sin(2*np.pi*92*t)+.5*np.sin(2*np.pi*184*t))*np.sin(np.pi*t)**.6*.10+bp(rg.normal(size=len(t)),1200,3200)*np.sin(np.pi*t)*.05
        add(S,h,t0+i*1.2,g,.35);add(S,slap(),t0+i*1.2+.95,.14,.4)
cpy(28.1,3);cpy(32.0,3,.25);cpy(37.9,4,.25)
for i in range(3):add(S,ding(100),27.75+i*.09,.22,-.3)
for k in range(8):add(S,slap(),28.7+k*.29,.17,-.6+.05*k)
add(S,popp(240),32.05,.5,-.3);add(S,jabber(1.0,300),32.1,.16,-.3);add(S,popp(190),R60,.45,.3);add(S,swp(420,300,.4)*.3,R60+.05,.5,.3)
def bar(t0,top):
    add(S,swp(220,top,.55)*.28,t0,.7);add(S,popp(300),t0+.5,.6)
bar(R60,430);bar(R93,840);bar(R93+.75,880)
for k in range(2):add(S,ding(88+k*5),R93+.5+k*.75,.5,.2)
add(S,popp(240),36.25,.45,-.3);add(S,popp(420),BEC,.6,-.2)
for i,n in enumerate((84,89,93)):add(S,ding(n),BEC+.42+i*.07,.26,(i-1)*.3)
add(S,popp(330),BEC+.95,.5,.3);add(S,jabber(.5,170),BEC+1.0,.18,.3)
# lever
add(S,popp(400),43.75,.5);add(S,ding(96),43.8,.4);add(S,whoosh(.35),44.65,.35);add(S,slap(),45.0,.55);add(S,popp(300),cp['with a clear reason.'],.2)
for i in range(6):add(S,blip(300+i*40,.03),LV+.22+i*.05,.3,.3)
add(S,knock(),LV+.5,1.0,.2);add(S,sub(1.4,52),LV+.55,1.0)
for i in range(9):add(S,ding(84+(0,5,9,12,17)[i%5]),LV+.62+i*.12,.22,(-1)**i*.4)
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
