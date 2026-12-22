import json,numpy as np,soundfile as sf,subprocess
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/m2/kokoro/kokoro-v1.0.onnx','/home/claude/m2/kokoro/voices-v1.0.bin')
segs=json.load(open('segs.json')); sr=24000
out=[np.zeros(int(sr*.25))]; marks=[]; t=.25
for text,pause,sp in segs:
    s,sr=k.create(text,voice='am_michael',speed=sp,lang='en-us')
    a=np.abs(s); idx=np.where(a>0.01)[0]
    if len(idx): s=s[max(0,idx[0]-240):idx[-1]+480]
    marks.append([t,t+len(s)/sr]); out.append(s); out.append(np.zeros(int(sr*pause))); t+=len(s)/sr+pause
sf.write('vo_raw.wav',np.concatenate(out),sr); json.dump(marks,open('marks_raw.json','w')); print(t)
