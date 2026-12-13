import json,re
from pocketsphinx import Decoder
segs=json.load(open('segs.json'))
NUM={"eighteen":"eighteen"}
def norm(t):
    t=t.lower()
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
d=Decoder(samprate=16000,bestpath=False)
ADD={"abraham's":"EY B R AH HH AE M Z","bauckham":"B AO K AH M","eleazar":"EH L IY EY Z ER","ma'jan":"M AA JH AA N","osiris":"OW S AY R AH S","setne":"S EH T N IY","sumptuously":"S AH M P CH UW AH S L IY","whosoever":"HH UW S OW EH V ER","smite":"S M AY T","thee":"DH IY","thy":"DH AY","twain":"T W EY N","cyrene":"S AY R IY N IY","wink":"W IH NG K","backhand":"B AE K HH AE N D","unto":"AH N T UW","smitest":"S M AY T AH S T","thou":"DH AW","exodus":"EH K S AH D AH S","doormat":"D AO R M AE T","cheek":"CH IY K","jesus":"JH IY Z AH S","sue":"S UW","cloak":"K L OW K","coat":"K OW T","compel":"K AH M P EH L","compelled":"K AH M P EH L D","scholar":"S K AA L ER","scholars":"S K AA L ER Z","bible":"B AY B AH L","sermon":"S ER M AH N","galilee":"G AE L AH L IY","deuteronomy":"D UW T ER AA N AH M IY"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
