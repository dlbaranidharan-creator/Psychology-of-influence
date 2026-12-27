import json,wave,os,numpy as np
from scipy.signal import resample_poly
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
S=dict(n1=.5,n2=4.0,n3=6.1,n4=8.45,n5=10.95,n6=13.1,n7=15.7,n8=21.8,k1=24.6,p1=33.0,f1=35.75,k2=38.3,k3=43.1,a7=46.3);DUR=52.4
if not os.path.exists(A+'voices/words.json') or set(json.load(open(A+'voices/words.json')))!=set(S):
    from faster_whisper import WhisperModel
    m=WhisperModel('base.en',device='cpu',compute_type='int8');W={}
    for k in S:
        w=wave.open(A+f'voices/{k}.wav');x=np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768
        s,_=m.transcribe(resample_poly(x,2,3).astype(np.float32),word_timestamps=True,language='en');W[k]=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for g in s for q in g.words]
    json.dump(W,open(A+'voices/words.json','w'))
W=json.load(open(A+'voices/words.json'))
for k in W:print(k,[(i,a,b) for i,(a,b,c) in enumerate(W[k])])
C={'n1':[('Let',"Let your calm actions"),('speak',"speak louder"),('than',"than shouting.")],
'n2':[('',"Interest over ego.")],'n3':[('Depth',"Depth over"),('surface',"surface praise.")],'n4':[('Clear',"Clear requests"),('with',"with a reason.")],'n5':[('',"Genuine validation.")],'n6':[('calm',"Calm strength"),('with',"with boundaries.")],
'n7':[('because',"Because sometimes,"),('the',"the most powerful move"),('in',"in any room"),('isn',"isn't fighting harder,"),('or',"or talking louder.")],
'n8':[('It',"It's rising"),('above',"above the noise.")],
'k1':[('And',"And right now,"),('in',"in every office,"),('dinner',"dinner table,"),('and',"and group chat,"),('the',"the loudest talkers"),('are',"are still wondering"),('why',"why nobody"),('follow',"follows their lead.")],
'p1':[('Just',"Just walk in"),('and',"and dazzle them, huh?")],'f1':[('Maybe',"Maybe I should listen.")],
'k2':[('Your',"Your influence grows"),('when',"when people respect"),('the',"the way you"),('make',"make them feel.")],
'k3':[('Like',"Like, and tag"),('the',"the friend who"),('never',"never stops bragging.")],
'a7':[('And',"And subscribe"),('to',"to my channel"),('for',"for more"),('psychology',"psychology content.")]}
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
