import json,wave,os,numpy as np
from scipy.signal import resample_poly
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
S=dict(n1=.4,n2=4.8,n3=8.6,n5=15.9,n6=20.9,f1=23.5,n7=26.3,n8=29.4,n9=34.8,a6=37.95,a7=39.95);DUR=44.2
if not os.path.exists(A+'voices/words.json') or set(json.load(open(A+'voices/words.json')))!=set(S):
    from faster_whisper import WhisperModel
    m=WhisperModel('base.en',device='cpu',compute_type='int8');W={}
    for k in S:
        w=wave.open(A+f'voices/{k}.wav');x=np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768
        s,_=m.transcribe(resample_poly(x,2,3).astype(np.float32),word_timestamps=True,language='en');W[k]=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for g in s for q in g.words]
    json.dump(W,open(A+'voices/words.json','w'))
W=json.load(open(A+'voices/words.json'))
for k in W:print(k,[(i,a,b) for i,(a,b,c) in enumerate(W[k])])
C={'n1':[('Step',"Step four."),('use',"Use six words"),('that',"that unlock"),('deep',"deeper conversations.")],
'n2':[('I',"I really appreciate"),('you',"you sharing this"),('with',"with me.")],
'n3':[('Whether',"Whether it's a close friend,"),('co',"a co-worker,"),('or',"or a stranger"),('sharing',"sharing something"),('completely',"completely ordinary,"),('don',"don't brush past it.")],
'n5':[('',"Pause."),('Make',"Make eye contact"),('and',"and validate"),('what',"what they trusted you with.")],
'n6':[('Say',"Say you appreciate"),('them',"them telling you.")],
'f1':[('I',"I really appreciate"),('you',"you sharing this"),('with',"with me.")],
'n7':[('Valid',"Validation"),('lower',"lowers people's guard.")],
'n8':[('They',"They feel heard,"),('so',"so they open up"),('with',"with details"),('they',"they never tell"),('anyone',"anyone else.")],
'n9':[('',"Until conflict hits.")],
'a6':[('Continue',"Continue to"),('the',"the next chapter.")],'a7':[('And',"And subscribe"),('to',"to my channel"),('for',"for more"),('psychology',"psychology content.")]}
L={};caps=[]
for k,s in S.items():
    w=wave.open(A+f'voices/{k}.wav');d=w.getnframes()/w.getframerate();x=np.frombuffer(w.readframes(-1),'<i2').astype(float)/32768;e=[float(np.sqrt((x[i:i+1000]**2).mean())) for i in range(0,len(x)-1000,1000)];L[k]=dict(t=s,d=round(d,3),env=[round(min(1,v/max(e)*1.25),2) for v in e])
    i=0;st=[]
    for key,txt in C[k]:
        while not W[k][i][0].lower().startswith(key.lower()):i+=1
        st.append((s+max(0,W[k][i][1]-.05) if st else s,txt));i+=1
    for j,(a,txt) in enumerate(st):caps.append([round(a,2),round(st[j+1][0] if j+1<len(st) else s+d+.25,2),txt,k[0]])
for i in range(len(caps)-1):caps[i][1]=min(caps[i][1],caps[i+1][0])
json.dump(dict(dur=DUR,lines=L,caps=caps),open(A+'build/timeline.json','w'))
f=lambda t:f"{int(t//3600):02}:{int(t//60%60):02}:{int(t%60):02},{round(t%1*1000)%1000:03}"
open(A+'captions.srt','w').write('\n'.join(f"{i+1}\n{f(a)} --> {f(b)}\n{t}\n" for i,(a,b,t,_) in enumerate(caps)))
for c in caps:print(c)
