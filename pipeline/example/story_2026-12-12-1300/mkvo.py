import json, numpy as np, soundfile as sf, re
TEMPO=1.08
segs=json.load(open('/tmp/w2/segs.json')); SR=48000
parts=[]; starts=[]; ends=[]; pos=0
KEEP=json.load(open('/tmp/w2/keep.json'))
for i,(txt,pause,sp) in enumerate(segs):
    oi=KEEP[i]
    x,sr=sf.read(f'/tmp/w2/vo/l_{oi:02d}.wav'); assert sr==SR,sr
    if x.ndim>1: x=x.mean(1)
    import subprocess,tempfile
    sf.write('/tmp/w2/_t.wav',x,SR); subprocess.run(f'ffmpeg -y -v error -i /tmp/w2/_t.wav -filter:a atempo={TEMPO} -ar 48000 /tmp/w2/_t2.wav',shell=True,check=True); x,_=sf.read('/tmp/w2/_t2.wav')
    # trim leading/trailing near-silence
    a=np.abs(x); idx=np.where(a>0.01)[0]; x=x[max(idx[0]-int(.02*SR),0):idx[-1]+int(.06*SR)]
    starts.append(pos/SR); parts.append(x); pos+=len(x); ends.append(pos/SR)
    g=np.zeros(int(pause*SR)); parts.append(g); pos+=len(g)
vo=np.concatenate(parts); sf.write('vo48.wav',vo,SR)
json.dump({'starts':starts,'ends':ends,'total':pos/SR},open('segt.json','w')); print(starts,pos/SR)
