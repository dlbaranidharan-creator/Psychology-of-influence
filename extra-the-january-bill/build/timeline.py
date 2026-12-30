import json,wave,os,numpy as np
from scipy.signal import resample_poly
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
ids=[l['id'] for l in json.load(open(A+'lines.json'))];GAP=dict(a1=.9,a2=.35,a3=.4,b1=.75,b2=.35,c1=.75,c2=.3,c3=.35,d1=.6,d2=.3,d3=.3,e1=.6,e2=.3,e3=.35,f1=.6,f2=.3,f3=.35,g1=.6,g2=.35,h1=.6,h2=.35,i1=.6,i2=.35,j1=.9,j2=.35,j3=.4,k1=.9,k2=.4,l1=.6,l2=.22,l3=.22,l4=.22,m1=.85,m2=.5);TAIL=2.9
def rd(k):
    w=wave.open(A+f'voices/{k}.wav');return np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768,w.getframerate()
S={};t=0
for k in ids:
    x,sr=rd(k);t+=GAP[k];S[k]=round(t,3);t+=len(x)/sr
DUR=round((t+TAIL)*30)/30
if not os.path.exists(A+'voices/words.json') or set(json.load(open(A+'voices/words.json')))!=set(S):
    from faster_whisper import WhisperModel
    m=WhisperModel('base.en',device='cpu',compute_type='int8');W={}
    for k in S:
        s,_=m.transcribe(resample_poly(rd(k)[0],2,3).astype(np.float32),word_timestamps=True,language='en');W[k]=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for g in s for q in g.words]
    json.dump(W,open(A+'voices/words.json','w'))
W=json.load(open(A+'voices/words.json'))
# after a pause, move the word to where the voice really starts again
for k in W:
    x,sr=rd(k);h=sr//100;e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)]);q=e<max(e)*.035
    for i in range(1,len(W[k])):
        if W[k][i-1][0][-1] not in '.,?':continue
        a=int((W[k][i-1][1]+.12)*100);b=int((W[k][i+1][1] if i+1<len(W[k]) else W[k][i][2])*100)+12;best=(0,0);n=0
        for j in range(a,min(b,len(q))):
            if q[j]:n+=1;continue
            if n>best[0]:best=(n,j)
            n=0
        if best[0]>=9:
            v=best[1]/100
            if i+1<len(W[k]) and v>W[k][i+1][1]-.08:W[k][i+1][1]=round(v+.12,2)
            W[k][i][1]=v
FIX={('a3',6):2.06,('a3',7):2.42,('b1',6):2.59,('b1',7):2.95,('c2',3):1.39,('c2',4):1.52,('f2',7):2.49,('f2',8):2.66,('j3',14):5.63,('j3',15):5.8}
for (k,i),v in FIX.items():W[k][i][1]=v
C=json.load(open(A+'captions.json')) if os.path.exists(A+'captions.json') else None
if not C:
    for k in W:print(k,S[k],' '.join(f'{i}:{a}@{b}' for i,(a,b,c) in enumerate(W[k])))
    print(DUR);raise SystemExit
L={};caps=[]
for k,s in S.items():
    x,sr=rd(k);d=len(x)/sr;e=[float(np.sqrt((x[i:i+1000]**2).mean())) for i in range(0,len(x)-1000,1000)];L[k]=dict(t=s,d=round(d,3),env=[round(min(1,v/max(e)*1.25),2) for v in e])
    st=[];i=0
    for j,(p,txt) in enumerate(C[k]):
        while i<len(W[k])-1 and not W[k][i][0].lower().startswith(tuple(p.lower().split('|'))):i+=1
        st.append((s if j==0 else s+max(0,W[k][i][1]-.05),txt));i+=1
    for j,(a,txt) in enumerate(st):caps.append([round(a,2),round(st[j+1][0] if j+1<len(st) else s+d+.12,2),txt,k])
for i in range(len(caps)-1):caps[i][1]=min(caps[i][1],caps[i+1][0])
json.dump(dict(dur=DUR,lines=L,caps=caps,w={k:[[a,round(S[k]+b,2)] for a,b,_ in W[k]] for k in W}),open(A+'build/timeline.json','w'))
f=lambda t:f"{int(t//3600):02}:{int(t//60%60):02}:{int(t%60):02},{round(t%1*1000)%1000:03}"
open(A+'captions.srt','w').write('\n'.join(f"{i+1}\n{f(a)} --> {f(b)}\n{t}\n" for i,(a,b,t,_) in enumerate(caps)))
print(DUR,len(caps),'caps; longest',max(caps,key=lambda c:len(c[2]))[2],'; shortest',min(round(c[1]-c[0],2) for c in caps))
