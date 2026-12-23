import json,wave,os,numpy as np
from scipy.signal import resample_poly
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
S=dict(c1=.3,c2=2.1,c3=6.9,c4=9.7,c5=15.6,c6=18.95,c7=27.65,c8=33.95,r1=38.3,f1=40.1,a6=51.75,a7=53.75);DUR=58.0
if not os.path.exists(A+'voices/words.json') or set(json.load(open(A+'voices/words.json')))!=set(S):
    from faster_whisper import WhisperModel
    m=WhisperModel('base.en',device='cpu',compute_type='int8');W={}
    for k in S:
        w=wave.open(A+f'voices/{k}.wav');x=np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768
        s,_=m.transcribe(resample_poly(x,2,3).astype(np.float32),word_timestamps=True,language='en');W[k]=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for g in s for q in g.words]
    json.dump(W,open(A+'voices/words.json','w'))
W=json.load(open(A+'voices/words.json'))
for k in W:print(k,[(i,a,b) for i,(a,b,c) in enumerate(W[k])])
C={'c1':[('There',"There's just one problem.")],
'c2':[('Everyone',"Everyone walks into a room"),('trying',"trying to be the"),('most',"most interesting"),('person',"person there.")],
'c3':[('So',"So, nobody is"),('actually',"actually listening.")],
'c4':[('Step',"Step one."),('Stop',"Stop trying to be"),('interest',"interesting,"),('and',"and start being"),('genuin',"genuinely interested.")],
'c5':[('Carn',"Carnegie put it plainly"),('in',"in 1936.")],
'c6':[('You',"You can make more friends"),('in',"in 2 months"),('by',"by becoming interested"),('in',"in other people"),('than',"than in 2 years"),('trying',"trying to get them"),('interested',"interested in you.")],
'c7':[('When',"When you walk around"),('broad',"broadcasting how great you are"),('or',"or listing everything"),('you',"you can do,"),('nobody',"nobody cares.")],
'c8':[('They',"They are waiting"),('for',"for their turn to speak.")],
'r1':[('Wait',"Wait, so I just"),('stay',"stay quiet?")],
'f1':[('No',"No."),('If',"If someone isn't"),('worth',"worth your time, move on."),('If',"If they are,"),('walk',"walk over"),('and',"and ask real questions.")],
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
