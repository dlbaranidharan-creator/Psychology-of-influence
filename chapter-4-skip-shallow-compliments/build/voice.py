import json,os,glob,wave,numpy as np
from kokoro_onnx import Kokoro
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
np.savez(R+'models/v.npz',**{os.path.basename(f)[:-4]:np.fromfile(f,np.float32).reshape(-1,1,256) for f in glob.glob(R+'models/*.bin')})
k=Kokoro(R+'models/k.onnx',R+'models/v.npz')
for l in json.load(open(R+'lines.json')):
    x,sr=k.create(l['text'],voice=l['voice'],speed=l['speed'],lang='en-gb' if l['voice'][0]=='b' else 'en-us')
    x=np.asarray(x).ravel();a=np.where(np.abs(x)>.01)[0];x=x[max(0,a[0]-500):a[-1]+1500]
    w=wave.open(R+f"voices/{l['id']}.wav",'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close();print(l['id'],round(len(x)/sr,2))
