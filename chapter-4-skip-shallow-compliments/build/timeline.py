import json,wave,os,numpy as np
from scipy.signal import resample_poly
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
S=dict(d1=.3,d2=3.6,d3=7.7,d4=13.0,d5=14.95,d6=20.85,d7=23.1,d8=29.2,d9=32.5,f1=40.5,f2=43.1,f3=48.0,f4=50.35,a6=58.45,a7=60.45);DUR=64.7
if not os.path.exists(A+'voices/words.json') or set(json.load(open(A+'voices/words.json')))!=set(S):
    from faster_whisper import WhisperModel
    m=WhisperModel('base.en',device='cpu',compute_type='int8');W={}
    for k in S:
        w=wave.open(A+f'voices/{k}.wav');x=np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768
        s,_=m.transcribe(resample_poly(x,2,3).astype(np.float32),word_timestamps=True,language='en');W[k]=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for g in s for q in g.words]
    json.dump(W,open(A+'voices/words.json','w'))
W=json.load(open(A+'voices/words.json'))
for k in W:print(k,[(i,a,b) for i,(a,b,c) in enumerate(W[k])])
C={'d1':[('Most',"Most people blow it"),('on',"on the very next sentence.")],
'd2':[('Step',"Step two."),('Stop',"Stop handing out"),('compl',"compliments based"),('on',"on appearance.")],
'd3':[('If',"If you want a real edge"),('at',"at work,"),('with',"with friends,"),('or',"or in any group,"),('look',"look past the surface.")],
'd4':[('Skip',"Skip the obvious lines.")],
'd5':[('Your',"Your hair looks great!"),('nice',"Nice face!"),('beaut',"Beautiful smile!"),('lov',"Lovely eyes!"),('nice',"Nice glasses!"),('cool',"Cool shoes!")],
'd6':[('Those',"Those compliments"),('are',"are shallow.")],
'd7':[('Anyone',"Anyone with working eyesight"),('can',"can say them,"),('so',"so they vanish from memory"),('in',"in 5 seconds.")],
'd8':[('Instead',"Instead, praise what"),('almost',"almost nobody notices.")],
'd9':[('A',"A person's character,"),('their',"their intelligence,"),('their',"their emotional intelligence,"),('or',"or their emotional stability"),('under',"under pressure.")],
'f1':[('The',"The way you handled"),('that',"that situation was sharp.")],
'f2':[('I',"I really respect"),('how',"how your mind works,"),('and',"and the thought process"),('behind',"behind it.")],
'f3':[('I',"I love the way"),('you',"you explain things.")],
'f4':[('The',"The calm attitude"),('you',"you kept in that moment"),('was',"was impressive.")],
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
