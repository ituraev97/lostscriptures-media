import json, numpy as np, soundfile as sf, re
segs=json.load(open('/tmp/claude-0/-home-claude-lostscriptures-media/c304eb5e-112b-5c43-9d7a-d148af45c4ab/scratchpad/w/segs.json')); SR=48000
parts=[]; starts=[]; ends=[]; pos=0
KEEP=json.load(open('/tmp/claude-0/-home-claude-lostscriptures-media/c304eb5e-112b-5c43-9d7a-d148af45c4ab/scratchpad/w/keep.json'))
for i,(txt,pause,sp) in enumerate(segs):
    oi=KEEP[i]
    x,sr=sf.read(f'/tmp/claude-0/-home-claude-lostscriptures-media/c304eb5e-112b-5c43-9d7a-d148af45c4ab/scratchpad/w/vo/vo/l_{oi:02d}.wav'); assert sr==SR,sr
    if x.ndim>1: x=x.mean(1)
    # trim leading/trailing near-silence
    a=np.abs(x); idx=np.where(a>0.01)[0]; x=x[max(idx[0]-int(.02*SR),0):idx[-1]+int(.06*SR)]
    starts.append(pos/SR); parts.append(x); pos+=len(x); ends.append(pos/SR)
    g=np.zeros(int(pause*SR)); parts.append(g); pos+=len(g)
vo=np.concatenate(parts); sf.write('vo48.wav',vo,SR)
json.dump({'starts':starts,'ends':ends,'total':pos/SR},open('segt.json','w')); print(starts,pos/SR)
