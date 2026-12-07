import json,re,subprocess
from pocketsphinx import Decoder
subprocess.run('ffmpeg -y -v error -i vo48.wav -ar 16000 -ac 1 -f s16le vo.raw',shell=True,check=True)
segs=json.load(open('/tmp/quiet/w/segs.json'))
NUM={'nineteen oh one':'nineteen oh one'}
def norm(t):
    t=t.lower()
    for k,v in NUM.items(): t=t.replace(k,v)
    t=t.replace("jesus's","jesus's").replace("don't","don't")
    return re.sub(r"[^a-z' ]",' ',t.replace('-',' ')).split()
words=[w for s in segs for w in norm(s[0])]
open('text.txt','w').write(' '.join(words))
d=Decoder(samprate=16000,bestpath=False)
ADD={"kneels":"N IY L Z","wrede":"V EY D AH","messianic":"M EH S IY AE N IH K","josephus":"JH OW S IY F AH S","centurion":"S EH N T UH R IY AH N","leper":"L EH P ER","thou":"DH AW","thee":"DH IY","wilt":"W IH L T","canst":"K AE N S T","art":"AA R T","manuscripts":"M AE N Y AH S K R IH P T S","snorting":"S N AO R T IH NG","snort":"S N AO R T","rebukes":"R IH B Y UW K S","demons":"D IY M AH N Z","silences":"S AY L AH N S IH Z","christ":"K R AY S T","cross":"K R AO S","mark":"M AA R K","john":"JH AA N","peter":"P IY T ER","pilate":"P AY L AH T","jairus":"JH AY R AH S","bible":"B AY B AH L","follow":"F AA L OW","canst":"K AE N S T","truly":"T R UW L IY","messiah":"M AH S AY AH","prophet":"P R AA F AH T","soldiers":"S OW L JH ER Z","cavalry":"K AE V AH L R IY","thy":"DH AY","hath":"HH AE TH","straitly":"S T R EY T L IY","greek":"G R IY K","jesus":"JH IY Z AH S","jesus's":"JH IY Z AH S IH Z","oh":"OW"}
for w in sorted(set(words)):
    if d.lookup_word(w) is None:
        p=ADD.get(w); print('OOV',w,'->',p)
        if p: d.add_word(w,p,False)
for w,p in ADD.items():
    if w in words and d.lookup_word(w) is None: d.add_word(w,p,False)
d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(open('vo.raw','rb').read(),full_utt=True); d.end_utt()
out=[[s.word,s.start_frame/100,(s.end_frame+1)/100] for s in d.seg() if s.word not in('<s>','</s>','<sil>','(NULL)')]
json.dump(out,open('words.json','w')); print(len(out),len(words))
