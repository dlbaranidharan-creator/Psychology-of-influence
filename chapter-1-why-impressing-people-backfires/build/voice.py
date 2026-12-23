import json,os,wave,numpy as np
from kokoro_onnx import Kokoro
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
v=np.fromfile(R+'models/bm_george.bin',np.float32).reshape(-1,1,256)
np.savez(R+'models/v.npz',bm_george=v);k=Kokoro(R+'models/k.onnx',R+'models/v.npz')
for l in json.load(open(R+'lines.json')):
    x,sr=k.create(l['text'],voice='bm_george',speed=l['speed'],lang='en-gb')
    x=np.asarray(x).ravel();a=np.where(np.abs(x)>.01)[0];x=x[max(0,a[0]-500):a[-1]+1500]
    w=wave.open(R+f"voices/{l['id']}.wav",'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(x/np.abs(x).max()*.9,-1,1)*32767).astype('<i2').tobytes())
    e=[np.sqrt((x[i:i+480]**2).mean()) for i in range(0,len(x)-480,480)];q=np.array(e)<.06*max(e);gaps=[];s=None
    for i,b in enumerate(list(q)+[False]):
        if b and s is None:s=i
        if not b and s is not None:
            if i-s>=7:gaps.append((round(s*.02,2),round(i*.02,2)))
            s=None
    print(l['id'],round(len(x)/sr,2),'pauses',gaps)
