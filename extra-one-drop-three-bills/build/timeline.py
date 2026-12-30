import json,wave,os,numpy as np
from scipy.signal import resample_poly
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
ids=[l['id'] for l in json.load(open(A+'lines.json'))];GAP=dict(a1=2.3,a2=.6,a3=.45,a4=.55,b1=3.3,b2=1.0,c1=3.0,c2=5.0,c3=1.5);TAIL=4.6
def rd(k):
    w=wave.open(A+f'voices/{k}.wav');return np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768,w.getframerate()
S={};t=0
for k in ids:
    x,sr=rd(k);t+=GAP.get(k,.37);S[k]=round(t,3);t+=len(x)/sr
DUR=round((t+TAIL)*30)/30
if not os.path.exists(A+'voices/words.json') or set(json.load(open(A+'voices/words.json')))!=set(S):
    from faster_whisper import WhisperModel
    m=WhisperModel('base.en',device='cpu',compute_type='int8');W={}
    for k in S:
        s,_=m.transcribe(resample_poly(rd(k)[0],2,3).astype(np.float32),word_timestamps=True,language='en');W[k]=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for g in s for q in g.words]
    json.dump(W,open(A+'voices/words.json','w'))
W=json.load(open(A+'voices/words.json'))
W['a2']=W['a2'][:7] # the recogniser repeats this sentence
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
FIX={('b1',2):1.12,('b1',3):2.42,('b2',13):4.52,('b2',14):4.62,('b2',15):4.7,('b2',16):4.85} # checked against the sound
for (k,i),v in FIX.items():W[k][i][1]=v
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
