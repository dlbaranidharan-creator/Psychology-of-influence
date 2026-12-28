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
# market crash: dark, then suddenly calm
BUT=wt('h1','but');pulse(.02,BUT-.1,[Dn,Bn],1.0);hit(.02,1);riser(BUT,.8,.35)
hit(BUT,.6);chord((50,57,62,66),BUT,3.6,.4)
for k_,m in enumerate((74,78,81,78,86,81,78,74)):add(M,mbox(m),BUT+k_*.42,.26,(-1)**k_*.3)
hit(wt('h1','without'),.8)
pulse(st('h2'),wt('h2','$704')-.1,[Dn,Bn],.75);hit(st('h2'),.9);riser(wt('h2','$704'),.8,.3)
hit(wt('h2','$704'),1);pulse(wt('h2','$704'),st('h3')-.2,[Gn,An],.85);chord((50,54,57,62),wt('h2','it'),3.0,.3)
P3=wt('h3','$3');hit(st('h3'),.9);pulse(st('h3'),st('n5')-.12,[Dn,Gn],1.0);riser(P3,.9,.35);hit(P3,1.1);chord((62,66,69,74),P3,1.6,.4)
KS=['n5','n4','n3','n2'];CHS=[[Bn,Gn],[Gn,Dn],[Dn,Bn],[Bn,An]];LV=[.85,.85,1.0,1.0]
FG={'n5':'$521','n4':'576','n3':'583','n2':'$601'}
for i_,k in enumerate(KS):
    q0=st(k);q1=st(KS[i_+1]) if i_<3 else st('d1')-.05;hit(q0,1);f0=wt(k,FG[k])-.1;pulse(q0,f0-.1,CHS[i_],LV[i_]);riser(f0,.9,.3);hit(f0,1.05);pulse(f0,q1-.15,[Gn,An],LV[i_]*1.1);chord((62,66,69),f0,1.8,.3)
    q=q0+B*2;n=0
    while q<q1-.5:
        c=CHS[i_][(n//8)%2]
        if k=='n5':add(M,pizz(c+[12,24,19,24][n%4],.3),q,.35,(-1)**n*.3);q+=B/2
        elif k=='n4':add(M,mbox(c+[24,28,31,35][n%4]),q,.25,(-1)**n*.4);q+=B/2
        elif k=='n3':
            if n%4==0:chord([c+v for v in(12,15,19)],q,B*4,.32)
            q+=B
        else:add(M,taiko(58,.5),q,.38);q+=B/2
        n+=1
for k in range(3):add(M,sub(.5,46,.8),st('d1')+.02+k*.27,.8)
CO=wt('d1','coca')-.05;hit(CO,1.3);chord((50,57,62,66,69,74),CO,2.4,.5)
for k_,m in enumerate((86,90,93,98,102)):add(M,mbox(m),CO+k_*.07,.4,(k_-2)*.25)
IN=wt('d2','in')-.05;NW=wt('d2','now')-.05;E8=wt('d2','$848')-.1
hit(st('d2'),.8);pulse(st('d2'),IN-.1,[Dn,Gn],.9);pulse(IN,NW-.15,[Bn],.5);riser(E8,1.1,.45);hit(E8,1.3);pulse(E8,st('r1')-.5,[Gn,An],1.2);chord((55,59,62,67,71),E8,2.6,.42)
R3=wt('r1','$3')+.5;riser(R3,1.4,.45);hit(R3,1.5);add(M,sub(2.6,37,1),R3,1.1);chord((38,50,57,62,66,69,74),R3,2.4,.5)
ES=wt('r1',"it's");chord((50,57,65),ES,1.9,.35)
for k in range(6):add(M,tick(.6),ES+k*.3,.5,(-1)**k*.3)
pulse(wt('r1','but'),st('e1')-.2,[Gn,An],1.0)
# lesson: hopeful, D major
hit(st('e1'),1);HD=[(50,54,57,62,66),(43,50,59,62,67),(45,57,61,64,69),(50,57,62,66,74)]
HB=[st('e1'),wt('e1',"don't"),wt('e1','under'),wt('e1','think'),wt('e1','and'),st('e2'),wt('e2','wealth')]
for n in range(6):chord(HD[n%4],HB[n],HB[n+1]-HB[n]+.3,.36)
pulse(st('e1'),st('e2')-.1,[Dn,Gn],.8);riser(HB[4],.7,.25);hit(HB[4],.9)
for k_,m in enumerate((74,78,81,86,90,93)):add(M,mbox(m),HB[4]+.1+k_*.16,.3,(-1)**k_*.35)
hit(wt('e2','wealth')-.05,.9);chord((50,57,62,66,69),wt('e2','wealth')-.05,1.8,.4)
FE=Ln['e2']['t']+Ln['e2']['d']+.2
hit(FE,1.2);hit(FE+.35,1.3);chord((38,45,50,54,57,62,66,69),FE+.35,2.6,.45)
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
alarm(0,BUT-.05,.55);hum(0,BUT-.05,250,1400,1.1);keys(0,BUT-.1,.35)
for k in range(6):add(S,slam(),.45+k*.4,.25,(-1)**k*.4)
add(S,fizz(1.2,.5),BUT+.3,.5);add(S,reg(),wt('h1','billions'),.35,.3);coins(wt('h1','without')+.3,8)
add(S,slam(),st('h2')+.12,.5);t=tt(1.1);add(S,np.sin(2*np.pi*(620*t-200*t*t))*np.exp(-t*1.2)*.25,wt('h2','stocks'),.6)
for k in range(5):add(S,ding(88+k*2,.5),wt('h2','yet')+.25+k*.28,.26,(-1)**k*.4)
count(wt('h2','$704'),1.0);hum(wt('h2','$704'),wt('h2','it'),90,350,.8);coins(wt('h2','from'),9)
for k in range(5):add(S,paper(.15,.8,1500,8000),wt('h2','it')+k*.16,.4)
add(S,slam(),wt('h2','1994')+.1,.8)
for k in range(5):add(S,slam(),st('h3')+.14+k*.2,.3,(-1)**k*.4)
add(S,slam(),wt('h3','pay')+.2,.6);t=tt(.8);add(S,bp(rg.normal(size=len(t)),60,260)*np.sin(np.pi*t/.8)*.9,wt('h3','pay')+.05,.6);count(P3,.9);coins(P3+.5,10)
for k in range(5):add(S,popp(300+60*k),wt('h3','let')+.08+k*.17,.4,(k-2)*.2)
t=tt(wt('n5','buff')-st('n5'));add(S,bp(rg.normal(size=len(t)),60,600)*(.5+.5*(np.sin(2*np.pi*4*t)>0))*.35,st('n5'),.7)
for k in range(4):add(S,wood(),st('n5')+.2+k*.4,.35,(-1)**k*.4)
add(S,slam(),wt('n5','overpaid')+.1,.9)
add(S,ding(98,.6),st('n4')+.35,.4,.3);add(S,beep(1900,.09),wt('n4','amer')+.1,.4);add(S,beep(2500,.12),wt('n4','amer')+.22,.4)
for k in range(4):add(S,paper(.15,.8,1500,8000),wt('n4','mostly')+k*.12,.4)
add(S,slam(),wt('n4','1995')+.1,.8);add(S,whoosh(.4),wt('n4','buying'),.45);t=tt(.9);add(S,np.sin(2*np.pi*(260*t+200*t*t))*np.sin(np.pi*t/.9)*.3,wt('n4','slice'),.5)
for k in range(8):add(S,beep(1100+150*(k%4),.04),wt('n4','about')+k*.17,.2,(-1)**k*.4)
alarm(st('n3'),wt('n3','buff')-.05,.6);t=tt(1.2);add(S,bp(rg.normal(size=len(t)),40,180)*np.exp(-t*2)*1.2,st('n3')+.1,.7)
for k in range(4):add(S,wood(),st('n3')*0+wt('n3','buff')+.05+k*.17,.35)
add(S,slam(),wt('n3','2011')+.05,.7);add(S,ding(88),wt('n3','struggling'),.3)
for k in range(4):add(S,paper(.2,.9,1500,8000),wt('n3','sold')+k*.16,.5,.3)
add(S,slam(),wt('n3','sold')+.65,.9)
hum(st('n2'),wt('n2','oil'),50,300,1.2);t=tt(.8);add(S,bp(rg.normal(size=len(t)),200,1800)*np.sin(np.pi*t/.8)*.5,st('n2'),.5);add(S,ding(96),st('n2')+.45,.35)
t=tt(wt('n2','but')-wt('n2','oil'));add(S,np.sin(2*np.pi*np.cumsum(420+170*np.sin(t/t[-1]*10))/SR)*.16,wt('n2','oil'),.7)
for k in range(6):add(S,popp(300+70*k),wt('n2','but')+.1+k*.17,.4,(k-2)*.2)
for k in range(4):add(S,shut(),wt('n2','trimmed')+k*.36,.5,.2)
add(S,slam(),wt('n2','one')+.03,.6)
t=tt(.9);add(S,(np.sin(2*np.pi*98*t)+.6*np.sin(2*np.pi*147*t))*np.minimum(1,t*12)*np.minimum(1,(.9-t)*8)*.4,wt('n2','it',1),.5)
for k_,f_ in FG.items():count(wt(k_,f_)-.1,.9);coins(wt(k_,f_)+.75,7)
add(S,slam(),wt('d1','one')+.1,1.0);add(S,slam(),CO+.2,1.0);add(S,fizz(1.6,.8),CO+.25,.8)
add(S,slam(),wt('d2','$1')+.1,.8);coins(st('d2')+.1,8)
for k in range(8):add(S,paper(.12,.8,1500,8000),wt('d2','400')+k*.08,.35,(-1)**k*.4)
add(S,slam(),wt('d2','$75')+.1,.6);coins(wt('d2','$75')+.15,3)
for k in range(4):add(S,paper(.15,.9,2000,9000),NW+.05+k*.2,.5)
count(E8,1.1);coins(E8+.2,16,.26)
add(S,reg(),wt('d2','every'),.5);coins(wt('d2','every')+.3,12)
for k in range(5):add(S,popp(300+50*k),st('r1')-.34+k*.08,.35)
coins(st('r1'),10);add(S,slam(),R3,1.0);add(S,slam(),wt('r1','billion')+.12,.9);coins(wt('r1','billion')+.2,12,.28)
add(S,slam(),wt('r1','estimate')+.1,.7);add(S,slam(),wt('r1','not')+.1,.7)
for k in range(5):add(S,popp(330+40*k),wt('r1','but')+k*.12,.35)
q=wt('r1','instead');alarm(q,st('e1')-.15,.35);keys(q,st('e1')-.15,.3)
while q<st('e1')-.2:add(S,wood(),q,.3);q+=.15
add(S,paper(.5,.8,1500,7000),st('e1')+.05,.5)
q=wt('e1',"don't");n=0
while q<wt('e1','under')-.2:
    t=tt(.22);add(S,np.sin(2*np.pi*((330 if n%2 else 250)*t+90*t*t))*np.sin(np.pi*t/.22)*.22,q,.6);q+=.35;n+=1
for k in range(3):add(S,popp(420+60*k),wt('e1','under')+.1+k*.22,.4)
t=tt(.7);add(S,bp(rg.normal(size=len(t)),2500,9000)*np.sin(np.pi*t/.7)*.3,wt('e1','think')+.1,.6)
t=tt(.9);add(S,np.sin(2*np.pi*(180*t+260*t*t))*np.sin(np.pi*t/.9)*.3,wt('e1','and'),.6);coins(wt('e1','and')+.5,11,.26)
alarm(st('e2'),wt('e2','wealth')-.1,.25);add(S,ding(86),wt('e2','wealth'),.4,.3)
add(S,slam(),wt('e2','patience')+.15,.6)
add(S,slam(),FE+.05,.9);add(S,slam(),FE+.4,1.0)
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
