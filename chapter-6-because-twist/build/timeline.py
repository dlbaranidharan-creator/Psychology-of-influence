import json,wave,os,numpy as np
from scipy.signal import resample_poly
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
S=dict(h1=.4,h2=4.5,h3=11.3,h4=13.8,h5=16.2,h6=25.3,h7=27.0,h8=32.0,h9=36.2,j1=43.6,j2=46.4,a6=49.45,a7=51.45);DUR=55.7
if not os.path.exists(A+'voices/words.json') or set(json.load(open(A+'voices/words.json')))!=set(S):
    from faster_whisper import WhisperModel
    m=WhisperModel('base.en',device='cpu',compute_type='int8');W={}
    for k in S:
        w=wave.open(A+f'voices/{k}.wav');x=np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768
        s,_=m.transcribe(resample_poly(x,2,3).astype(np.float32),word_timestamps=True,language='en');W[k]=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for g in s for q in g.words]
    json.dump(W,open(A+'voices/words.json','w'))
W=json.load(open(A+'voices/words.json'))
for k in W:print(k,[(i,a,b) for i,(a,b,c) in enumerate(W[k])])
C={'h1':[('Wait',"Wait."),('here',"Here's the twist."),('nobody',"Nobody on social media"),('checks',"checks.")],
'h2':[('Viral',"Viral posts claim"),('say',"saying \u201cplease do this\u201d"),('make',"makes 74% of people"),('un',"unable to say no.")],
'h3':[('',"74%?")],
'h4':[('Not',"Not true."),('comp',"Completely made up.")],
'h5':[('Peer',"Peer-reviewed studies"),('in',"in 2004 and 2021"),('tested',"tested the word \u201cplease\u201d alone"),('and',"and found zero"),('magic',"magic compliance spike.")],
'h6':[('What',"What actually worked?")],
'h7':[('A',"A famous 1978"),('New',"New York"),('photo',"photocopier experiment.")],
'h8':[('asking',"Asking without a reason"),('got',"got 60% compliance.")],
'h9':[('adding',"Adding the word"),('because',"\u201cbecause\u201d"),('with',"with a simple reason"),('jumped',"jumped compliance"),('to',"to 93 and 94%.")],
'j1':[('Pair',"Pair \u201cplease\u201d"),('with',"with a clear reason.")],
'j2':[('That',"That's the real lever.")],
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
