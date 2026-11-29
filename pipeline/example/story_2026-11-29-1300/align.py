import json
from pocketsphinx import Decoder
d=Decoder(samprate=16000,bestpath=False)
for w,p in [("josephus","JH OW S IY F AH S"),("ananus","AE N AH N AH S"),("knewest","N UW AH S T"),("cometh","K AH M AH TH"),("luke's","L UW K S"),("thine","DH AY N"),("tabernacles","T AE B ER N AE K AH L Z")]:
    try: d.add_word(w,p,False)
    except Exception as e: print(w,e)
txt=open('text.txt').read().strip()
d.set_align_text(txt); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(txt.split()),out[-1])
