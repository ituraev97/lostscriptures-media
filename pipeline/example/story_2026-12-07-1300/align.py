import json,re,subprocess
from pocketsphinx import Decoder
subprocess.run('ffmpeg -y -v error -i vo48.wav -ar 16000 -ac 1 -f s16le vo.raw',shell=True,check=True)
segs=json.load(open('/tmp/rebekah/w/segs.json'))
NUM={'twenty-three':'twenty three'}
def norm(t):
    t=t.lower()
    for k,v in NUM.items(): t=t.replace(k,v)
    t=t.replace("jesus's","jesus's").replace("don't","don't")
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
open('text.txt','w').write(' '.join(words))
d=Decoder(samprate=16000,bestpath=False)
ADD={"rebekah":"R IH B EH K AH","esau":"IY S AO","isaac":"AY Z IH K","jacob":"JH EY K AH B","jacob's":"JH EY K AH B Z","laban":"L EY B AH N","leah":"L IY AH","subtilty":"S AH T AH L T IY","venison":"V EH N AH S AH N","birthright":"B ER TH R AY T","supplanter":"S AH P L AE N T ER","exceedingly":"IH K S IY D IH NG L IY","barren":"B EH R AH N","conceives":"K AH N S IY V Z","goatskins":"G OW T S K IH N Z","hesitates":"HH EH Z AH T EY T S","genesis":"JH EH N AH S AH S","esau's":"IY S AO Z","joseph's":"JH OW Z AH F S","goat's":"G OW T S","isaac's":"AY Z IH K S","rebekah's":"R IH B EH K AH Z","thy":"DH AY","bible":"B AY B AH L","kids":"K IH D Z","hairy":"HH EH R IY","stew":"S T UW","blessed":"B L EH S T","trembles":"T R EH M B AH L Z","deceiver":"D IH S IY V ER","deceived":"D IH S IY V D","veiled":"V EY L D","twins":"T W IH N Z","twenty":"T W EH N T IY","heel":"HH IY L","grabber":"G R AE B ER","exceedingly":"IH K S IY D IH NG L IY","womb":"W UW M","elder":"EH L D ER","lord":"L AO R D"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
for w,p in ADD.items():
    if w in words and d.lookup_word(w) is None: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
