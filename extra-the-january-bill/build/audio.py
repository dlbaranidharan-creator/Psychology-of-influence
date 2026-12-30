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
E=lambda k:Ln[k]['t']+Ln[k]['d']
C1=1.05;BL=wt('a3','$1')+.1
# opening: a music box tune that turns cold, then the bill lands
for k_,m in enumerate((74,78,81,78,86)):add(M,mbox(m),.05+k_*.2,.34,(-1)**k_*.4)
chord((50,57,62,66),0,1.2,.3);hit(C1+.15,.8);chord((38,45,50,53),C1+.1,st('a3')-C1,.35)
for k_ in range(int((st('b1')-C1)/.5)):add(M,tick(.5),C1+.4+k_*.5,.4,(-1)**k_*.4)
riser(BL,1.2,.3);hit(BL,1.5);chord((38,44,50,53),BL,2.3,.4)
hit(st('b1'),.5);pulse(st('b1'),E('b1')+.1,[Dn,Bn],.6);riser(st('c1')-.05,1.6,.35)
# eight traps: the same pulse, a step darker each time
KEY=[Dn,Bn,Gn,An]
TR=['c','d','e','f','g','h','i']
for n,c in enumerate(TR):
    a=st(c+'1');b=st(chr(ord(c)+1)+'1')
    hit(a,.5);pulse(a+.05,b-.35,[KEY[n%4],KEY[(n+1)%4]],.5+.03*n);riser(b,.8,.22)
# number one: stripped back, heartbeat, silence, reveal
J=st('j1');RV=wt('j3','another');CN=wt('j3','can')
hit(J,.6);chord((38,44,50),J,2.4,.28)
q=J+.9
while q<CN-.1:
    add(M,taiko(44,.9),q,.55);add(M,taiko(40,.8),q+.22,.35);q+=.95
chord((38,45,50,53),st('j2'),st('j3')-st('j2'),.32);hit(wt('j2','$1')+.25,1.1)
chord((34,41,46,50),st('j3'),CN-st('j3'),.34)
pulse(CN,RV-.5,[Bn],.5);riser(RV,1.0,.4);hit(RV,1.1);chord((38,44,50,53,56),RV,3.0,.32)
hit(st('k1')-.3,.7);chord((38,45,50),st('k1')-.3,2.4,.3)
DE=st('k2');JA=wt('k2','january')
for k_,m in enumerate((74,78,81,86,81,78,74,78)):add(M,mbox(m),DE+k_*.24,.28,(-1)**k_*.4)
chord((50,57,62,66),DE,JA-DE,.3);hit(JA,.6);chord((38,45,50,53),JA,2.2,.28)
# checklist: hopeful
q=st('l1');n=0
while q<st('m1')-.4:
    c=[(50,54,57,62),(55,59,62,67),(45,57,61,64),(50,57,62,66)][(n//8)%4]
    add(M,pizz(c[0]-(12 if n%4==0 else 0),.35),q,.42 if n%2==0 else .24,-.1);add(M,pizz(c[1+n%3]+12,.3),q,.28,(-1)**n*.3)
    if n%8==0:chord(c,q,B*4,.24)
    q+=B/2;n+=1
# ending: strings rise, one last blow, silence
M1=st('m1')-.3;M2=st('m2')
for k_,m in enumerate((86,81,78,74,81,78)):add(M,mbox(m),M1+.1+k_*.38,.26,(-1)**k_*.4)
chord((50,57,62,66),M1,M2-M1,.34);chord((46,53,58,62),M2,1.7,.34);riser(E('m2')+.12,1.8,.34);hit(E('m2')+.15,1.6)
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
def roll(a0,d,n,f):
    for k in range(n):
        u=k/n;add(S,plink(f*(1+u*.9),.4),a0+d*(1-(1-u)**.6),.55,(-1)**k*.5)
def needle(a0,b0,g=.4):
    q=a0
    while q<b0:add(S,tick(.6),q,g,.3);q+=.11
def cricket(a0,b0,g=.1):
    q=a0;n=0
    while q<b0:
        for k in range(3):
            t=tt(.035);add(S,np.sin(2*np.pi*4300*t)*np.sin(np.pi*t/.035),q+k*.055,g,(-1)**n*.6)
        q+=.62;n+=1
def ratchet(a0,b0,g=.4):
    q=a0
    while q<b0:add(S,tick(.7),q,g,.2);q+=.07
def beepS(q,f=1900,g=.25):add(S,beep(f,.12),q,g,.2)
def bell(q,g=.4):add(S,ding(91,.5),q,g);add(S,ding(96,.5),q+.13,g)
add(S,paper(.3,.8,1200,7000),.75,.5);hum(C1,st('a3'),200,900,.5)
for k in range(6):add(S,paper(.22,.8,1500,9000),st('a2')+.03+k*.13,.45,(-1)**k*.5)
X=wt('a2','the',1)
for k in range(5):add(S,paper(.12,.6,1500,8000),X+.1+k*.12,.3)
coins(X+.15,6,.16);add(S,popp(260),X+.75,.35)
add(S,whoosh(.45),st('a3')+.02,.35);add(S,slam(),st('a3')+.45,.35);add(S,slam(),BL,1.0);add(S,reg(),BL+.05,.35)
for k in range(8):add(S,tick(1.0),st('b1')+.55+k*.3,.9,(-1)**k*.4);add(S,plink(700+70*k,.4),st('b1')+.55+k*.3,.35)
add(S,slam(),st('b1')+3.05,.4)
for c in TR+['j']:add(S,slam(),st(c+'1')+.02,.38);add(S,whoosh(.3),st(c+'1')+.42,.3)
add(S,scrape(.6),st('c1')+.6,.5);add(S,wood(),st('c1')+1.3,.5)
for k in range(12):add(S,paper(.1,.6,1800,9000),st('c2')+.15+k*.13,.28,(-1)**k*.4)
add(S,reg(),wt('c2','unused')+.05,.3);add(S,slam(),wt('c3','never')+.13,.55)
add(S,paper(.5,.6,500,3000),st('d1')+.7,.4)
P=wt('d2','mailing');add(S,wood(),P+.45,.6);add(S,paper(.25,.8,700,4000),P+.1,.4);beepS(P+.95);bell(wt('d2','$6')+.02,.3);add(S,slam(),wt('d3','free')+.13,.6)
hum(st('e1'),st('f1'),90,600,.55);bubs(st('e1'),wt('e2','could'),.12,8);add(S,popp(420),wt('e2','$900'),.4)
add(S,paper(.35,.8,1200,7000),wt('e2','could')+.02,.45);add(S,reg(),wt('e2','$126')+.05,.3);add(S,ding(93),st('e3')+.3,.3);add(S,slam(),wt('e3','never')+.13,.6)
for k in range(2):add(S,paper(.18,.8,900,5000),st('f1')+.12+k*.25,.45,(k*2-1)*.4);add(S,popp(330+90*k),st('f1')+.5+k*.3,.3)
D=wt('f2','can');bell(D+.05,.35)
for k in range(4):beepS(D+.35+k*.375,1500+130*k,.2)
q=st('f3');k=0
while q<st('g1')-.1:add(S,crack(),q+.2,.28,-.1);add(S,wood(),q+.2,.3);q+=np.pi/5;k+=1
coins(st('f3')+.1,10,.12)
for k in range(5):add(S,popp(420+60*k),st('g1')+.5+k*.22,.35)
add(S,paper(.25,.8,1200,7000),st('g2')+.8,.45);add(S,ding(70),wt('g2','cancel'),.3)
G=wt('g2','it');H=st('h1')
for k in range(6):
    q=G+k/2.2
    if q<H-.2:beepS(q+.02,2100,.2);beepS(q+.13,2600,.16)
q=G
while q<H-.1:add(S,tick(.5),q,.5,-.4);q+=.5
t=tt(1.25);add(S,(clank()[:0].sum()+bp(rg.normal(size=len(t)),180,2600)*(.6+.4*np.sign(np.sin(2*np.pi*15*t)))*np.sin(np.pi*t/1.25)**.4*.42),H+.88,.75);add(S,clank(),H+2.1,.5)
R=wt('h2','rent')
for k in range(4):add(S,slam(),R+.26+k*.32,.4,(-1)**k*.4);add(S,paper(.12,.7,1200,7000),R+.15+k*.32,.4)
for k in range(5):add(S,wood(),wt('h2','things')+.2+k*.42,.25,(-1)**k*.5)
I=st('i1');V=st('i2');V2=wt('i2','visit',1)
q=I+.1;k=0
while q<V-.05:add(S,clank(),q,.2,(-1)**k*.5);add(S,taiko(70,.6),q+.15,.3);q+=.36;k+=1
for k in range(12):add(S,popp(480+35*k),V+.12+k*.07,.22,(-1)**k*.3)
add(S,ding(98),V+1.1,.3);hum(V2,st('j1')-.2,60,260,.7)
for k in range(2):add(S,popp(280),V2+.15+k*.2,.4)
q=V2+.8
while q<st('j1')-.3:add(S,tick(.8),q,.6,.3);q+=.5
add(S,paper(.7,.7,700,4500),st('j1')+.35,.5)
for k in range(12):add(S,tick(.7),wt('j2','$1')-.85+k*.09,.5)
add(S,slam(),wt('j2','$1')+.25,.8);add(S,reg(),wt('j2','$1')+.3,.4)
q=st('j3')+.05
while q<wt('j3','can')-.1:add(S,tick(1.0),q,.55,.2);add(S,wood(),q,.18,.2);q+=.17
roll(wt('j3','can')+.05,.65,9,600);roll(RV-.7,1.9,18,500);add(S,slam(),RV+1.3,.9);add(S,reg(),RV+1.35,.4)
bell(DE+.1,.3);coins(DE+.4,4,.1);coins(JA+.2,16,.16);add(S,slam(),JA,.4)
for k in range(4):add(S,tick(.9),st('l1')+.2+k*.225,.7);
for k in range(3):add(S,paper(.16,.8,1500,8000),st('l2')+.05+k*.12,.45)
add(S,slam(),st('l3')+.42,.5);t=tt(.95);add(S,bp(rg.normal(size=len(t)),180,2600)*(.6+.4*np.sign(np.sin(2*np.pi*15*t)))*.22,st('l4')+.28,.6);add(S,clank(),st('l4')+1.2,.4)
for c in('l1','l2','l3','l4'):add(S,ding(95),st(c)+.8,.3,.3)
t=tt(4.6);w=bp(rg.normal(size=len(t)),250,900)*(.6+.4*np.sin(2*np.pi*.4*t))*np.sin(np.pi*t/4.6)*.3;add(S,w,M1,.6)
add(S,whoosh(.45),M2+.35,.4);add(S,clank(),M2+.9,.35);add(S,slam(),M2+.9,.35);add(S,slam(),E('m2')+.15,.8)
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
