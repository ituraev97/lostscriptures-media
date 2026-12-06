import json,re,subprocess
from pocketsphinx import Decoder
subprocess.run('ffmpeg -y -v error -i vo48.wav -ar 16000 -ac 1 -f s16le vo.raw',shell=True,check=True)
segs=json.load(open('/tmp/hagar/w/segs.json'))
NUM={'twenty-three':'twenty three'}
def norm(t):
    t=t.lower()
    for k,v in NUM.items(): t=t.replace(k,v)
    t=t.replace("jesus's","jesus's").replace("don't","don't")
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
open('text.txt','w').write(' '.join(words))
d=Decoder(samprate=16000,bestpath=False)
ADD={"hagar":"HH EY G AA R","ishmael":"IH SH M IY L","sarai":"S EH R AY","abram":"EY B R AH M","noozy":"N UW Z IY","hammurabi's":"HH AA M ER AA B IY Z","hammurabi":"HH AA M ER AA B IY","beersheba":"B IY R SH IY B AH","roy":"R OY","isaac":"AY Z IH K","grievous":"G R IY V AH S","sixteen":"S IH K S T IY N","weaning":"W IY N IH NG","shrub":"SH R AH B","bowshot":"B OW SH AA T","lad":"L AE D","conceives":"K AH N S IY V Z","mocking":"M AA K IH NG","genesis":"JH EH N AH S AH S","canaan":"K EY N AH N","egyptian":"IY JH IH P SH AH N","abraham":"EY B R AH HH AE M","thou":"DH AW","ishmael's":"IH SH M IY L Z","fourteen":"F AO R T IY N","abraham's":"EY B R AH HH AE M Z","hagar's":"HH EY G AA R Z","sarah":"S EH R AH","hears":"HH IH R Z","heard":"HH ER D","angel":"EY N JH AH L","lord":"L AO R D","bible":"B AY B AH L","suffering":"S AH F ER IH NG","wilderness":"W IH L D ER N AH S"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
for w,p in ADD.items():
    if w in words and d.lookup_word(w) is None: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
