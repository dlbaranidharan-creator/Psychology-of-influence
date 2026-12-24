import json,wave,os,numpy as np
from scipy.signal import resample_poly
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
S=dict(g1=.3,g2=4.6,g3=10.9,w1=13.55,w2=15.65,w3=17.6,g5=19.7,g6=22.8,g7=27.4,p1=32.5,p2=35.0,p3=37.4,g9=42.2,a6=50.05,a7=52.05);DUR=56.3
if not os.path.exists(A+'voices/words.json') or set(json.load(open(A+'voices/words.json')))!=set(S):
    from faster_whisper import WhisperModel
    m=WhisperModel('base.en',device='cpu',compute_type='int8');W={}
    for k in S:
        w=wave.open(A+f'voices/{k}.wav');x=np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768
        s,_=m.transcribe(resample_poly(x,2,3).astype(np.float32),word_timestamps=True,language='en');W[k]=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for g in s for q in g.words]
    json.dump(W,open(A+'voices/words.json','w'))
W=json.load(open(A+'voices/words.json'))
for k in W:print(k,[(i,a,b) for i,(a,b,c) in enumerate(W[k])])
C={'g1':[('Now',"Now, here's where people"),('get',"get even more nervous."),('ask',"Asking for favors.")],
'g2':[('Step',"Step three."),('Stop',"Stop framing favors"),('as',"as weak questions."),('make',"Make a clear,"),('polite',"polite request instead.")],
'g3':[('Listen',"Listen to how"),('most',"most people ask for help.")],
'w1':[('Could',"Could you"),('bring',"bring me some water?")],
'w2':[('Could',"Could you"),('edit',"edit this video?")],
'w3':[('Could',"Could you"),('send',"send this email?")],
'g5':[('Could',"Could you"),('make',"make that call,"),('or',"or talk to them for me?")],
'g6':[('',"A \u201ccould you\u201d question"),('sound',"sounds hesitant,"),('and',"and invites"),('',"a \u201cmaybe later.\u201d")],
'g7':[('So',"So, shift"),('the',"the opening word."),('Lead',"Lead with \u201cplease,\u201d"),('and',"and state the task clearly.")],
'p1':[('Please',"Please edit"),('this',"this video for me.")],
'p2':[('Please',"Please send"),('that',"that text message.")],
'p3':[('Please',"Please talk"),('to',"to them for me.")],
'g9':[('You',"You stay humble"),('and',"and respectful,"),('while',"while removing"),('every',"every ounce of vagueness"),('about',"about what actually"),('needs',"needs to get done.")],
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
