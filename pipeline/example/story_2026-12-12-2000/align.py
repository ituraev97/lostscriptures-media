import json,re,subprocess
from pocketsphinx import Decoder
subprocess.run('ffmpeg -y -v error -i vo48.wav -ar 16000 -ac 1 -f s16le vo.raw',shell=True,check=True)
segs=json.load(open('/tmp/w2/segs.json'))
NUM={}
def norm(t):
    t=t.lower()
    for k,v in NUM.items(): t=t.replace(k,v)
    t=t.replace("jesus's","jesus's").replace("don't","don't")
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
open('text.txt','w').write(' '.join(words))
d=Decoder(samprate=16000,bestpath=False)
ADD={"herodians":"HH ER OW D IY AH N Z","pharisees":"F EH R AH S IY Z","tiberius":"T AY B IH R IY AH S","denarius":"D AH N EH R IY AH S","superscription":"S UW P ER S K R IH P SH AH N","tertullian":"T ER T AH L Y AH N","hypocrites":"HH IH P AH K R IH T S","caesar":"S IY Z ER","caesar's":"S IY Z ER Z","augustus":"AO G AH S T AH S","galilee":"G AE L AH L IY","judas":"JH UW D AH S","jesus":"JH IY Z AH S","flattery":"F L AE T ER IY","tribute":"T R IH B Y UW T","tempt":"T EH M P T","thou":"DH AW","carest":"K EH R AH S T","marvelled":"M AA R V AH L D","render":"R EH N D ER","unto":"AH N T UW","genesis":"JH EH N AH S AH S","delegation":"D EH L AH G EY SH AH N","laborer's":"L EY B ER ER Z","bible":"B AY B AH L","poll":"P OW L","temple":"T EH M P AH L"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
for w,p in ADD.items():
    if w in words and d.lookup_word(w) is None: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
