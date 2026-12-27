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
pulse(.02,wt('h2','number')-.35,[Dn,Bn],.85)
for m in(62,65,68):add(M,strg(m,2.6),st('h2'),.4,(m%5-2)*.3)
for k in range(9):add(M,tick(.6),st('h2')+k*.27,.6,(-1)**k*.3)
for k,m in enumerate((74,77,81,77,74,80)):add(M,mbox(m),wt('h2','how')+k*.27,.4,(-1)**k*.3)
KS=['n10','n9','n8','n7','n6','n5','n4','n3','n2'];CHS=[[Dn,Bn],[Gn,An],[Dn,Bn],[Bn,An],[Gn,Dn],[Dn,An],[Bn,Gn],[Dn,Bn],[Gn,An]]
for i_,k in enumerate(KS):
    q0=st(k);q1=st(KS[i_+1]) if i_<8 else st('d1')-.05;hit(q0,1);pulse(q0,q1-(.12 if i_<8 else .4),CHS[i_],.78+.04*i_);riser(q1,.8,.22+.01*i_)
hit(.02,1)
# number one: nearly silent, heartbeat, then the reveal
for q in(st('d1')+.05,st('d1')+.3,st('d1')+.75,st('d1')+1.0):add(M,sub(.5,48,.8),q,.8)
DD=wt('d1','diamond')-.06
hit(DD,1.15)
for m in(50,57,62,66,69,74):add(M,strg(m,1.4),DD,.5,(m%5-2)*.22)
for k,m in enumerate((86,90,93,98,102)):add(M,mbox(m),DD+k*.07,.4,(k-2)*.25)
# 1930s: slow music-box waltz, then the romance, then the bill
W3=[(50,65,69),(46,65,70),(43,62,70),(45,61,67)];q=st('d2');n=0
while q<st('d3')-.2:
    c=W3[(n//3)%4];add(M,pizz(c[0],.6) if n%3==0 else mbox(c[1+(n%3-1)]),q,.6 if n%3==0 else .42,(-1)**n*.25);q+=.36;n+=1
for m in(43,50,58,62):add(M,strg(m,5),st('d2'),.24,(m%5-2)*.2)
for m in(46,53,58,62,65):add(M,strg(m,2.4),st('d3'),.42,(m%5-2)*.2)
for k,m in enumerate((74,77,82,86)):add(M,mbox(m),wt('d3','a')+k*.18,.45,(k-1.5)*.2)
hit(wt('d3','just')-.05,.8);pulse(wt('d3','just')-.05,st('e1')-.1,[Gn,An],.8);riser(st('e1'),1.0,.3)
hit(st('e1'),1);pulse(st('e1'),wt('e1','not')-.15,[Dn,Bn],1.05)
for m in(50,53,57,62,65):add(M,strg(m,4.6),st('e1'),.28,(m%5-2)*.2)
FE=Ln['e1']['t']+Ln['e1']['d']+.2
hit(wt('e1','not')-.05,1);hit(FE,1.25);hit(FE+.35,1.35)
for m in(38,45,50,53,57,62,65,69):add(M,strg(m,2.3),FE+.35,.42,(m%5-2)*.22)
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
for k,c in enumerate(CUT):add(S,whoosh(.26),c-.12,.34,(-1)**k*.35)
hum(0,wt('h1','have'),250,1100,.6)
for k in range(3):add(S,popp(330+60*k),.25+k*.35,.4,.3)
add(S,reg(),.95,.3,.3)
for k in range(9):add(S,popp(260+22*k),wt('h1','think')-.06+.88+k*.1,.22,(-1)**k*.4)
for q in(wt('h1','have')+.3,wt('h1','inves')+.18):add(S,slam(),q,.55)
for k in range(3):add(S,popp(300+k*70),wt('h1','over')+.1+k*.38,.45,(-1)**k*.4)
add(S,wood(),wt('h2','number'),.4);
for k in range(9):add(S,popp(500+k*30),wt('h2','how')+k*.06,.2,(-1)**k*.3)
F2=[('n10','and',0,.1),('n9','or',0,.1),('n8','health',0,.05),('n7','$13',0,0),('n6','proof',0,-.1),('n5','took',0,-.6),('n4','65',0,0),('n3','but',0,.2),('n2','swallowed',0,.15),('d2','sold',0,0)]
for k,p,n,o in F2:
    q=wt(k,p,n)+o;add(S,slam(),q+.08,.42);add(S,slam(),q+.2,.5)
q=st('n10')+.1;add(S,slam(),q+.15,.4,.3);t=tt(wt('n10','and')-wt('n10','some'));add(S,bp(rg.normal(size=len(t)),500,2600)*(.6+.4*np.sin(2*np.pi*7*t))*.16,wt('n10','some'),.8,.2)
add(S,reg(),wt('n10','charge')+.1,.6)
for k in range(3):add(S,popp(280+40*k),st('n9')+.25+k*.14,.35,.3)
for k in range(19):add(S,popp(420+16*k,.4),wt('n9','the')+.05+k*.045,.18,(k/9-1)*.5)
add(S,slam(),wt('n9','19')+.06,.8)
for k in range(4):add(S,tick(.8),wt('n9','makers')+.35+k*.3,.5,.3)
for k in range(5):add(S,popp(600-40*k),wt('n9','or')+.2+k*.2,.35,(-1)**k*.5)
add(S,popp(700,.6),st('n8')+.15,.4);add(S,fizz(.7,.35),st('n8')+.2,.5)
for k in range(7):add(S,wood(),wt('n8','some')+.35+k*.16,.3,.3)
add(S,slam(),wt('n8','27')+.06,.6);add(S,swp(700,220,.4)*.4,wt('n8','health')+.55,.6)
t=tt(1.5);add(S,bp(rg.normal(size=len(t)),200,1200)*np.abs(np.sin(2*np.pi*2.2*t))**2*.35,st('n7')+.05,.6)
for q in(wt('n7','$13')-.02,wt('n7','$13')+.32):add(S,wood(),q,.95,.2);add(S,slam(),q,.4,.2)
add(S,reg(),wt('n7','million'),.5,-.2);hum(wt('n7','one'),wt('n7','wings'),250,900,.5)
WQ=wt('n7','wings');add(S,swp(900,160,.45)*.5,WQ-.05,.7);add(S,slam(),WQ+.4,1.0);add(S,paper(.6,.5,300,1800),WQ+.42,.5)
add(S,popp(180,.9),st('n6')+.36,.7);add(S,fizz(wt('n6','one')-st('n6')-.35,.9),st('n6')+.38,.7)
for k in range(4):add(S,slam(),wt('n6','one')+.35+k*.32,.4,.4)
add(S,slam(),wt('n6','up')+.06,.7);add(S,reg(),wt('n6','30')+.1,.55)
add(S,wood(),st('n5')+.1,.3);
for k in range(5):add(S,tick(1),wt('n5','one')+k*.17,.5,.3)
for k in range(3):add(S,slam(),wt('n5','took')-.42+k*.3,.65,(-.5,.5,0)[k])
for k in range(5):add(S,wood(),wt('n4','walk')+.05+k*.314,.32,-.4)
for k,m in enumerate((88,92,95)):add(S,ding(m),wt('n4','sculpted')+k*.1,.22,.4)
add(S,reg(),wt('n4','65')+.3,.6)
for k,m in enumerate((79,83,86,91,95)):add(S,ding(m,.6),st('n3')+.5+k*.38,.24,.35)
for k in range(5):add(S,wood(),wt('n3','but')+.1+k*.35,.3,.3)
add(S,slam(),wt('n3','$2')+.06,.7);add(S,reg(),wt('n3','million'),.5)
for k in range(2):add(S,slam(),wt('n3','prom')+.45+k*.2,.5,.3)
t=tt(.35);add(S,bp(rg.normal(size=len(t)),500,2500)*np.sin(np.pi*t/.35)**.5*.4,st('n2')+.7,.5,-.3)
for k in range(16):add(S,wood(),wt('n2','voted')-.4+k*.045,.2,(k%8/3.5-1)*.5)
add(S,slam(),wt('n2','16')+.25,.9);add(S,slam(),wt('n2','does')+0,.75,.3)
add(S,wood(),st('d1')+.5,.35);
for k in range(6):add(S,ding((93,98,102,105,98,110)[k],.5),DD+.05+k*.12,.22,(-1)**k*.5)
t=tt(st('d3')-st('d2'));p=np.zeros(len(t));z=rg.integers(0,len(t),70);p[z]=rg.uniform(.3,1,70);add(S,bp(p,900,6000)*.9+bp(rg.normal(size=len(t)),1800,5000)*.012,st('d2'),.6)
for k in range(3):add(S,wood(),st('d2')+.7+k*.45,.3,.3)
for p_ in('as','proof','true'):add(S,popp(360),wt('d2',p_),.4,.4)
add(S,reg(),wt('d3','resell')+.1,.45,.3);add(S,swp(500,200,.5)*.35,wt('d3','resell')+.25,.5)
t=tt(.9);add(S,(np.sin(2*np.pi*(300*t+260*t*t)))*np.sin(np.pi*t/.9)*.22,st('d4')+.3,.6,.4);add(S,ding(98),st('d4')+1.1,.3,.4)
for k in range(10):add(S,wood(),wt('e1','sometimes')+.42+k*.12,.24,.35)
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
