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
Wd=T['w']
def wt(k,p,n=0):return [t for w,t in Wd[k] if w.lower().startswith(p)][n]
Ln=T['lines'];CUT=json.load(open('cuts.json'))[1:-1]
st=lambda k:Ln[k]['t']-.08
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
# MUSIC: dark investigation pulse in D minor, builds as the count drops
def hit(q,g=1):
    add(M,sub(1.6,41,.8),q,g);add(M,taiko(46,1),q,.9*g)
    for n in(26,38,50):add(M,strg(n,1.4),q,.35*g,(n%5-2)*.2)
def riser(q,d=.9,g=.3):
    t=tt(d);x=bp(rg.normal(size=len(t)),700,6000)*(t/d)**3;add(M,x,q-d,g);add(M,swp(180,720,d)*np.linspace(0,1,len(t))*.25,q-d,g)
B=60/112
def pulse(a,b,ch,lvl,hat=1):
    q=a;n=0
    while q<b-.06:
        c=ch[(n//16)%len(ch)];k=n%16
        add(M,pizz(c-12 if k%4 else c-24+12,.35),q,.55*lvl*(1 if k%4==0 else .7),-.1)
        if k in(3,6,11,14):add(M,pizz(c+[7,3,7,8][(k//3)%4],.4),q,.33*lvl,.3)
        if k in(0,6,10):add(M,taiko(52 if k==0 else 66,.8),q,.62*lvl)
        if k in(4,12):add(M,bp(rg.normal(size=int(.12*SR)),900,5000)*np.exp(-tt(.12)*32)*.5,q,.42*lvl,.05)
        if hat:add(M,tick(.35),q,.35*lvl,(-1)**n*.35)
        if k==0:
            d=min(B*4,b-q)
            for m in(c-12,c,c+7):add(M,strg(m,d),q,.34*lvl,(m%5-2)*.2)
        q+=B/4*2/2 if 0 else B/2;n+=1
Dn,Bn,Gn,An=50,46,43,45
def chord(ms,q,d,g=.35):
    for m in ms:add(M,strg(m,d),q,g,(m%5-2)*.2)
EN=Ln['f3']['t']+Ln['f3']['d']+.45;LAND=EN+1.33
E=lambda k:Ln[k]['t']+Ln[k]['d']
# 4: three bills, three hits, each layer heavier
TH=wt('d1','three');chord((38,45,50),.05,1.8,.4)
for k in range(3):hit(TH+k*.35,.45+.12*k);add(M,mbox(74+k*4),TH+k*.35,.35)
pulse(TH+1.1,st('d2')-.15,[Dn],.6)
B1=wt('d2','incoming');B2=wt('d3','sewer');B3=wt('d4','energy')
def bill(a,hitq,b,ch,l):
    hit(a,.6);riser(hitq,.5,.2);hit(hitq,1.05);pulse(hitq,b,ch,l)
bill(st('d2'),B1,st('d3')-.12,[Dn,Bn],.8);bill(st('d3'),B2,st('d4')-.12,[Gn,An],.9)
q=B2+.5
while q<st('d4')-.4:add(M,pizz(62+[0,3,7,3][int((q-B2)/B*2+.5)%4],.3),q,.26,.3);q+=B/2
bill(st('d4'),B3,E('d4')+.1,[Bn,An],1.0)
q=B3+.5;n=0
while q<E('d4')-.2:add(M,taiko(58,.5),q,.3);add(M,mbox(74+[0,3,7,10][n%4]),q,.17,.35);q+=B/2;n+=1
W0=E('d4')+.2
for k in range(3):hit(W0+.15+k*.3,1.0+.15*k)
chord((38,50,57,62,65,69),W0+.75,1.6,.4)
# 5: inside the tap - glassy, curious
C5=st('e1')-.6;ARP=(62,69,74,77,81,77,74,69);q=C5;n=0
while q<st('e2')-.1:
    add(M,mbox(ARP[n%8]+(0 if (n//8)%2==0 else -2)),q,.22,(-1)**n*.4)
    if n%8==0:chord((38,45,53) if (n//8)%2==0 else (36,43,52),q,B*4,.3)
    q+=B/2;n+=1
hit(wt('e1','presses')+.3,.7)
FL=wt('e2','flatten');CR=wt('e2','crack');pulse(st('e2'),FL-.1,[Dn],.55);riser(CR,.9,.2);hit(FL,.3);hit(wt('e2','harden'),.3);hit(CR,.7);chord((38,44,50,53),CR,1.8,.4)
SE=wt('e3','through');chord((38,45,51),st('e3'),1.2,.35);hit(SE,.6);pulse(SE,st('e4')-.15,[Bn,Dn],.8)
q=st('e4');n=0
while q<st('e5')-.1:
    add(M,mbox((66,69,74,78,81,78,74,69)[n%8]),q,.22,(-1)**n*.4)
    if n%8==0:chord((50,57,62,66) if (n//8)%2==0 else (43,50,59,66),q,B*4,.3)
    if n%2==0:add(M,pizz(50 if n%4==0 else 57,.3),q,.35)
    q+=B/2;n+=1
C6=st('f1')-1.0;hit(st('e5'),.6);pulse(st('e5'),C6-.15,[Bn,Gn],.75)
# 6: pressure - keeps climbing
PW=wt('f1','water');E8=wt('f2','80');LI=wt('f3','life')
riser(C6,.8,.3);hit(C6,1.2);pulse(C6,PW-.1,[Dn],.95);hit(PW,1.0);pulse(PW,st('f2')-.1,[Dn+1],1.0);pulse(st('f2'),E8-.15,[Dn+2],1.05)
riser(E8,1.8,.45);hit(E8,1.5);chord((38,50,57,62,68),E8,2.4,.45);pulse(E8+.6,st('f3')-.15,[An],.8)
pulse(st('f3'),LI-.1,[Dn+3],1.15);hit(LI,.8);pulse(LI,EN-.35,[Dn+4],1.1);hit(wt('f3','washers'),.9);hit(wt('f3','cart'),1.1)
chord((38,45),EN-.1,1.4,.3);riser(LAND,1.1,.4);hit(LAND,1.4);chord((38,45,50,57,62,65,69),LAND,2.6,.45)
# SFX
S=bus()
def popp(f=330,g=.5):
    t=tt(.12);return np.sin(2*np.pi*(f*t+f*2.2*t*t))*np.exp(-t*28)*g
def ding(m,g=.5):
    f=hz(m);t=tt(1.2);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*4))*np.exp(-t*5)*g
def whoosh(d=.3):return paper(d,.8,400,5200)
def slam():
    t=tt(.4);return (np.sin(2*np.pi*(95*t-60*t*t))*np.exp(-t*13)+.5*bp(rg.normal(size=len(t)),300,3000)*np.exp(-t*45))*.9
def reg():
    x=np.zeros(int(1.1*SR));y=ding(96,.5);z=ding(100,.5)
    c=bp(rg.normal(size=int(.09*SR)),1500,7000)*np.exp(-tt(.09)*40)
    x[:len(c)]+=c;x[int(.1*SR):int(.1*SR)+len(c)]+=c;k=int(.16*SR);x[k:]+=y[:len(x)-k]+.7*z[:len(x)-k];return x*.8
def wood():
    t=tt(.25);return (np.sin(2*np.pi*230*t)+.6*np.sin(2*np.pi*510*t))*np.exp(-t*30)*.9+.0
def fizz(d,g=.5):
    n=int(d*SR);x=bp(rg.normal(size=n),3000,11000)*.12;r=np.zeros(n);p=rg.integers(0,n,int(d*90));r[p]=rg.uniform(.3,1,len(p));x+=bp(r,1500,9000)*1.6;f_=int(.08*SR);x[:f_]*=np.linspace(0,1,f_);x[-f_:]*=np.linspace(1,0,f_);return x*g
def hum(a0,b0,lo,hi,g):
    t=tt(b0-a0);x=bp(rg.normal(size=len(t)),lo,hi)*(.6+.4*np.sin(2*np.pi*.4*t));f_=min(SR//5,len(t)//3);x[:f_]*=np.linspace(0,1,f_);x[-f_:]*=np.linspace(1,0,f_);add(S,x*.12,a0,g)
def shut():
    x=np.zeros(int(.2*SR));c=bp(rg.normal(size=int(.03*SR)),1800,8000)*np.exp(-tt(.03)*90);x[:len(c)]+=c;x[int(.07*SR):int(.07*SR)+len(c)]+=c*.8;return x
for k,c in enumerate(CUT):add(S,whoosh(.26),c-.12,.32,(-1)**k*.35)
def alarm(a0,b0,g=.5):
    t=tt(b0-a0);f=np.where((t*3.2)%1<.5,880,660);x=np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR))*.12;f_=int(.05*SR);x[:f_]*=np.linspace(0,1,f_);x[-f_:]*=np.linspace(1,0,f_);add(S,x,a0,g)
def beep(f=2400,d=.07):
    t=tt(d);return np.sin(2*np.pi*f*t)*np.minimum(1,(d-t)*80)*.5
def keys(a0,b0,g=.25):
    q=a0
    while q<b0:add(S,bp(rg.normal(size=int(.02*SR)),1500,7000)*np.exp(-tt(.02)*150),q,g*rg.uniform(.6,1.2),rg.uniform(-.6,.6));q+=rg.uniform(.04,.1)
def coins(a0,n=6,g=.24):
    for k in range(n):add(S,ding(94+(k*5)%13,.4),a0+k*.07,g,(-1)**k*.5)
def count(q,d=.9):
    k=0
    while k*.05<d:add(S,beep(1500+40*k,.02),q+k*.05,.22);k+=1
    add(S,reg(),q+d,.5,.3)
def hum(a0,b0,lo,hi,g):
    t=tt(b0-a0);x=bp(rg.normal(size=len(t)),lo,hi)*(.6+.4*np.sin(2*np.pi*.4*t));f_=min(SR//5,len(t)//3);x[:f_]*=np.linspace(0,1,f_);x[-f_:]*=np.linspace(1,0,f_);add(S,x*.12,a0,g)
def plink(f=900,g=1):
    t=tt(.32);x=np.sin(2*np.pi*(f*t+f*2.6*t*t))*np.exp(-t*17);b=tt(.05);x[:len(b)]+=bp(rg.normal(size=len(b)),1500,7000)*np.exp(-b*90)*.35;return x*.8*g
def plop():
    t=tt(.7);x=np.sin(2*np.pi*(210*t+420*t*t))*np.exp(-t*9);x+=bp(rg.normal(size=len(t)),600,6000)*np.exp(-t*12)*.4;return x
def drips(a0,b0,first,P=1,g=.5,f=900):
    q=first;k=0
    while q<b0:
        if q>a0:add(S,plink(f*(1+.06*((k*3)%4)),g),q,1,.2*(-1)**k)
        q+=P;k+=1
def fire(a0,b0,g=.8):
    hum(a0,b0,60,420,g);n=int((b0-a0)*SR);r=np.zeros(n);p=rg.integers(0,n,int((b0-a0)*22));r[p]=rg.uniform(.3,1,len(p));add(S,bp(r,800,6000)*1.2,a0,.5)
def clank():
    t=tt(.6);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*d) for a,f,d in((.5,1180,11),(.35,2270,15),(.25,3410,20)))*.8
def flowS(a0,b0,g=1.0):hum(a0,b0,250,2200,g);hum(a0,b0,60,240,g*.5)
def bubs(a0,b0,g=.25,r=9):
    n=int((b0-a0)*r)
    for k in range(n):add(S,popp(300+500*rg.random(),.4),a0+(b0-a0)*rg.random(),g*rg.uniform(.5,1),rg.uniform(-.6,.6))
def squeak(f=700,d=.22):
    t=tt(d);return np.tanh(2*np.sin(2*np.pi*(f*t+f*.5*t*t)+3*np.sin(2*np.pi*31*t)))*np.sin(np.pi*t/d)*.16
def crack():
    x=np.zeros(int(.5*SR))
    for k in range(9):
        c=bp(rg.normal(size=int(.03*SR)),900,8000)*np.exp(-tt(.03)*120)*rg.uniform(.4,1);p=int(rg.uniform(0,.42)*SR);x[p:p+len(c)]+=c[:len(x)-p]
    return x*1.2
def scrape(d=.3):
    t=tt(d);return bp(rg.normal(size=len(t)),2500,8000)*(.5+.5*np.sin(2*np.pi*38*t))*np.sin(np.pi*t/d)*.5
for k in range(3):add(S,ding(84+k*4,.5),TH+k*.35,.45,(k-1)*.4);add(S,beep(1300+200*k,.05),TH+k*.35,.35)
hum(0,st('d2'),50,220,.7)
flowS(st('d2'),wt('d2','your'),1.2);add(S,slam(),B1,.6);add(S,reg(),B1+.12,.35)
bubs(wt('d2','your'),wt('d2','through'),.35,14);hum(wt('d2','your'),wt('d2','through'),70,300,1.0)
for k in range(5):add(S,wood(),wt('d2','your')+.1+k*.32,.3,.4)
flowS(wt('d2','through')-.1,E('d2')+.25,1.5);add(S,popp(420),wt('d2','miles'),.4)
q=E('d2')+.25;k=0
while q<st('d3')-.05:add(S,tick(.6),q,.55,(-1)**k*.2);q+=.09;k+=1
coins(E('d2')+.35,8)
flowS(st('d3'),wt('d3','many'),.8);bubs(st('d3'),wt('d3','many'),.4,7);add(S,slam(),B2,.7);add(S,reg(),B2+.12,.35)
for k in range(12):add(S,plink(1500-60*k,.2),st('d3')+.3+k*.17,.2,(-1)**k*.6)
keys(wt('d3','many'),wt('d3','using')-.15,.35)
for k in range(3):add(S,paper(.2,.9,1500,8000),wt('d3','many')+.2+k*.5,.5,.3)
add(S,paper(.35,.9,1200,7000),wt('d3','using')-.05,.6);add(S,slam(),wt('d3','consum'),.6)
q=wt('d3','using');k=0
while q<st('d4')-.05:add(S,tick(.5),q,.4,(-1)**k*.2);q+=.12;k+=1
fire(st('d4'),wt('d4','if'),1.0);t=tt(.6);add(S,bp(rg.normal(size=len(t)),150,1200)*np.sin(np.pi*t/.6)*.8,B3-.05,.7);add(S,slam(),B3,.7);add(S,reg(),B3+.12,.35)
drips(wt('d4','if'),wt('d4','your')-.05,wt('d4','if')+.55,.85,.5,650);add(S,fizz(1.6,.6),wt('d4','if'),.5);add(S,popp(300),wt('d4','hot'),.4)
fire(wt('d4','your'),E('d4')+.2,1.4);bubs(wt('d4','your'),E('d4'),.3,8);coins(wt('d4','your')+.4,9,.2)
for k in range(3):add(S,ding(84+k*4,.5),W0+.15+k*.3,.5,(k-1)*.4);add(S,slam(),W0+.15+k*.3,.6)
add(S,reg(),W0+.85,.5);coins(W0+1.0,8)
T1=wt('e1','tiny')-.06
flowS(C5,C5+2.6,.9)
for k in range(6):add(S,squeak(560+30*k,.2),C5+.15+k*.4,.4,.2)
for k in range(3):add(S,squeak(600+60*k,.18),T1+.1+k*.35,.4)
add(S,popp(360),wt('e1','rubber'),.4);add(S,slam(),wt('e1','presses')+.3,.6);add(S,clank(),wt('e1','metal'),.35)
for k in range(5):add(S,squeak(640+(k%2)*160,.18),st('e2')+.05+k*.27,.3,(-1)**k*.3)
q=st('e2');k=0
while q<FL:add(S,tick(.6),q,.5,(-1)**k*.3);q+=.125;k+=1
t=tt(.35);add(S,np.sin(2*np.pi*(160*t-120*t*t))*np.exp(-t*8),FL+.05,.35);add(S,wood(),wt('e2','harden')+.05,.35);add(S,crack(),CR+.05,.8);add(S,crack(),CR+.4,.4,.3)
add(S,fizz(E('e3')+.7-st('e3'),.8),st('e3'),.3);flowS(st('e3'),E('e3')+.7,.45);drips(st('e3')+.9,E('e3')+.7,st('e3')+1.0,.3,.4)
add(S,slam(),SE,.4);add(S,slam(),SE+.12,.4)
Z=E('e3')+.75;q=Z+.36+.8-(Z%.8)
drips(Z,st('e4')-.1,q-.8 if q-.8>Z else q,.8,.6)
add(S,clank(),st('e4')+.05,.35);t=tt(1.0);add(S,np.sin(2*np.pi*(300*t+160*t*t))*np.sin(np.pi*t)*.14,st('e4')+.1,.6)
PD=wt('e4','precision')
for k in range(4):add(S,shut(),PD+.03+k*.09,.5,(-1)**k*.3)
for k in range(3):add(S,scrape(.4),PD+.6+k*.6,.25,.2)
add(S,ding(93,.5),wt('e4','discs'),.35);add(S,popp(260),wt('e4','rubber'),.5)
q=st('e5')+.1;k=0
while q<wt('e5','those')+.05:add(S,scrape(.3),q,.6,(-1)**k*.4);q+=.22;k+=1
for k in range(8):add(S,plink(2100+130*k,.25),st('e5')+.15+k*.17,.3,(-1)**k*.5)
add(S,ding(98),wt('e5','those')+.25,.3,.3)
t=tt(1.0);add(S,bp(rg.normal(size=len(t)),35,160)*(t)**2*1.6,C6-1.0,.9)
flowS(C6,PW,1.4);add(S,slam(),C6,.8);t=tt(PW-C6);add(S,np.sin(2*np.pi*np.cumsum(140+90*t)/SR)*np.minimum(1,t*3)*.12,C6,.7)
def needle(a0,b0,g=.3,f=1100):
    q=a0;k=0
    while q<b0:add(S,tick(.6),q,g,.2);q+=max(.05,.16-.004*k);k+=1
needle(PW,st('f2'),.6);needle(st('f2'),E8,.55);flowS(st('f2'),wt('f2','below'),1.0)
add(S,slam(),E8+.02,1.0);add(S,slam(),E8+.14,.8);alarm(E8+.1,st('f3')-.1,.45)
flowS(st('f3'),LI,1.4);hum(st('f3'),LI,40,120,2.0);alarm(st('f3')+.1,LI-.05,.3);add(S,fizz(LI-st('f3'),1.0),st('f3'),.5)
for k in range(9):add(S,clank(),st('f3')+.1+k*.19,.22,(-1)**k*.5)
add(S,crack(),wt('f3','washers')+.03,1.3);add(S,slam(),wt('f3','washers')+.05,.6);add(S,crack(),wt('f3','cart')+.05,1.0,.3);add(S,clank(),wt('f3','cart')+.1,.6,.3)
add(S,plop(),LAND,1.2);add(S,plink(700),LAND+.02,.8)
for k in range(3):add(S,ding(86+k*4,.5),LAND+.1+k*.12,.5,(k-1)*.4)
add(S,slam(),LAND+.12,.8);add(S,reg(),LAND+.5,.4);drips(LAND+1,T['dur']-.6,LAND+1.2,1,.4)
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
m=M/np.sqrt((M**2).mean())*.046;s=S/np.abs(S).max()*.55
mix=V2*1.0+m*duck[:,None]+s*(1-.72*np.clip(e*1.3,0,1))[:,None]
mix+=lp(rg.normal(size=(N)),500)[:,None]*.0015
f=int(.5*SR);mix[-f:]*=np.linspace(1,0,f)[:,None]
mix=np.tanh(mix/np.abs(mix).max()*1.3)*.85
w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
b=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
for k in L:
    i=int(L[k]['t']*SR);j=i+int(L[k]['d']*SR);print(k,'voice-minus-bed dB',round(b(V2[i:j])-b((m*duck[:,None]+s*(1-.72*np.clip(e*1.3,0,1))[:,None])[i:j]),1))
