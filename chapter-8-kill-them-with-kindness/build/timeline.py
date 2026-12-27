import json,wave,os,numpy as np
from scipy.signal import resample_poly
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
S=dict(k1=.6,k2=3.4,k3=9.1,k4=14.5,k5=17.6,k6=20.3,k7=25.4,f1=28.9,k8=30.85,f2=31.9,k9=34.5,l1=37.3,l2=42.8,l3=46.0,l4=53.5,l5=56.4,l6=60.2,l7=64.1,a6=71.35,a7=73.35);DUR=77.6
if not os.path.exists(A+'voices/words.json') or set(json.load(open(A+'voices/words.json')))!=set(S):
    from faster_whisper import WhisperModel
    m=WhisperModel('base.en',device='cpu',compute_type='int8');W={}
    for k in S:
        w=wave.open(A+f'voices/{k}.wav');x=np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768
        s,_=m.transcribe(resample_poly(x,2,3).astype(np.float32),word_timestamps=True,language='en');W[k]=[[q.word.strip(),round(float(q.start),2),round(float(q.end),2)] for g in s for q in g.words]
    json.dump(W,open(A+'voices/words.json','w'))
W=json.load(open(A+'voices/words.json'))
for k in W:print(k,[(i,a,b) for i,(a,b,c) in enumerate(W[k])])
C={'k1':[('Step',"Step five."),('kill',"Kill them with kindness.")],
'k2':[('Picture',"Picture the middle"),('of',"of a heated argument,"),('tense',"a tense debate,"),('or',"or someone trying"),('to',"to provoke you.")],
'k3':[('Your',"Your instinct is"),('to',"to match their volume"),('with',"with anger,"),('frust',"frustration,"),('or',"or sharp words.")],
'k4':[('That',"That's the exact reaction"),('they',"they're fishing for.")],
'k5':[('refuse',"Refuse to mirror"),('rude',"rude energy.")],
'k6':[('Drop',"Drop your shoulders."),('keep',"Keep your voice steady"),('and',"and answer with"),('quiet',"quiet respect.")],
'k7':[('If',"If someone criticizes"),('or',"or baits you,"),('try',"try this.")],
'f1':[('I',"I understand"),('where',"where you're coming from.")],
'k8':[('',"Or this.")],
'f2':[('I',"I appreciate you"),('sharing',"sharing your perspective.")],
'k9':[('It',"It catches people"),('completely',"completely off guard.")],
'l1':[('They',"They braced for a fight,"),('and',"and your calm composure"),('flips',"flips the entire room's"),('temp',"temperature.")],
'l2':[('Anyone',"Anyone can lose"),('their',"their temper"),('in',"in 2 seconds.")],
'l3':[('It',"It takes real strength"),('to',"to stay in control"),('of',"of your own emotions"),('instead',"instead of handing"),('the',"the steering wheel"),('to',"to someone else.")],
'l4':[('and',"And don't confuse"),('kindness',"kindness with weakness.")],
'l5':[('You',"You don't have to agree"),('with',"with everything"),('or',"or accept disrespect.")],
'l6':[('you',"You can be calm"),('and',"and still hold"),('rock',"rock-solid boundaries.")],
'l7':[('Next',"Next time someone tries"),('to',"to drag you into"),('a',"a petty fight,"),('deny',"deny them"),('the',"the outburst.")],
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
